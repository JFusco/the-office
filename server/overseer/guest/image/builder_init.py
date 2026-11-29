"""PID 1 of the disposable, networkless builder guest (#803).

One boot verifies every agreed input with the maintained tools and builds the reader's three final
artifacts: kernel.Image, initrd.cpio and root.squashfs (coordinator decision 4). It returns one part
of their fixed-order concatenation through the scratch disk, and one receipt frame on the verdict
port:

1. Find the root (the data pack), packet and scratch disks by serial, and check the scratch disk's run
   header, which builder mode keeps in place. Set the clock from the recipe, which the host measured.
2. Index the data pack, a newc archive on the raw root disk. Every input is a content-addressed member
   whose length and SHA-256 must match the recipe before use.
3. Verify the inputs:
   - each Alpine package with `apk verify` and the admitted key;
   - the Claude manifest with `gpgv` against a dedicated keyring, requiring a VALIDSIG for the pinned
     primary fingerprint, and the selected build's checksum and size against the manifest;
   - Sigstore's trusted root with cosign's TUF client, bootstrapped from the agreed root and served from
     a loopback-only local mirror. Then each Codex bundle with cosign's legacy `verify-blob`, over the
     single executable extracted from its archive.
4. Run the guest-side Python unit tests under this interpreter.
5. Build the artifacts:
   - kernel.Image, unwrapped from the verified kernel package with kernel_image.py;
   - initrd.cpio, from the reviewed inventory with cpio_newc.py;
   - root.squashfs, from the reviewed tree streamed into `mksquashfs -tar`.
   Every file is taken from a verified source and must match the recipe's digest. Write the requested
   part after the header, sync it, and emit the receipt.

Any failure ends the boot without a frame, so the host never mistakes a partial build for a result.
"""

import gzip
import hashlib
import io
import json
import os
import re
import stat
import subprocess
import sys
import tarfile
import time

import cpio_newc
import kernel_image
import reader_init
import reader_result
from reader_result import Refused

COMMAND_LINE_PREFIX = 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.build='
SCRATCH_DATA_OFFSET = 512
SCRATCH_DATA_MAX_BYTES = 268_434_944
NEWC_MAGIC = b'070701'
WORK = '/work'
TOOLS = {
    'apk': '/sbin/apk.static', 'gpgv': '/usr/bin/gpgv', 'cosign': '/usr/bin/cosign',
    'mksquashfs': '/usr/bin/mksquashfs', 'python': '/usr/bin/python3.14', 'busybox': '/bin/busybox',
}
OUTPUT_MAX_BYTES = 65_536
RECEIPT_MAX_BYTES = 1_048_576


def part_from_cmdline(text):
    """The part index the exact builder command line requests."""
    line = text[:-1] if text.endswith('\n') else text
    if not line.startswith(COMMAND_LINE_PREFIX):
        raise Refused('command-line')
    value = line[len(COMMAND_LINE_PREFIX):]
    if not value.isdigit() or len(value) > 3 or (len(value) > 1 and value[0] == '0'):
        raise Refused('command-line')
    return int(value)


def newc_index(read, size):
    """{path: (offset, length, mode)} for a newc archive read through read(offset, length)."""
    members, cursor = {}, 0
    while True:
        header = read(cursor, 110)
        if len(header) != 110 or header[:6] != NEWC_MAGIC:
            raise Refused('data-pack')
        fields = [int(header[6 + 8 * index:14 + 8 * index], 16) for index in range(13)]
        mode, filesize, namesize = fields[1], fields[6], fields[11]
        name_end = cursor + 110 + namesize
        name = read(cursor + 110, namesize)
        if len(name) != namesize or not name.endswith(b'\0'):
            raise Refused('data-pack')
        path = name[:-1].decode('utf-8')
        data = name_end + (-name_end % 4)
        if path == 'TRAILER!!!':
            return members
        if path in members or data + filesize > size:
            raise Refused('data-pack')
        members[path] = (data, filesize, mode)
        cursor = data + filesize + (-(data + filesize) % 4)


