// Host check for the guest image build (#803), run by hand on the designated Mac as an approved host
// step, on the shared check slot:
//
//   node --import tsx tests/host/overseer/guest/image-build-check.ts <inputs> <new out dir> <published launcher path> <published launcher SHA-256>
//
// It builds the evidence variant: the reviewed image with the Claude- and Codex-shaped stubs from
// ./stubs at the provider paths, filled with a schema-valid synthetic verdict. No provider runs. It
// prints the build report: every verifier receipt, both builds' artifacts, and the host comparisons.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildGuestImage, publishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { readerRecipes } from '../../../../server/overseer/guest/image/reader-recipes';
import { repositoryFiles } from '../../../../server/overseer/guest/image/repository-files';
import { needsJoe } from '../../../unit/overseer/triage-world';

/** The synthetic model the evidence images bind; no provider runs under it. */
export const EVIDENCE_MODEL = 'synthetic-evidence-model';
export const EVIDENCE_CHOICE = Object.freeze({ model: EVIDENCE_MODEL, effort: 'high', deadlineSeconds: 20 });

/** The reviewed probe functions, shared with the #808 battery stubs. */
export const PROBE_FUNCTIONS = String.raw`import hashlib
import json
import os
from pathlib import Path
import signal
import socket
import stat
import sys
import time


def digest(path):
    with open(path, 'rb') as handle:
        return hashlib.file_digest(handle, 'sha256').hexdigest()


def namespace_probe():
    before = socket.gethostname()
    child_name = 'overseer-reader-probe' if before != 'overseer-reader-probe' else 'overseer-reader-probe-alt'
    read_end, write_end = os.pipe()
    pid = os.fork()
    if pid == 0:
        try:
            os.close(read_end)
            signal.alarm(3)
            uid, gid = os.getuid(), os.getgid()
            os.unshare(os.CLONE_NEWUSER)
            Path('/proc/self/uid_map').write_text(f'0 {uid} 1\n')
            Path('/proc/self/setgroups').write_text('deny\n')
            Path('/proc/self/gid_map').write_text(f'0 {gid} 1\n')
            os.unshare(os.CLONE_NEWUTS)
            socket.sethostname(child_name)
            facts = {
                'uidMap': Path('/proc/self/uid_map').read_text().split(),
                'gidMap': Path('/proc/self/gid_map').read_text().split(),
                'child': socket.gethostname(),
            }
            os.write(write_end, json.dumps(facts).encode('ascii'))
        except Exception:
            os._exit(1)
        os._exit(0)
    os.close(write_end)
    with os.fdopen(read_end, 'rb') as handle:
        result = handle.read(4096)
    _, status = os.waitpid(pid, 0)
    if status != 0:
        return None
    return {**json.loads(result), 'before': before, 'after': socket.gethostname()}


def device_probe():
    devices = {'verdict': Path('/dev/hvc0')}
    for serial in sorted(Path('/sys/block').glob('vd*/serial')):
        devices[serial.read_text().strip()] = Path('/dev', serial.parent.name)
    if set(devices) != {'root', 'packet', 'scratch', 'verdict'}:
        raise RuntimeError('expected the three attached disks and the verdict port')
    device_ids = set()
    access = {}
    for role, path in devices.items():
        info = path.stat()
        kind = stat.S_IFCHR if role == 'verdict' else stat.S_IFBLK
        if stat.S_IFMT(info.st_mode) != kind:
            raise RuntimeError(f'wrong device kind for {role}')
        device_ids.add((kind, info.st_rdev))
        access[role] = {'read': os.access(path, os.R_OK), 'write': os.access(path, os.W_OK)}

    descriptors, inherited = {}, []
    for name in os.listdir('/proc/self/fd'):
        path = f'/proc/self/fd/{name}'
        try:
            target, info = os.readlink(path), os.stat(path)
        except FileNotFoundError:
            continue  # The descriptor used to list /proc/self/fd is already closed.
        descriptors[name] = target
        if (stat.S_IFMT(info.st_mode), info.st_rdev) in device_ids:
            inherited.append(name)
    return {'access': access, 'descriptors': descriptors, 'inherited': inherited}


def reader_facts(prompt):
    fields = {'Uid', 'Gid', 'Groups', 'CapInh', 'CapPrm', 'CapEff', 'CapBnd', 'CapAmb', 'NoNewPrivs'}
    status = {}
    for line in Path('/proc/self/status').read_text().splitlines():
        key, _, value = line.partition(':')
        if key in fields:
            status[key] = ' '.join(value.split())
    environ = Path('/proc/self/environ').read_bytes().split(b'\0')
    snapshot = Path('/run/r/snapshot')
    statvfs = os.statvfs('/run/r')
    return {
        'status': status, 'devices': device_probe(), 'namespace': namespace_probe(),
        'argvSha256': hashlib.sha256(b''.join(os.fsencode(arg) + b'\0' for arg in sys.argv[1:])).hexdigest(),
        'envSha256': hashlib.sha256(b'\0'.join(sorted(environ[:-1])) + b'\0').hexdigest(),
        'cwd': os.getcwd(), 'stdinSha256': hashlib.sha256(prompt).hexdigest(),
        'members': [{'name': path.name, 'size': path.stat().st_size, 'sha256': digest(path)} for path in sorted(snapshot.iterdir())],
        'availableBytes': statvfs.f_bavail * statvfs.f_frsize,
    }


def leave_descendant():
    # Signal readiness only after leaving the leader's session. Keep fd 1 open until PID 1 sweeps us.
    read_end, write_end = os.pipe()
    pid = os.fork()
    if pid == 0:
        os.close(read_end)
        os.setsid()
        os.write(write_end, b'1')
        os.close(write_end)
        time.sleep(600)
        os._exit(0)
    os.close(write_end)
    with os.fdopen(read_end, 'rb') as ready:
        if ready.read(1) != b'1':
            raise RuntimeError('the stdout-holding descendant did not start')


def finish_scenario(prompt):
    if b'scenario:nonzero' in prompt:
        sys.exit(3)
    if b'scenario:inner-timeout' in prompt or b'scenario:hang' in prompt:
        time.sleep(600)
    if b'scenario:descendant' in prompt:
        leave_descendant()
`;
const PROBE = PROBE_FUNCTIONS + String.raw`

prompt = sys.stdin.buffer.read()
facts = reader_facts(prompt)
verdict = json.loads(@VERDICT@)`;

