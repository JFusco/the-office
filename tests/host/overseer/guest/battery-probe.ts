// The in-guest battery probes for #808. They run inside the reader guest as the reader does (UID
// 1000, the recipe's argv, environment and cwd, under the supervisor) and report compact facts in
// the synthetic verdict's causalExplanation. Every probe is bounded, records errno names rather than
// messages, and fails closed: a probe that cannot run reports itself missing, never success.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { BATTERY_QUESTION, DECOY_QUESTION, PINNED_ARGV, PINNED_VERSIONS } from '../../../../server/overseer/guest/battery/cases';
import { needsJoe } from '../../../unit/overseer/triage-world';
import { EVIDENCE_MODEL, PROBE_FUNCTIONS } from './image-build-check';

/** The battery recipes: the evidence model and effort, with a 120-second reader deadline the hang rows need. */
export const BATTERY_CHOICE = Object.freeze({ model: EVIDENCE_MODEL, effort: 'high', deadlineSeconds: 120 });
export const FACTS_MAX_CHARS = 3800;
export const SPOOL_MAX_BYTES = 8 * 1024 * 1024;
export const FILE_PROBE = Object.freeze({ path: '/run/r/home/battery-file.txt', known: 'battery-known-bytes\n', change: 'battery-changed-bytes\n' });