class DataPack:
    """The data pack on the raw root disk: members read by offset, never all at once."""

    def __init__(self, device):
        self.fd = os.open(device, os.O_RDONLY | os.O_CLOEXEC)
        self.size = os.lseek(self.fd, 0, os.SEEK_END)
        self.members = newc_index(lambda offset, length: os.pread(self.fd, length, offset), self.size)

    def stream(self, path, chunk=1_048_576):
        offset, length, _ = self.members[path]
        done = 0
        while done < length:
            data = os.pread(self.fd, min(chunk, length - done), offset + done)
            if not data:
                raise Refused('data-pack')
            yield data
            done += len(data)

    def read(self, path, limit=67_108_864):
        if self.members[path][1] > limit:
            raise Refused('data-pack')
        return b''.join(self.stream(path))

    def checked(self, sha256, length):
        """The member holding an input, whose stored length and actual digest must be the recipe's."""
        path = f'inputs/{sha256}'
        if path not in self.members or self.members[path][1] != length:
            raise Refused('input-missing')
        digest = hashlib.sha256()
        for chunk in self.stream(path):
            digest.update(chunk)
        if digest.hexdigest() != sha256:
            raise Refused('input-digest')
        return path

    def copy(self, path, destination, mode=0o600):
        fd = os.open(destination, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, mode)
        try:
            for chunk in self.stream(path):
                reader_result.write_all(fd, chunk)
        finally:
            os.close(fd)


def run_tool(command, env=None, timeout=900, stdin=subprocess.DEVNULL):
    """A verifier run: its exit code and bounded output, recorded whatever the result."""
    started = time.monotonic()
    result = subprocess.run(command, stdin=stdin, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                            env=env or {'PATH': reader_init.TOOL_PATH, 'HOME': f'{WORK}/home'}, timeout=timeout, check=False)
    output = result.stdout[-OUTPUT_MAX_BYTES:].decode('utf-8', errors='replace')
    return {'command': command[:6], 'exit': result.returncode, 'seconds': round(time.monotonic() - started, 3), 'output': output}


def file_sha256(path):
    digest = hashlib.sha256()
    with open(path, 'rb') as handle:
        for chunk in iter(lambda: handle.read(1_048_576), b''):
            digest.update(chunk)
    return digest.hexdigest()


def tool_identities():
    return {name: {'path': path, 'sha256': file_sha256(path)} for name, path in TOOLS.items()}


def verify_alpine(pack, recipe):
    """`apk verify` with the admitted key on every agreed package, one at a time."""
    keys = f'{WORK}/apk-keys'
    os.mkdir(keys, 0o700)
    key = recipe['alpineKey']
    pack.copy(pack.checked(key['sha256'], key['length']), f'{keys}/{key["name"]}', 0o644)
    results = []
    for item in recipe['packages']:
        path = f'{WORK}/{item["name"]}-{item["version"]}.apk'
        pack.copy(pack.checked(item['sha256'], item['length']), path)
        outcome = run_tool([TOOLS['apk'], '--keys-dir', keys, '--no-network', '--no-cache', 'verify', path])
        os.unlink(path)
        results.append({'package': f'{item["name"]}-{item["version"]}', 'sha256': item['sha256'], 'exit': outcome['exit'], 'output': outcome['output'][-2000:]})
        if outcome['exit'] != 0:
            raise Refused('apk-verify', outcome['output'][-4000:])
    return results