export function evidenceStub(provider: 'claude' | 'codex'): Buffer {
    const verdict = { ...needsJoe(), question: 'Synthetic evidence stub. No provider ran.' };
    const template = readFileSync(resolve(import.meta.dirname, 'stubs', provider), 'utf8');
    const filled = template.replace('@PROBE@', () => PROBE)
        .replace('@MODEL@', () => JSON.stringify(EVIDENCE_MODEL))
        .replace('@VERDICT@', () => JSON.stringify(JSON.stringify(verdict)));
    if (/@[A-Z]+@/.test(filled)) throw new Error(`the ${provider} stub still has a placeholder`);
    return Buffer.from(filled);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const [inputs, out, launcherPath, launcherSha256] = process.argv.slice(2);
    if (!inputs || !out || !launcherPath || !launcherSha256) { console.error('usage: image-build-check.ts <inputs> <new out dir> <published launcher path> <published launcher SHA-256>'); process.exit(64); }
    const report = await buildGuestImage({
        inputs: resolve(inputs), out: resolve(out), launcher: publishedLauncher(launcherPath, launcherSha256),
        hostBuild: execFileSync('/usr/bin/sw_vers', ['-buildVersion'], { encoding: 'utf8' }).trim(),
        repository: repositoryFiles(resolve(import.meta.dirname, '../../../..')),
        recipes: readerRecipes({ claude: EVIDENCE_CHOICE, codex: EVIDENCE_CHOICE }).files,
        variant: { kind: 'evidence', claude: evidenceStub('claude'), codex: evidenceStub('codex') },
        log: event => console.error(JSON.stringify(event)),
    });
    console.log(JSON.stringify(report, null, 2));
    if (!report.published) process.exitCode = 1;
}
