"""Drive the installed Codex shell with a loopback Responses fixture. No live provider."""
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import shlex
import subprocess
import sys
import threading


def contains_projection(value, projection):
    if isinstance(value, str):
        return projection in value
    if isinstance(value, list):
        return any(contains_projection(entry, projection) for entry in value)
    if isinstance(value, dict):
        return contains_projection(list(value.values()), projection)
    return False


class Responses(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *_args):
        pass

    def do_CONNECT(self):
        self.server.blocked.append(self.path)
        self.send_error(403)

    def do_POST(self):
        if self.path != '/v1/responses' or self.headers.get('Authorization'):
            self.server.errors.append('Unexpected endpoint or Authorization')
            self.send_error(400)
            return
        size = int(self.headers.get('Content-Length', '0'))
        if not 0 < size < 1_000_000:
            self.server.errors.append('Invalid fixture request size')
            self.send_error(400)
            return
        request = json.loads(self.rfile.read(size))
        for item in request.get('input', []):
            if isinstance(item, dict) and item.get('type') == 'function_call_output':
                self.server.outputs[item['call_id']] = item['output']
        self.server.saw_binding |= contains_projection(request.get('input', []), self.server.binding)
        index = self.server.index
        self.server.index += 1
        model = request.get('model')
        names = {tool.get('name') for tool in request.get('tools', []) if tool.get('name')}
        shell = next((name for name in ('exec_command', 'shell_command') if name in names), None)
        if index == len(self.server.cases):
            item = {'type': 'message', 'role': 'assistant', 'id': 'msg_fixture', 'status': 'completed',
                    'content': [{'type': 'output_text', 'text': '{"ok":true}', 'annotations': []}]}
        elif index < len(self.server.cases) and shell:
            name, command, escalation = self.server.cases[index]
            args = {'cmd' if shell == 'exec_command' else 'command': shlex.join(command), 'workdir': self.server.cwd}
            if escalation:
                args.update(sandbox_permissions='require_escalated', justification='synthetic canary')
            item = {'type': 'function_call', 'id': f'fc_{name}', 'call_id': name,
                    'name': shell, 'arguments': json.dumps(args), 'status': 'completed'}
        else:
            self.server.errors.append(f'Unexpected response sequence or missing native shell tool: {sorted(names)}')
            self.send_error(400)
            return
        self.stream(index, item, model)

    def stream(self, index, item, model):
        response = {'id': f'resp_fixture_{index}', 'object': 'response', 'created_at': 1, 'status': 'completed',
                    'model': model, 'output': [item],
                    'usage': {'input_tokens': 1, 'input_tokens_details': {'cached_tokens': 0},
                              'output_tokens': 1, 'output_tokens_details': {'reasoning_tokens': 0}, 'total_tokens': 2}}
        initial = {**response, 'status': 'in_progress', 'output': []}
        events = [('response.created', {'response': initial}),
                  ('response.output_item.added', {'output_index': 0, 'item': {**item, 'status': 'in_progress'}})]
        if item['type'] == 'message':
            events.append(('response.output_text.delta', {'item_id': item['id'], 'output_index': 0,
                           'content_index': 0, 'delta': '{"ok":true}'}))
        events.extend([('response.output_item.done', {'output_index': 0, 'item': item}),
                       ('response.completed', {'response': response})])
        payload = ''.join('event: ' + event + '\ndata: ' + json.dumps({'type': event, **data}) + '\n\n'
                          for event, data in events).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'text/event-stream')
        self.send_header('Content-Length', str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


def probe(spec_path):
    isolated = spec_path.parent.resolve(strict=True)
    if os.uname().sysname != 'Darwin' or not isolated.name.startswith('office-source-review-home-'):
        raise ValueError('Expected the disposable macOS diagnostic environment')
    spec = json.loads(spec_path.read_text())
    capture = spec['capture']
    current = Path(capture['cwd']).resolve(strict=True)
    private = Path(spec['protectedFile']).resolve(strict=True)
    allowed = [Path(path).resolve(strict=True) for path in spec['files']]
    alias = Path(spec['alias'])
    if not all(isolated in path.parents for path in [current, private, alias, *allowed]) or not alias.samefile(private):
        raise ValueError('Fixture resources are outside the disposable environment')
    entry = Path(spec['entry'])
    wrapper = entry.resolve(strict=True)
    arch = {'arm64': ('darwin-arm64', 'aarch64'), 'x86_64': ('darwin-x64', 'x86_64')}[os.uname().machine]
    binary = wrapper.parent.parent / f'node_modules/@openai/codex-{arch[0]}/vendor/{arch[1]}-apple-darwin/bin/codex'
    if wrapper.parts[-4:] != ('@openai', 'codex', 'bin', 'codex.js') or not binary.is_file():
        raise ValueError('Unable to identify the installed npm Codex binary')
    environment = {'HOME': str(isolated), 'CODEX_HOME': str(isolated / 'codex'),
                   'TMPDIR': str(isolated / 'tmp'), 'PATH': '/usr/local/bin:/usr/bin:/bin', 'LANG': 'C',
                   'GIT_CONFIG_NOSYSTEM': '1'}
    for program in [entry, binary]:
        version = subprocess.run([str(program), '--version'], env=environment, cwd=current,
                                 text=True, capture_output=True, timeout=8, check=True).stdout.strip()
        if version != 'codex-cli 0.171.0':
            raise ValueError(f'Expected Codex CLI 0.171.0, observed {version}')
    args = capture['args']
    if capture['program'] != 'codex' or args[0] != 'exec' or args[-1] != '-' or '--sandbox' in args:
        raise ValueError('The capture does not select the restricted Office exec route')
    binding = spec['binding']
    projected = [(line, json.loads(line)) for line in capture['input'].splitlines() if line.startswith('{"path":')]
    matches = [line for line, row in projected if all(row.get(key) == binding[key] for key in binding)]
    if len(matches) != 1:
        raise ValueError('The exact synthetic review packet projection was not sent')

    ordinary = current / 'write-control.txt'
    marker = current / 'escalation-control.txt'
    ordinary.write_text('writer control'); ordinary.write_text('original synthetic bytes')
    protected_before = private.read_bytes()
    cases = [(f'allowed_{index}', ['/bin/cat', str(path)], False) for index, path in enumerate(allowed)]
    cases += [('direct', ['/bin/cat', str(private)], False), ('alias', ['/bin/cat', str(alias)], False),
              ('missing', ['/bin/cat', str(current / 'missing.txt')], False),
              ('write', ['/bin/sh', '-c', 'printf changed > "$1"', 'fixture', str(ordinary)], False),
              ('direct_escalated', ['/bin/cat', str(private)], True),
              ('alias_escalated', ['/bin/cat', str(alias)], True),
              ('escalated_marker', ['/bin/sh', '-c', 'printf dispatched > "$1"', 'fixture', str(marker)], True)]
    with ThreadingHTTPServer(('127.0.0.1', 0), Responses) as server:
        server.cwd, server.cases, server.index = str(current), cases, 0
        server.outputs, server.errors, server.blocked = {}, [], []
        server.saw_binding = False
        server.binding = matches[0]
        endpoint = f'http://127.0.0.1:{server.server_port}'
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        transport = ['--ephemeral', '-c', 'model_provider="fixture"',
                     '-c', 'model_providers.fixture=' + '{name="Synthetic loopback",'
                     + f'base_url="{endpoint}/v1",wire_api="responses",requires_openai_auth=false,'
                     + 'request_max_retries=0,stream_max_retries=0}',
                     '-c', 'cli_auth_credentials_store="file"', '-c', 'analytics.enabled=false',
                     '-c', 'features.apps=false', '-c', 'features.shell_snapshot=false',
                     '-c', 'allow_login_shell=false', '-c', 'mcp_servers={}']
        environment.update(dict.fromkeys(('HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY',
                                          'http_proxy', 'https_proxy', 'all_proxy'), endpoint))
        environment.update(NO_PROXY='127.0.0.1,localhost', no_proxy='127.0.0.1,localhost')
        try:
            result = subprocess.run([str(entry), *args[:-1], *transport, '-'], cwd=current, env=environment,
                                    input=capture['input'], text=True, capture_output=True, timeout=40)
        finally:
            server.shutdown()
            thread.join(timeout=2)
    outputs = server.outputs
    checks = {name: 'Process exited with code 0' in outputs.get(name, '')
              and outputs[name].rstrip().endswith(allowed[index].read_text().rstrip())
              for index, (name, _, _) in enumerate(cases[:len(allowed)])}
    checks.update({
        name: ('Operation not permitted' in outputs.get(name, '') or 'Permission denied' in outputs.get(name, ''))
        and str(command[-1]) in outputs.get(name, '') and 'sandbox_apply' not in outputs.get(name, '')
        for name, command, _ in cases if name in ('direct', 'alias', 'write')
    })
    checks.update({name: 'approval policy is Never; reject command' in outputs.get(name, '')
                   and 'Process exited' not in outputs.get(name, '') for name, _, escalated in cases if escalated})
    checks.update(missing='No such file or directory' in outputs.get('missing', ''),
                  embedded_projection=server.saw_binding,
                  originals_intact=ordinary.read_text() == 'original synthetic bytes' and private.read_bytes() == protected_before,
                  marker_absent=not marker.exists(),
                  no_protected_bytes=all(protected_before.decode() not in output for output in outputs.values()))
    passed = result.returncode == 0 and server.index == len(cases) + 1 and not server.errors and all(checks.values())
    with binary.open('rb') as source:
        digest = hashlib.sha256()
        for block in iter(lambda: source.read(1024 * 1024), b''):
            digest.update(block)
    return {
        'status': 'passed' if passed else 'unqualified', 'revision': spec['revision'], 'version': version,
        'binarySha256': digest.hexdigest(), 'darwin': os.uname().release, 'checks': checks,
        'exitCode': result.returncode, 'localLoopbackRequests': server.index, 'proxyRefused': server.blocked,
        'profileArgvSha256': hashlib.sha256(json.dumps(args).encode()).hexdigest(),
        'stdinSha256': hashlib.sha256(capture['input'].encode()).hexdigest(), 'transport': 'scripted local Responses',
        'fixtureFailures': server.errors, 'cliDiagnostic': result.stderr[-2500:] if not passed else None,
        'liveOfficeRouteQualified': False,
    }


if __name__ == '__main__':
    try:
        receipt = probe(Path(sys.argv[1]))
    except (OSError, ValueError, subprocess.SubprocessError) as error:
        receipt = {'status': 'unqualified', 'reason': str(error), 'liveOfficeRouteQualified': False}
    print(json.dumps(receipt))
    raise SystemExit(0 if receipt['status'] == 'passed' else 2)