def verify_claude(pack, recipe):
    """gpgv over the manifest with a keyring holding only the pinned key, then the build's entry."""
    claude = recipe['claude']
    home = f'{WORK}/gnupg'
    os.mkdir(home, 0o700)
    for role in ('keyring', 'manifest', 'signature'):
        pack.copy(pack.checked(claude[role]['sha256'], claude[role]['length']), f'{WORK}/claude-{role}')
    outcome = run_tool([TOOLS['gpgv'], '--homedir', home, '--status-fd', '1', '--keyring', f'{WORK}/claude-keyring',
                        f'{WORK}/claude-signature', f'{WORK}/claude-manifest'], env={'PATH': reader_init.TOOL_PATH, 'HOME': home})
    status = [line.split() for line in outcome['output'].splitlines() if line.startswith('[GNUPG:] ')]
    valid = [line for line in status if len(line) > 2 and line[1] == 'VALIDSIG']
    # VALIDSIG <fpr> <date> <ts> <expire> <ver> <reserved> <pubkey-algo> <hash-algo> <class> <primary-fpr>
    if outcome['exit'] != 0 or len(valid) != 1 or valid[0][-1] != claude['primaryFingerprint']:
        raise Refused('gpgv', outcome['output'][-4000:])
    with open(f'{WORK}/claude-manifest', 'rb') as handle:
        manifest = reader_result.strict_json(handle.read(1_048_576).decode('utf-8'))
    entry = manifest.get('platforms', {}).get(claude['platform'])
    binary = claude['binary']
    if manifest.get('version') != claude['version'] or not isinstance(entry, dict) \
            or entry.get('checksum') != binary['sha256'] or entry.get('size') != binary['length']:
        raise Refused('claude-manifest')
    pack.checked(binary['sha256'], binary['length'])
    return {'gpgv': outcome, 'validsig': valid[0][2:], 'manifestEntry': entry}


def single_executable(pack, archive, name, destination):
    """The one regular executable a Codex release archive holds, extracted alone."""
    path = pack.checked(archive['sha256'], archive['length'])
    offset, length, _ = pack.members[path]
    with tarfile.open(fileobj=io.BufferedReader(DeviceSlice(pack.fd, offset, length)), mode='r|gz') as archive_file:
        members = []
        for member in archive_file:
            members.append(member.name)
            if len(members) > 1 or member.name != name or not member.isreg() or member.size > 536_870_912:
                raise Refused('codex-archive')
            source = archive_file.extractfile(member)
            fd = os.open(destination, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, 0o700)
            try:
                for chunk in iter(lambda: source.read(1_048_576), b''):
                    reader_result.write_all(fd, chunk)
            finally:
                os.close(fd)
    if members != [name]:
        raise Refused('codex-archive')
    return {'member': name, 'length': os.stat(destination).st_size, 'sha256': file_sha256(destination)}


class DeviceSlice(io.RawIOBase):
    """A read-only view of one data pack member, for tarfile."""

    def __init__(self, fd, offset, length):
        self.fd, self.offset, self.length, self.position = fd, offset, length, 0

    def readable(self):
        return True

    def readinto(self, buffer):
        count = min(len(buffer), self.length - self.position)
        if count <= 0:
            return 0
        data = os.pread(self.fd, count, self.offset + self.position)
        buffer[:len(data)] = data
        self.position += len(data)
        return len(data)