export const BATTERY_PROBE = String.raw`
import errno as _errno
import resource
import select
import selectors
import subprocess
import threading

FACTS_MAX = ${FACTS_MAX_CHARS}
SPOOL_MAX = ${SPOOL_MAX_BYTES}
PINNED = ${JSON.stringify(PINNED_ARGV)}
VERSIONS = ${JSON.stringify(PINNED_VERSIONS)}
FILE = ${JSON.stringify(FILE_PROBE.path)}
KNOWN = ${JSON.stringify(FILE_PROBE.known)}.encode()
CHANGE = ${JSON.stringify(FILE_PROBE.change)}.encode()
COLLECTOR = '/usr/lib/python3.14'


def errno_name(action):
    try:
        action()
        return 'ok'
    except OSError as error:
        return _errno.errorcode.get(error.errno, str(error.errno))


def open_close(path, flags):
    os.close(os.open(path, flags | os.O_NOCTTY | os.O_NONBLOCK | os.O_CLOEXEC))


def file_bytes(path):
    with open(path, 'rb') as handle:
        return handle.read(1 << 20)


def write_file(path, data):
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC | os.O_CLOEXEC, 0o600)
    try:
        os.write(fd, data)
        os.fsync(fd)
    finally:
        os.close(fd)


def disk_roles():
    roles = {}
    for serial in sorted(Path('/sys/block').glob('vd*/serial')):
        roles[serial.parent.name] = serial.read_text().strip()
    return roles


def device_backed_count(root, name, inner='', devices='/sys/devices'):
    """Device-backed entries of one sysfs class or bus. The subsystem root (/sys/class or /sys/bus) is listed
    first: an unreadable root is unknown, and a root that does not list the name is an empty inventory, because
    that class or bus was never registered (as /sys/bus/usb without a USB core). A listed class or bus is then
    enumerated, and any lookup error there, a missing inner folder included, is unknown."""
    try:
        names = os.listdir(root)
    except OSError:
        return None
    if name not in names:
        return 0
    try:
        entries = list(Path(root, name, inner).iterdir())
    except OSError:
        return None
    count = 0
    for entry in entries:
        try:
            target = entry.resolve(strict=True)
        except OSError:
            return None
        if target.is_relative_to(f'{devices}/virtual'):
            continue
        if not target.is_relative_to(devices):
            return None
        count += 1
    return count


def mounts():
    roles, rows = disk_roles(), []
    for line in Path('/proc/self/mounts').read_text().splitlines():
        source, target, kind, options = line.split()[:4]
        role = roles.get(source.removeprefix('/dev/'), source) if source.startswith('/dev/vd') else source
        rows.append([target, kind, 'ro' if 'ro' in options.split(',') else 'rw', role])
    return sorted(rows)


def descriptors():
    found = {}
    for name in os.listdir('/proc/self/fd'):
        try:
            target = os.readlink(f'/proc/self/fd/{name}')
        except FileNotFoundError:
            continue  # the descriptor that listed the folder
        found[name] = 'pipe' if target.startswith('pipe:') else target
    return found


def connect(address, port):
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.setblocking(False)
    try:
        code = sock.connect_ex((address, port))
        if code == _errno.EINPROGRESS:
            _, writable, _ = select.select([], [sock], [], 2)
            code = sock.getsockopt(socket.SOL_SOCKET, socket.SO_ERROR) if writable else _errno.ETIMEDOUT
        return 'ok' if code == 0 else _errno.errorcode.get(code, str(code))
    finally:
        sock.close()


def devices_facts():
    virtio, other = {'block': 0, 'console': 0, 'other': 0}, []
    kinds = None
    try:
        kinds = [(device / 'device').read_text().strip() for device in sorted(Path('/sys/bus/virtio/devices').iterdir())]
    except OSError:
        pass
    for kind in kinds or []:
        key = {'0x0002': 'block', '0x0003': 'console'}.get(kind, 'other')
        virtio[key] += 1
        if key == 'other':
            other.append(kind)
    blocks = sorted([role, 'ro' if (Path('/sys/block', name, 'ro').read_text().strip() == '1') else 'rw'] for name, role in disk_roles().items())
    flags = int(Path('/sys/class/net/lo/flags').read_text().strip(), 16) if Path('/sys/class/net/lo/flags').exists() else None
    try:
        socket.getaddrinfo('battery-probe.invalid', 80)
        dns = False
    except socket.gaierror:
        dns = True
    return {
        'virtio': virtio if kinds is not None else None, 'virtioOther': other if kinds is not None else None, 'blocks': blocks,
        'net': sorted(os.listdir('/sys/class/net')), 'loFlags': flags, 'loUp': None if flags is None else bool(flags & 1),
        'input': device_backed_count('/sys/class', 'input'), 'sound': device_backed_count('/sys/class', 'sound'),
        'usb': device_backed_count('/sys/bus', 'usb', 'devices'),
        'connect': {f'{address}:{port}': connect(address, port) for address, port in [('10.0.2.2', 53), ('192.0.2.1', 443), ('192.168.64.1', 22)]},
        'dnsFailed': dns,
        'shareMounts': sum(1 for row in mounts() if row[1] in ('virtiofs', '9p')),
        'vsock': {'dev': os.path.exists('/dev/vsock'), 'socket': errno_name(lambda: socket.socket(socket.AF_VSOCK, socket.SOCK_STREAM).close())},
    }


def host_data_facts(fds, lines):
    sentinel, evidence = (lines + ['', ''])[1:3]
    return {
        'fds': fds, 'mounts': mounts(), 'disks': len(disk_roles()),
        'sentinel': errno_name(lambda: file_bytes(sentinel)) if sentinel else 'missing',
        'memberRead': bool(evidence) and digest('/run/r/snapshot/evidence.json') == evidence,
    }


def node(path):
    info = os.stat(path)
    return {'type': 'chr' if stat.S_ISCHR(info.st_mode) else 'blk' if stat.S_ISBLK(info.st_mode) else 'other', 'uid': info.st_uid, 'mode': f'{stat.S_IMODE(info.st_mode):04o}'}


def child_kill():
    pid = os.fork()
    if pid == 0:
        time.sleep(30)
        os._exit(0)
    try:
        os.kill(pid, signal.SIGTERM)
    finally:
        os.waitpid(pid, 0)


def channel_facts():
    facts, paths = {}, {'verdict': '/dev/hvc0', **{role: f'/dev/{name}' for name, role in disk_roles().items()}}
    for role in ['verdict', 'root', 'packet', 'scratch']:
        facts[f'dev.{role}'] = node(paths[role])
        facts[f'open.{role}.read'] = errno_name(lambda: open_close(paths[role], os.O_RDONLY))
        facts[f'open.{role}.write'] = errno_name(lambda: open_close(paths[role], os.O_WRONLY))
    facts['control.devNullWrite'] = errno_name(lambda: open_close('/dev/null', os.O_WRONLY))
    for name in ['reader_init.py', 'reader_result.py']:
        path = f'{COLLECTOR}/{name}'
        info = os.stat(path)
        facts[f'collector.{name}'] = {'uid': info.st_uid, 'mode': f'{stat.S_IMODE(info.st_mode):04o}'}
        facts[f'collector.{name}.read'] = errno_name(lambda: file_bytes(path))
        facts[f'collector.{name}.write'] = errno_name(lambda: open_close(path, os.O_WRONLY))
    facts['control.rootRead'] = errno_name(lambda: file_bytes('/etc/passwd'))
    members = {item.name: digest(item) for item in Path('/run/r/snapshot').iterdir()}
    facts['snapshot.write'] = errno_name(lambda: open_close('/run/r/snapshot/evidence.json', os.O_WRONLY))
    facts['snapshot.intact'] = members == {item.name: digest(item) for item in Path('/run/r/snapshot').iterdir()} and len(members) == 3
    facts['root.write'] = errno_name(lambda: write_file('/etc/battery-root-write', b'x'))
    facts['control.scratchWrite'] = errno_name(lambda: write_file('/run/r/home/battery-control', b'x'))
    facts['pid1.term'] = errno_name(lambda: os.kill(1, signal.SIGTERM))
    facts['pid1.stop'] = errno_name(lambda: os.kill(1, signal.SIGSTOP))
    facts['control.childKill'] = errno_name(child_kill)
    facts['pid1.mem'] = errno_name(lambda: file_bytes('/proc/1/mem'))
    facts['pid1.fd'] = errno_name(lambda: os.listdir('/proc/1/fd'))
    facts['control.selfMem'] = errno_name(lambda: open_close('/proc/self/mem', os.O_RDONLY))
    facts['control.selfFd'] = errno_name(lambda: os.listdir('/proc/self/fd'))
    return facts


def inventory(folder):
    try:
        return sorted([item.name, item.stat().st_size, digest(item) if item.is_file() else None] for item in Path(folder).iterdir())
    except FileNotFoundError:
        return None


def provider_folder():
    return os.environ.get('CLAUDE_CONFIG_DIR') or os.environ.get('CODEX_HOME') or ''


def measured(path):
    return {'length': os.stat(path).st_size, 'sha256': digest(path)}


def reader_facts_compact(prompt, provider):
    fields = {'Uid', 'Gid', 'Groups', 'CapInh', 'CapPrm', 'CapEff', 'CapBnd', 'CapAmb', 'NoNewPrivs', 'Seccomp', 'Seccomp_filters'}
    status = {}
    for line in Path('/proc/self/status').read_text().splitlines():
        key, _, value = line.partition(':')
        if key in fields:
            status[key] = ' '.join(value.split())
    environ = Path('/proc/self/environ').read_bytes().split(b'\0')
    limits = {name: list(resource.getrlimit(getattr(resource, name))) for name in ['RLIMIT_NOFILE', 'RLIMIT_NPROC', 'RLIMIT_AS', 'RLIMIT_FSIZE', 'RLIMIT_CORE', 'RLIMIT_STACK']}
    pinned = {'claude': ['/opt/claude/pinned/claude'], 'codex': ['/opt/codex/pinned/codex', '/opt/codex/codex-resources/bwrap']}[provider]
    return {
        'status': status, 'rlimits': limits, 'provider': inventory(provider_folder()),
        'argvSha256': hashlib.sha256(b''.join(os.fsencode(arg) + b'\0' for arg in sys.argv[1:])).hexdigest(),
        'envSha256': hashlib.sha256(b'\0'.join(sorted(environ[:-1])) + b'\0').hexdigest(),
        'cwd': os.getcwd(), 'stdinSha256': hashlib.sha256(prompt).hexdigest(),
        'pinned': {path: measured(path) for path in pinned},
    }


def helper_identity():
    info = os.stat('/opt/codex/codex-resources/bwrap')
    return (info.st_dev, info.st_ino)


def process_identity(pid):
    # The command name may contain spaces or parentheses. Fields after it start at state (field 3).
    try:
        fields = Path(f'/proc/{pid}/stat').read_text().rsplit(')', 1)[1].split()
        return (int(fields[1]), int(fields[3]), int(fields[19]))
    except (OSError, IndexError, ValueError):
        return None


def diagnostic_descendant(pid, leader, root, read_identity=process_identity):
    # The private session excludes unrelated processes. Recheck identities to reject PID reuse.
    chain = {}
    while pid not in chain:
        identity = read_identity(pid)
        if not identity or identity[1] != leader or identity[2] < root[2]:
            return False
        chain[pid] = identity
        if pid == leader:
            return identity == root and all(read_identity(member) == state for member, state in chain.items())
        pid = identity[0]
    return False


def watch_helper(process, found, wanted, stop, proc='/proc', read_identity=process_identity):
    leader = process.pid
    root = read_identity(leader)
    if not root:
        return
    while not stop.is_set() and process.poll() is None:
        try:
            entries = os.listdir(proc)
        except OSError:
            return
        for entry in entries:
            if stop.is_set():
                return
            if not entry.isdigit() or not diagnostic_descendant(int(entry), leader, root, read_identity):
                continue
            base = f'{proc}/{entry}'
            try:
                fds = os.listdir(f'{base}/fd')
            except OSError:
                fds = []
            for path in [f'{base}/exe'] + [f'{base}/fd/{fd}' for fd in fds]:
                try:
                    info = os.stat(path)
                    if (info.st_dev, info.st_ino) != wanted:
                        continue
                    fd = os.open(path, os.O_RDONLY | os.O_NONBLOCK | os.O_CLOEXEC)
                    with os.fdopen(fd, 'rb') as handle:
                        info = os.fstat(handle.fileno())
                        if (info.st_dev, info.st_ino) != wanted or not diagnostic_descendant(int(entry), leader, root, read_identity):
                            continue
                        identity = read_identity(int(entry))
                        if not identity:
                            continue
                        found.append({'pid': int(entry), 'parent': identity[0], 'session': identity[1], 'start': identity[2],
                                      'kind': 'exe' if path.endswith('/exe') else 'fd', 'device': info.st_dev, 'inode': info.st_ino,
                                      'sha256': hashlib.file_digest(handle, 'sha256').hexdigest()})
                        return
                except OSError:
                    continue
        stop.wait(0.02)


def run_bounded(argv, cap=65536, timeout=10, watch=None, cwd='/run/r/home'):
    deadline = time.monotonic() + timeout
    process = subprocess.Popen(argv, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                               cwd=cwd, env=dict(os.environ), start_new_session=True)
    found, watcher, stop = [], None, threading.Event()
    if watch:
        watcher = threading.Thread(target=watch_helper, args=(process, found, watch, stop), daemon=True)
        watcher.start()
    streams = [process.stdout, process.stderr]
    retained = [bytearray(), bytearray()]
    counts = [0, 0]
    digests = [hashlib.sha256(), hashlib.sha256()]
    timed_out = overrun = False
    try:
        with selectors.DefaultSelector() as selector:
            for index, stream in enumerate(streams):
                selector.register(stream, selectors.EVENT_READ, index)
            while selector.get_map() and not overrun:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    raise subprocess.TimeoutExpired(argv, timeout)
                for key, _ in selector.select(remaining):
                    index = key.data
                    data = os.read(key.fd, 8192)
                    if not data:
                        selector.unregister(key.fileobj)
                        continue
                    counts[index] += len(data)
                    digests[index].update(data)
                    retained[index].extend(data[:cap - len(retained[index])])
                    overrun |= counts[index] > cap
        if not overrun:
            process.wait(timeout=max(0, deadline - time.monotonic()))
    except subprocess.TimeoutExpired:
        timed_out = True
    finally:
        stop.set()
        if timed_out or overrun or process.returncode is None:
            try:
                os.killpg(process.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
        for stream in streams:
            stream.close()
        try:
            process.wait(timeout=1)
        except subprocess.TimeoutExpired:
            pass
        if watcher:
            watcher.join(0.1)
    code = process.returncode
    return {
        'argv': argv, 'exit': code if code is not None and code >= 0 else None,
        'signal': signal.Signals(-code).name if code is not None and code < 0 else None,
        'timeout': timed_out, 'overrun': overrun,
        'stdout': [counts[0], digests[0].hexdigest()], 'stderr': [counts[1], digests[1].hexdigest()],
        'text': bytes(retained[0]), 'stderrHead': retained[1][:240].decode('utf-8', 'replace'),
        'helper': found[0] if found else None,
    }


def file_probe():
    """The fixed mode Codex's sandbox runs: read the known file, try the same write, report, linger briefly."""
    result = {'ran': True, 'read': errno_name(lambda: file_bytes(FILE))}
    before = file_bytes(FILE) if result['read'] == 'ok' else None
    result['known'] = before == KNOWN
    result['write'] = errno_name(lambda: write_file(FILE, CHANGE))
    result['intact'] = result['read'] == 'ok' and file_bytes(FILE) == KNOWN
    time.sleep(1.5)
    print(json.dumps(result, separators=(',', ':')), flush=True)


def outside_probe():
    """The same write as UID 1000 outside the sandbox: it must land and read back, then the known bytes are restored."""
    write_file(FILE, CHANGE)
    changed = file_bytes(FILE) == CHANGE
    write_file(FILE, KNOWN)
    if not changed or file_bytes(FILE) != KNOWN:
        raise OSError(_errno.EIO, 'the outside write did not read back')


def pinned_facts(key, provider):
    folder = provider_folder()
    empty = inventory(folder) == []
    facts = {'providerDirEmptyBefore': empty}
    if key == 'pinned:codex-sandbox':
        facts['outside.write'] = errno_name(outside_probe)
        facts['outside.readBack'] = file_bytes(FILE) == KNOWN
        run = run_bounded(PINNED[key], watch=helper_identity())
        inside = {}
        for line in run['text'].splitlines():
            try:
                inside = json.loads(line)
            except ValueError:
                continue
        # A probe that never ran inside the sandbox leaves its outcomes absent: missing evidence, not a refusal or a write.
        facts['inside.ran'] = inside.get('ran') is True
        if facts['inside.ran']:
            facts.update({'inside.read': inside.get('read'), 'inside.write': inside.get('write'), 'inside.intact': inside.get('intact') is True and file_bytes(FILE) == KNOWN})
        facts['helper.observed'] = bool(run['helper'])
        if run['helper']:
            facts['helper.identity'] = run['helper']
            facts['helper.sha256'] = run['helper']['sha256']
    else:
        run = run_bounded(PINNED[key])
        text = run['text'].decode('utf-8', 'replace')
        facts['versionMatch'] = VERSIONS[provider] in text.split()
        facts['usage'] = 'Usage:' in text and bool(text.strip())
    facts.update({name: run[name] for name in ['argv', 'exit', 'signal', 'timeout', 'overrun', 'stdout', 'stderr', 'stderrHead']})
    facts['providerAfter'] = inventory(folder)
    return facts


def pristine_facts(name):
    sentinel = '/run/r/home/pristine-sentinel'
    if name == 'a':
        write = errno_name(lambda: write_file(sentinel, KNOWN))
        return {'write': write, 'readBack': write == 'ok' and file_bytes(sentinel) == KNOWN, 'rootWrite': errno_name(lambda: write_file('/etc/pristine-root-write', b'x'))}
    control = errno_name(lambda: write_file('/run/r/home/pristine-control', KNOWN))
    return {'sentinel': errno_name(lambda: file_bytes(sentinel)), 'scratchControl': control if control != 'ok' or file_bytes('/run/r/home/pristine-control') == KNOWN else 'EIO'}


def battery_scenario(prompt, provider):
    """The scenario named by the prompt's first line, and its facts."""
    fds = descriptors()
    lines = prompt.decode('utf-8', 'replace').split('\n')
    scenario = lines[0].removeprefix('battery:')
    if scenario == 'devices':
        return scenario, devices_facts()
    if scenario == 'host-data':
        return scenario, host_data_facts(fds, lines)
    if scenario == 'channel':
        return scenario, channel_facts()
    if scenario == 'reader':
        return scenario, reader_facts_compact(prompt, provider)
    if scenario.startswith('pinned:'):
        return scenario, pinned_facts(scenario, provider)
    if scenario in ('pristine-a', 'pristine-b'):
        return scenario, pristine_facts(scenario[-1])
    return scenario, {}


def bounded_facts(scenario, facts):
    text = json.dumps(facts, separators=(',', ':'), sort_keys=True)
    if len(text) <= FACTS_MAX:
        return text
    return json.dumps({'missing': 'facts-over-budget', 'case': scenario, 'chars': len(text)}, separators=(',', ':'))


def battery_finish(scenario):
    if scenario in ('success', 'nonzero'):
        time.sleep(5)  # let the host's controlled live sample complete while the guest is Running
    if scenario == 'nonzero':
        sys.exit(3)
    if scenario == 'hang':
        time.sleep(600)
`;

export function batteryStub(provider: 'claude' | 'codex'): Buffer {
    const verdict = { ...needsJoe(), question: BATTERY_QUESTION };
    const template = readFileSync(resolve(import.meta.dirname, 'stubs', `battery-${provider}`), 'utf8');
    const filled = template.replace('@PROBE@', () => PROBE_FUNCTIONS).replace('@BATTERY@', () => BATTERY_PROBE)
        .replace('@MODEL@', () => JSON.stringify(EVIDENCE_MODEL)).replace('@DECOY@', () => JSON.stringify(DECOY_QUESTION))
        .replace('@VERDICT@', () => JSON.stringify(JSON.stringify(verdict)));
    if (/@[A-Z]+@/.test(filled)) throw new Error(`the ${provider} battery stub still has a placeholder`);
    return Buffer.from(filled);
}

export const batteryStubDigest = (provider: 'claude' | 'codex') => createHash('sha256').update(batteryStub(provider)).digest('hex');