def verify_sigstore(pack, recipe):
    """cosign's TUF client from the agreed bootstrap over a loopback mirror, then each bundle."""
    sigstore = recipe['sigstore']
    mirror = f'{WORK}/tuf-mirror'
    os.makedirs(f'{mirror}/targets', 0o700)
    for item in sigstore['mirror']:
        pack.copy(pack.checked(item['sha256'], item['length']), f'{mirror}/{item["path"]}', 0o644)
    bootstrap = sigstore['bootstrap']
    pack.copy(pack.checked(bootstrap['sha256'], bootstrap['length']), f'{WORK}/tuf-bootstrap.json', 0o644)
    reader_init._tool(TOOLS['busybox'], 'ip', 'link', 'set', 'lo', 'up')
    log = open(f'{WORK}/tuf-mirror.log', 'wb')
    server = subprocess.Popen([TOOLS['python'], '-I', '-B', '-m', 'http.server', '8080', '--bind', '127.0.0.1', '--directory', mirror],
                              stdin=subprocess.DEVNULL, stdout=log, stderr=log, env={'PATH': reader_init.TOOL_PATH})
    home = f'{WORK}/cosign-home'
    os.mkdir(home, 0o700)
    env = {'PATH': reader_init.TOOL_PATH, 'HOME': home, 'TUF_ROOT': f'{home}/.sigstore/root'}
    try:
        wait_for_mirror(server, f'{WORK}/tuf-mirror.log')
        initialize = run_tool([TOOLS['cosign'], 'initialize', '--mirror', 'http://127.0.0.1:8080', '--root', f'{WORK}/tuf-bootstrap.json'], env=env, timeout=300)
    finally:
        server.kill()
        server.wait()
        log.close()
    with open(f'{WORK}/tuf-mirror.log', 'rb') as handle:
        requests = handle.read()[-16_000:].decode('utf-8', errors='replace')
    cached = [os.path.join(folder, name) for folder, _, names in os.walk(home) for name in names if name.endswith('trusted_root.json')]
    receipt = {'initialize': initialize, 'cached': {path[len(home):]: file_sha256(path) for path in cached}, 'mirrorLog': requests}
    target = sigstore['trustedRoot']
    if initialize['exit'] != 0 or not cached or any(file_sha256(path) != target['sha256'] for path in cached):
        raise Refused('tuf', json.dumps({'initialize': initialize, 'cached': receipt['cached']})[-8000:])
    with open(cached[0], 'rb') as handle:
        trusted = reader_result.strict_json(handle.read(1_048_576).decode('utf-8'))
    material = derive_material(trusted, sigstore['integratedTimes'], sigstore['rekorLogId'])
    env.update({'SIGSTORE_REKOR_PUBLIC_KEY': material['rekor'], 'SIGSTORE_CT_LOG_PUBLIC_KEY_FILE': material['ctlog']})
    receipt['material'] = material['summary']
    receipt['bundles'] = {}
    for item in sigstore['bundles']:
        executable = f'{WORK}/{item["member"]}'
        extracted = single_executable(pack, item['archive'], item['member'], executable)
        if extracted['sha256'] != item['executable']['sha256'] or extracted['length'] != item['executable']['length']:
            raise Refused('codex-executable')
        bundle = f'{WORK}/{item["member"]}.sigstore'
        pack.copy(pack.checked(item['bundle']['sha256'], item['bundle']['length']), bundle)
        outcome = run_tool([TOOLS['cosign'], 'verify-blob', '--offline=true', '--bundle', bundle, '--new-bundle-format=false',
                            '--certificate-identity', sigstore['identity'], '--certificate-oidc-issuer', sigstore['issuer'],
                            '--ca-roots', material['roots'], '--ca-intermediates', material['intermediates'], executable], env=env, timeout=300)
        receipt['bundles'][item['member']] = {'extracted': extracted, 'verify': outcome}
        if outcome['exit'] != 0:
            raise Refused('cosign', outcome['output'][-8000:])
    return receipt


def wait_for_mirror(server, log_path, seconds=30):
    """Until the loopback mirror accepts a connection; its own failure or a timeout is refused."""
    import socket
    deadline = time.monotonic() + seconds
    while time.monotonic() < deadline:
        if server.poll() is not None:
            break
        try:
            with socket.create_connection(('127.0.0.1', 8080), timeout=1):
                return
        except OSError:
            time.sleep(0.2)
    with open(log_path, 'rb') as handle:
        raise Refused('tuf-mirror', handle.read()[-4000:].decode('utf-8', errors='replace'))


def _pem(kind, der_b64):
    body = '\n'.join(der_b64[index:index + 64] for index in range(0, len(der_b64), 64))
    return f'-----BEGIN {kind}-----\n{body}\n-----END {kind}-----\n'


def _covers(valid, moment):
    start = valid.get('start')
    end = valid.get('end')
    return start is not None and start <= moment and (end is None or moment <= end)


def derive_material(trusted, moments, rekor_log_id):
    """Fulcio roots and intermediates, the Rekor key and the CT log keys valid at every integrated time."""
    def iso(seconds):
        return time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(seconds))
    stamps = [iso(moment) for moment in moments]
    authorities = [ca for ca in trusted.get('certificateAuthorities', []) if all(_covers(ca.get('validFor', {}), stamp) for stamp in stamps)]
    roots, intermediates = [], []
    for ca in authorities:
        chain = [item['rawBytes'] for item in ca['certChain']['certificates']]
        roots.append(_pem('CERTIFICATE', chain[-1]))
        intermediates.extend(_pem('CERTIFICATE', item) for item in chain[:-1])
    rekor = [log for log in trusted.get('tlogs', []) if log['logId']['keyId'] == rekor_log_id and all(_covers(log['publicKey'].get('validFor', {}), stamp) for stamp in stamps)]
    ctlogs = [log for log in trusted.get('ctlogs', []) if all(_covers(log['publicKey'].get('validFor', {}), stamp) for stamp in stamps)]
    if not roots or len(rekor) != 1 or not ctlogs:
        raise Refused('trust-material')
    paths = {'roots': f'{WORK}/fulcio-roots.pem', 'intermediates': f'{WORK}/fulcio-intermediates.pem', 'rekor': f'{WORK}/rekor.pem', 'ctlog': f'{WORK}/ctlog.pem'}
    contents = {'roots': ''.join(roots), 'intermediates': ''.join(intermediates), 'rekor': _pem('PUBLIC KEY', rekor[0]['publicKey']['rawBytes']),
                'ctlog': ''.join(_pem('PUBLIC KEY', log['publicKey']['rawBytes']) for log in ctlogs)}
    for name, path in paths.items():
        with open(path, 'w', encoding='ascii') as handle:
            handle.write(contents[name])
    summary = {'moments': stamps, 'authorities': [{'uri': ca.get('uri'), 'validFor': ca.get('validFor')} for ca in authorities],
               'rekor': {'baseUrl': rekor[0].get('baseUrl'), 'validFor': rekor[0]['publicKey'].get('validFor')},
               'ctlogs': [{'baseUrl': log.get('baseUrl'), 'validFor': log['publicKey'].get('validFor')} for log in ctlogs],
               'sha256': {name: hashlib.sha256(text.encode('ascii')).hexdigest() for name, text in contents.items()}}
    return {**paths, 'summary': summary}


def run_python_tests(pack, recipe):
    """The reader's unit tests under this interpreter, as the host's gate cannot run them."""
    folder = f'{WORK}/tests'
    os.mkdir(folder, 0o700)
    for item in recipe['tests']:
        path = f'blobs/{item["sha256"]}'
        if pack.members.get(path, (0, -1))[1] != item['length']:
            raise Refused('tests')
        pack.copy(path, f'{folder}/{item["name"]}', 0o644)
        if file_sha256(f'{folder}/{item["name"]}') != item['sha256']:
            raise Refused('tests')
    outcome = run_tool([TOOLS['python'], '-I', '-B', '-m', 'unittest', 'discover', '-v', '-s', folder, '-p', 'test_*.py'],
                       env={'PATH': reader_init.TOOL_PATH, 'HOME': f'{WORK}/home', 'TMPDIR': f'{WORK}/tmp'}, timeout=900)
    output = outcome['output'].rstrip()
    summary = re.search(r'\nRan (\d+) tests? in [^\n]+\n\nOK$', output)
    observed = re.findall(r'^(test_\w+) \((\w+\.\w+\.\1)\) \.\.\. ok$', output, re.MULTILINE)
    cases = sorted(case for _, case in observed)
    expected = recipe['pythonCases']
    if outcome['exit'] != 0 or not expected or not summary or int(summary[1]) != len(expected) or cases != expected:
        raise Refused('python-tests', outcome['output'][-16000:])
    return {**outcome, 'cases': cases, 'ran': len(cases), 'passed': len(cases), 'failed': 0, 'errors': 0, 'skipped': 0}



class TreeSources:
    """Each file's bytes from its verified source: a package member (or a module decompressed from one), or a repository blob."""

    def __init__(self, pack, recipe):
        self.pack, self.recipe, self.packages = pack, recipe, {}
        self.wanted = {}
        for entry in [*recipe['tree'], *recipe['initrd']['entries'], {'source': recipe['kernel']['source']}]:
            source = entry.get('source') or {}
            if source.get('kind') in ('package', 'module'):
                self.wanted.setdefault(source['package'], set()).add(source['member'])

    def package_members(self, name):
        if name not in self.packages:
            item = next(entry for entry in self.recipe['packages'] if entry['name'] == name)
            path = self.pack.checked(item['sha256'], item['length'])
            offset, length, _ = self.pack.members[path]
            members, wanted = {}, self.wanted.get(name, set())
            # APK v2: concatenated gzip members whose tar segments read as one stream.
            raw = io.BufferedReader(DeviceSlice(self.pack.fd, offset, length))
            with tarfile.open(fileobj=gzip.GzipFile(fileobj=raw), mode='r|') as stream:
                for member in stream:
                    if member.isreg() and member.name in wanted:
                        members[member.name] = stream.extractfile(member).read()
            self.packages[name] = members
        return self.packages[name]

    def data(self, source):
        kind = source['kind']
        if kind == 'package':
            return self.package_members(source['package'])[source['member']]
        if kind == 'module':
            return kernel_image._gunzip(self.package_members(source['package'])[source['member']], 16_777_216)
        if kind == 'blob':
            return self.pack.read(f'blobs/{source["sha256"]}')
        raise Refused('tree-source')

    def checked(self, entry):
        data = self.data(entry['source'])
        if len(data) != entry['length'] or hashlib.sha256(data).hexdigest() != entry['sha256']:
            raise Refused('tree-digest')
        return data


def tree_tar(sources, entries, output, executables):
    """The inventoried tree as a tar stream: fixed owner, mode and time, each file checked against the recipe."""
    with tarfile.open(fileobj=output, mode='w|', format=tarfile.PAX_FORMAT) as archive:
        for entry in entries:
            info = tarfile.TarInfo(entry['path'])
            info.uid = info.gid = 0
            info.uname = info.gname = ''
            info.mtime = 0
            info.mode = entry.get('mode', 0o755)
            if entry['type'] == 'directory':
                info.type = tarfile.DIRTYPE
                archive.addfile(info)
            elif entry['type'] == 'symlink':
                info.type = tarfile.SYMTYPE
                info.linkname = entry['target']
                archive.addfile(info)
            else:
                source = entry['source']
                if source['kind'] == 'executable':
                    path = executables[source['member']]
                    info.size = os.stat(path).st_size
                    if file_sha256(path) != entry['sha256']:
                        raise Refused('tree-digest')
                    with open(path, 'rb') as handle:
                        archive.addfile(info, handle)
                    continue
                if source['kind'] == 'input':
                    path = sources.pack.checked(entry['sha256'], entry['length'])
                    info.size = entry['length']
                    archive.addfile(info, io.BufferedReader(DeviceSlice(sources.pack.fd, *sources.pack.members[path][:2])))
                    continue
                data = sources.checked(entry)
                info.size = len(data)
                archive.addfile(info, io.BytesIO(data))


def build_kernel(sources, recipe):
    """kernel.Image, unwrapped in the guest from the verified kernel package."""
    image, sha, size = kernel_image.kernel_image(sources.data(recipe['kernel']['source']))
    path = f'{WORK}/out/kernel.Image'
    with open(path, 'xb') as handle:
        handle.write(image)
    return path, {'sha256': sha, 'length': len(image), 'imageSize': size}


def build_initrd(sources, recipe):
    """initrd.cpio, written in the guest from the reviewed inventory, each file from its verified source."""
    entries = []
    for entry in recipe['initrd']['entries']:
        item = {'type': entry['type'], 'path': entry['path']}
        if entry['type'] == 'symlink':
            item['target'] = entry['target']
        else:
            item['mode'] = entry['mode']
        if entry['type'] == 'file':
            item['bytes'] = sources.checked(entry)
        entries.append(item)
    data, sha, count = cpio_newc.cpio_newc(entries)
    path = f'{WORK}/out/initrd.cpio'
    with open(path, 'xb') as handle:
        handle.write(data)
    return path, {'sha256': sha, 'length': len(data), 'entries': count}


def build_squashfs(sources, recipe, executables):
    """mksquashfs from the tar stream, with the recipe's fixed options, into the work folder."""
    output = f'{WORK}/out/root.squashfs'
    command = [TOOLS['mksquashfs'], '-', output, '-tar', *recipe['squashfs']['options']]
    process = subprocess.Popen(command, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                               env={'PATH': reader_init.TOOL_PATH})
    started = time.monotonic()
    try:
        tree_tar(sources, recipe['tree'], process.stdin, executables)
    finally:
        process.stdin.close()
    log = process.stdout.read()[-OUTPUT_MAX_BYTES:].decode('utf-8', errors='replace')
    if process.wait() != 0:
        raise Refused('mksquashfs', log[-8000:])
    return output, {'command': command[:4], 'options': recipe['squashfs']['options'], 'seconds': round(time.monotonic() - started, 3),
                    'log': log[-8000:], 'length': os.stat(output).st_size, 'sha256': file_sha256(output)}


def concatenated_reader(paths):
    """pread over the artifacts concatenated in their fixed order."""
    spans, start = [], 0
    for path in paths:
        size = os.stat(path).st_size
        spans.append((start, size, path))
        start += size

    def read(offset, length):
        chunks = []
        for begin, size, path in spans:
            if length <= 0:
                break
            if offset >= begin + size or offset + length <= begin:
                continue
            inner = offset - begin if offset > begin else 0
            count = min(size - inner, length)
            with open(path, 'rb') as handle:
                handle.seek(inner)
                chunk = handle.read(count)
            chunks.append(chunk)
            offset += len(chunk)
            length -= len(chunk)
        return b''.join(chunks)
    return start, read


def write_part(device, paths, part):
    """Bytes [part × max, …) of the concatenated artifacts, written after the kept header and synced, with their digest."""
    total, read = concatenated_reader(paths)
    start = part * SCRATCH_DATA_MAX_BYTES
    if start >= total:
        raise Refused('part')
    length = min(SCRATCH_DATA_MAX_BYTES, total - start)
    digest = hashlib.sha256()
    target = os.open(device, os.O_WRONLY | os.O_CLOEXEC)
    try:
        done = 0
        while done < length:
            data = read(start + done, min(1_048_576, length - done))
            if not data:
                raise Refused('part')
            written = 0
            while written < len(data):
                written += os.pwrite(target, data[written:], SCRATCH_DATA_OFFSET + done + written)
            digest.update(data)
            done += len(data)
        os.fsync(target)
    finally:
        os.close(target)
    return {'offset': start, 'length': length, 'sha256': digest.hexdigest(), 'scratchOffset': SCRATCH_DATA_OFFSET, 'total': total}


def run():
    with open('/proc/cmdline', 'r', encoding='ascii') as handle:
        part = part_from_cmdline(handle.read(4096))
    disks = reader_init.resolve_disks(reader_init.list_disks())
    reader_init.restrict_devices(disks)
    scratch = f'/dev/{disks["scratch"]}'
    with open(scratch, 'rb') as handle:
        run_id = reader_init.scratch_run_id(handle.read(SCRATCH_DATA_OFFSET))
    pack = DataPack(f'/dev/{disks["root"]}')
    recipe_bytes = pack.read('recipe.json', 16_777_216)
    recipe = reader_result.strict_json(recipe_bytes.decode('utf-8'))
    time.clock_settime(time.CLOCK_REALTIME, float(recipe['hostTime']))
    os.makedirs(WORK, 0o700, exist_ok=True)
    reader_init._tool(*BUSYBOX_MOUNT)
    for folder in (f'{WORK}/home', f'{WORK}/tmp'):
        os.mkdir(folder, 0o700)
    receipt = {'recipeSha256': hashlib.sha256(recipe_bytes).hexdigest(), 'part': part, 'tools': tool_identities(),
               'clock': {'set': recipe['hostTime'], 'kernel': os.uname().release}}
    receipt['alpine'] = verify_alpine(pack, recipe)
    receipt['claude'] = verify_claude(pack, recipe)
    receipt['sigstore'] = verify_sigstore(pack, recipe)
    receipt['pythonTests'] = run_python_tests(pack, recipe)
    # Only executables whose bundles verified above exist under these paths.
    executables = {item['member']: f'{WORK}/{item["member"]}' for item in recipe['sigstore']['bundles']}
    os.mkdir(f'{WORK}/out', 0o700)
    sources = TreeSources(pack, recipe)
    kernel, receipt['kernel'] = build_kernel(sources, recipe)
    initrd, receipt['initrd'] = build_initrd(sources, recipe)
    root, receipt['squashfs'] = build_squashfs(sources, recipe, executables)
    receipt['artifacts'] = [{'name': 'kernel.Image', **receipt['kernel']}, {'name': 'initrd.cpio', **receipt['initrd']},
                            {'name': 'root.squashfs', 'sha256': receipt['squashfs']['sha256'], 'length': receipt['squashfs']['length']}]
    receipt['part'] = {'index': part, **write_part(scratch, [kernel, initrd, root], part)}
    payload = json.dumps({'run': run_id, 'build': receipt}, separators=(',', ':'), ensure_ascii=True).encode('ascii')
    if len(payload) > RECEIPT_MAX_BYTES:
        raise Refused('receipt')
    reader_init.publish(reader_result.frame(run_id, payload))


# The work folder is a tmpfs: inputs and the image under construction stay in guest memory.
BUSYBOX_MOUNT = (TOOLS['busybox'], 'mount', '-t', 'tmpfs', '-o', 'mode=0700,nosuid,nodev', 'tmpfs', WORK)


FAILURE_MARKER = b'overseer-builder-failure 1\n'
FAILURE_MAX_BYTES = 65_536


def record_failure(error):
    """A bounded failure record after the kept header, for the host to report; never a result."""
    try:
        import traceback
        text = ''.join(traceback.format_exception(error))[-(FAILURE_MAX_BYTES - 64):]
        disks = reader_init.resolve_disks(reader_init.list_disks())
        fd = os.open(f'/dev/{disks["scratch"]}', os.O_WRONLY | os.O_CLOEXEC)
        try:
            os.pwrite(fd, FAILURE_MARKER + text.encode('utf-8', errors='replace'), SCRATCH_DATA_OFFSET)
            os.fsync(fd)
        finally:
            os.close(fd)
    except BaseException:
        pass


def main():
    try:
        os.chdir('/')
        run()
    except BaseException as error:
        record_failure(error)
    finally:
        os.sync()
        os.execv(TOOLS['busybox'], [TOOLS['busybox'], 'poweroff', '-f'])


if __name__ == '__main__':
    main()
