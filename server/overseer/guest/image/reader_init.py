"""PID 1 of the Overseer reader guest, after the early init's switch_root (#803).

One boot runs one reader once and publishes at most one result:

1. Read the selected reader from the exact kernel command line, and find exactly one disk for each of
   root, packet and scratch by its virtio serial and read-only flag.
2. Check the scratch disk's 512-byte run header, keep the run ID, erase the header, format the disk
   as ext4 and mount it at /run/r.
3. Extract the packet's three fixed members into a read-only snapshot, and check the free space.
4. Run the reader through setpriv as UID/GID 1000 with no capabilities and no_new_privs, its prompt on
   stdin, stdout drained into a bounded in-memory spool, under a monotonic deadline.
5. Kill and reap every remaining process, confirm none is left, collect the verdict, and only then
   open the verdict port and write one frame.
6. Power off directly, on success and on every handled failure.

Everything except main() is importable without side effects, so the unit tests run the same code.
"""

import hashlib
import os
import select
import signal
import stat
import subprocess
import termios
import time

import reader_result
from reader_result import Refused

PROVIDERS = ('claude', 'codex')
COMMAND_LINES = {provider: f'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader={provider}' for provider in PROVIDERS}
DISKS = {'root': True, 'packet': True, 'scratch': False}
SCRATCH_HEADER_BYTES = 512
SCRATCH_PREFIX = b'overseer-scratch 1 '
PACKET_NAMES = ('evidence.json', 'provider-schema.json', 'prompt.txt')
PACKET_ENTRY_MAX_BYTES = 33_554_432
PACKET_IMAGE_MAX_BYTES = 67_108_864
FREE_MIN_BYTES = 10 * 1024 * 1024
DEADLINE_MAX_SECONDS = 3600
DRAIN_GRACE_SECONDS = 5
READER_UID = READER_GID = 1000

RUN = '/run/r'
RUN_FOLDERS = ('home', 'tmp', 'provider', 'office-data')
PROGRAMS = {'claude': '/opt/claude/claude', 'codex': '/opt/codex/codex'}
PROVIDER_DIRECTORY = {'claude': 'CLAUDE_CONFIG_DIR', 'codex': 'CODEX_HOME'}
RECIPES = '/etc/overseer'
BUSYBOX = '/bin/busybox'
MKE2FS = '/sbin/mke2fs'
SETPRIV = '/bin/setpriv'
PORT = '/dev/hvc0'
TOOL_PATH = '/usr/bin:/bin:/usr/sbin:/sbin'
LOCALE = 'en_US.UTF-8'


def provider_from_cmdline(text):
    """The reader the exact command line selects; anything else is refused."""
    line = text[:-1] if text.endswith('\n') else text
    for provider, expected in COMMAND_LINES.items():
        if line == expected:
            return provider
    raise Refused('command-line')


def resolve_disks(listing):
    """{role: device name} from [(name, serial, read_only)], requiring exactly one disk per role and no other."""
    found = {}
    for name, serial, read_only in listing:
        if serial not in DISKS or serial in found or DISKS[serial] is not read_only:
            raise Refused('disks')
        found[serial] = name
    if set(found) != set(DISKS):
        raise Refused('disks')
    return found


def list_disks(sys_block='/sys/block'):
    """Every virtio disk with its serial and read-only flag, as sysfs reports them."""
    listing = []
    for name in sorted(os.listdir(sys_block)):
        if not name.startswith('vd'):
            continue
        with open(os.path.join(sys_block, name, 'serial'), 'rb') as serial, open(os.path.join(sys_block, name, 'ro'), 'rb') as flag:
            text, ro = serial.read(256).rstrip(b'\n').decode('ascii', errors='replace'), flag.read(8).strip()
        listing.append((name, text, {b'1': True, b'0': False}.get(ro)))
    return listing


def scratch_run_id(sector):
    """The run ID in an exact `overseer-scratch 1 <uuid>\\n` header with zero padding to 512 bytes."""
    if not isinstance(sector, bytes) or len(sector) != SCRATCH_HEADER_BYTES or not sector.startswith(SCRATCH_PREFIX):
        raise Refused('scratch-header')
    end = len(SCRATCH_PREFIX) + 36
    run_id = sector[len(SCRATCH_PREFIX):end].decode('ascii', errors='replace')
    if not reader_result.RUN_ID.fullmatch(run_id) or sector[end:end + 1] != b'\n' or sector[end + 1:].count(0) != SCRATCH_HEADER_BYTES - end - 1:
        raise Refused('scratch-header')
    return run_id


def take_scratch(device):
    """Reads and checks the run header, then erases it and reads the erasure back."""
    fd = os.open(device, os.O_RDWR | os.O_EXCL | os.O_CLOEXEC)
    try:
        run_id = scratch_run_id(os.pread(fd, SCRATCH_HEADER_BYTES, 0))
        zeros = bytes(SCRATCH_HEADER_BYTES)
        if os.pwrite(fd, zeros, 0) != SCRATCH_HEADER_BYTES:
            raise Refused('scratch-erase')
        os.fsync(fd)
        if os.pread(fd, SCRATCH_HEADER_BYTES, 0) != zeros:
            raise Refused('scratch-erase')
        return run_id
    finally:
        os.close(fd)


def _octal(width, value):
    digits = format(value, 'o').zfill(width - 1)
    if len(digits) != width - 1:
        raise Refused('packet')
    return digits.encode('ascii') + b'\0'


def packet_header(name, size):
    """The exact ustar header server/overseer/guest/packet-image.ts writes for one member."""
    header = bytearray(512)
    header[0:len(name)] = name.encode('ascii')
    header[100:108] = _octal(8, 0o444)
    header[108:116] = _octal(8, 0)
    header[116:124] = _octal(8, 0)
    header[124:136] = _octal(12, size)
    header[136:148] = _octal(12, 0)
    header[156] = 0x30
    header[257:262] = b'ustar'
    header[263:265] = b'00'
    header[329:337] = _octal(8, 0)
    header[337:345] = _octal(8, 0)
    header[148:156] = b' ' * 8
    header[148:155] = _octal(7, sum(header))
    header[155] = 0x20
    return bytes(header)


def packet_members(image):
    """The three fixed members, in order, from a packet built exactly as packet-image.ts builds it."""
    if not isinstance(image, bytes) or len(image) > PACKET_IMAGE_MAX_BYTES or len(image) % 512:
        raise Refused('packet')
    members, cursor = [], 0
    for name in PACKET_NAMES:
        header = image[cursor:cursor + 512]
        if len(header) != 512:
            raise Refused('packet')
        size_field = header[124:135]
        if not size_field.isdigit() or any(digit > ord('7') for digit in size_field):
            raise Refused('packet')
        size = int(size_field, 8)
        if size > PACKET_ENTRY_MAX_BYTES or header != packet_header(name, size):
            raise Refused('packet')
        start, padded = cursor + 512, 512 * -(-size // 512)
        body = image[start:start + padded]
        if len(body) != padded or body[size:].count(0) != padded - size:
            raise Refused('packet')
        members.append((name, body[:size]))
        cursor = start + padded
    rest = image[cursor:]
    if len(rest) < 1024 or rest.count(0) != len(rest):
        raise Refused('packet')
    return members


def read_device(device, limit):
    """A whole block device of at most limit bytes."""
    fd = os.open(device, os.O_RDONLY | os.O_CLOEXEC)
    try:
        data = reader_result.read_bounded(fd, limit + 1)
    finally:
        os.close(fd)
    if len(data) > limit:
        raise Refused('packet')
    return data


def write_snapshot(folder, members):
    """Each member as a root-owned 0444 file in a fresh folder, which then becomes 0555."""
    os.mkdir(folder, 0o700)
    for name, data in members:
        fd = os.open(os.path.join(folder, name), os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, 0o444)
        try:
            reader_result.write_all(fd, data)
            os.fchmod(fd, 0o444)
            os.fsync(fd)
        finally:
            os.close(fd)
    os.chmod(folder, 0o555)


def reader_recipe(provider, recipe_bytes, argv_bytes):
    """The reader's model, effort, deadline and NUL-terminated argv, bound to each other by digest."""
    try:
        recipe = reader_result.strict_json(recipe_bytes.decode('utf-8'))
    except (UnicodeDecodeError, ValueError):
        raise Refused('recipe') from None
    if not isinstance(recipe, dict) or sorted(recipe) != ['argvSha256', 'deadlineSeconds', 'effort', 'model', 'provider']:
        raise Refused('recipe')
    deadline = recipe['deadlineSeconds']
    if recipe['provider'] != provider or not isinstance(recipe['model'], str) or not reader_result.MODEL.fullmatch(recipe['model']) \
            or not isinstance(recipe['effort'], str) or type(deadline) is not int or not 0 < deadline <= DEADLINE_MAX_SECONDS \
            or recipe['argvSha256'] != hashlib.sha256(argv_bytes).hexdigest():
        raise Refused('recipe')
    if not argv_bytes.endswith(b'\0'):
        raise Refused('recipe')
    try:
        argv = [part.decode('utf-8') for part in argv_bytes[:-1].split(b'\0')]
    except UnicodeDecodeError:
        raise Refused('recipe') from None
    if not argv or any(part == '' for part in argv):
        raise Refused('recipe')
    return {'model': recipe['model'], 'effort': recipe['effort'], 'deadline': deadline, 'argv': argv}


def reader_environment(provider, run=RUN):
    """The guest equivalent of server/overseer/worker-environment.ts: fixed constants and the run's own folders."""
    if provider not in PROVIDERS:
        raise Refused('provider')
    return {
        'PATH': TOOL_PATH, 'LANG': LOCALE, 'LC_ALL': LOCALE,
        'HOME': f'{run}/home', 'TMPDIR': f'{run}/tmp', PROVIDER_DIRECTORY[provider]: f'{run}/provider',
        'OFFICE_DATA_ROOT': f'{run}/office-data', 'OFFICE_NO_POLL': '1',
    }


def reader_command(provider, argv):
    """setpriv to UID/GID 1000 with no groups, every capability set empty and no_new_privs, then the provider."""
    return [SETPRIV, f'--reuid={READER_UID}', f'--regid={READER_GID}', '--clear-groups',
            '--inh-caps=-all', '--ambient-caps=-all', '--bounding-set=-all', '--no-new-privs', '--', PROGRAMS[provider], *argv]


def spawn(command, cwd, env, stdin_fd):
    """The reader as the leader of its own session: prompt on stdin, stdout to a pipe, stderr to /dev/null."""
    read_end, write_end = os.pipe()
    pid = os.fork()
    if pid == 0:
        try:
            os.setsid()
            os.dup2(stdin_fd, 0)
            os.dup2(write_end, 1)
            os.dup2(os.open('/dev/null', os.O_WRONLY), 2)
            os.chdir(cwd)
            os.execve(command[0], command, env)
        finally:
            os._exit(127)
    os.close(write_end)
    os.set_blocking(read_end, False)
    return pid, read_end


def supervise(pid, out, deadline_seconds, sweep, spool_max=reader_result.SPOOL_MAX_BYTES, clock=time.monotonic):
    """
    Drains the reader's stdout while watching its leader, independently of pipe EOF, until the leader
    exits, the deadline passes or the spool would overflow. Then sweep() kills and reaps whatever is
    left, and the pipe is drained to EOF. Returns (stdout, failure or None).
    """
    started, spool, failure, leader = clock(), bytearray(), None, None
    poller = select.poll()
    poller.register(out, select.POLLIN | select.POLLHUP | select.POLLERR)

    def drain(timeout_ms):
        nonlocal failure
        if not poller.poll(timeout_ms):
            return False
        try:
            chunk = os.read(out, 65536)
        except BlockingIOError:
            return False
        if not chunk:
            return True
        if len(spool) + len(chunk) > spool_max:
            failure = failure or 'overflow'
            return True
        spool.extend(chunk)
        return False

    eof = False
    while leader is None and failure is None:
        remaining = started + deadline_seconds - clock()
        if remaining <= 0:
            failure = 'timeout'
            break
        done, status = os.waitpid(pid, os.WNOHANG)
        if done:
            leader = os.waitstatus_to_exitcode(status)
            break
        if not eof:
            eof = drain(int(min(50, remaining * 1000)) or 1)
        else:
            time.sleep(min(0.05, remaining))
    sweep(pid)
    grace = clock() + DRAIN_GRACE_SECONDS
    while not eof and failure != 'overflow':
        if clock() >= grace:
            failure = failure or 'unconfirmed-cleanup'
            break
        eof = drain(50)
    os.close(out)
    if failure is None and leader != 0:
        failure = 'nonzero-exit'
    return bytes(spool), failure


def sweep_all(_leader):
    """As PID 1: SIGKILL every other process, adopted ones included, and reap until none is a child."""
    try:
        os.kill(-1, signal.SIGKILL)
    except ProcessLookupError:
        pass
    while True:
        try:
            os.waitpid(-1, 0)
        except ChildProcessError:
            return


def remaining_processes(proc='/proc'):
    """Every process but PID 1 and kernel threads (kthreadd and its children)."""
    left = []
    for name in os.listdir(proc):
        if not name.isdigit() or name in ('1', '2'):
            continue
        try:
            with open(os.path.join(proc, name, 'stat'), 'rb') as handle:
                data = handle.read(4096)
        except (FileNotFoundError, ProcessLookupError):
            continue
        fields = data[data.rindex(b')') + 2:].split()
        if int(fields[1]) != 2:
            left.append(int(name))
    return sorted(left)


def publish(data, port=PORT):
    """Opens the verdict port without a controlling terminal, turns off output translation and writes one frame."""
    fd = os.open(port, os.O_WRONLY | os.O_NOCTTY | os.O_CLOEXEC)
    try:
        attributes = termios.tcgetattr(fd)
        attributes[1] &= ~termios.OPOST
        termios.tcsetattr(fd, termios.TCSANOW, attributes)
        reader_result.write_all(fd, data)
        termios.tcdrain(fd)
    finally:
        os.close(fd)


def _tool(*command):
    subprocess.run(command, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                   env={'PATH': TOOL_PATH}, timeout=120, check=True)


def _space_check(folder, size):
    """As UID/GID 1000: write, sync and read back size bytes in folder."""
    pid = os.fork()
    if pid == 0:
        code = 1
        try:
            os.setgroups([])
            os.setgid(READER_GID)
            os.setuid(READER_UID)
            path, block = os.path.join(folder, '.space-check'), hashlib.sha256(b'overseer').digest() * 2048
            fd = os.open(path, os.O_RDWR | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, 0o600)
            for _ in range(size // len(block)):
                reader_result.write_all(fd, block)
            os.fsync(fd)
            data = os.pread(fd, size, 0)
            os.close(fd)
            os.unlink(path)
            code = 0 if data == block * (size // len(block)) else 1
        finally:
            os._exit(code)
    _, status = os.waitpid(pid, 0)
    if os.waitstatus_to_exitcode(status) != 0:
        raise Refused('space')


def restrict_devices(disks, dev='/dev'):
    """The raw disks and the verdict port stay root-only, whatever mode devtmpfs gave them."""
    for path, kind in [(f'{dev}/{name}', stat.S_ISBLK) for name in disks.values()] + [(f'{dev}/hvc0', stat.S_ISCHR)]:
        fd = os.open(path, os.O_PATH | os.O_NOFOLLOW | os.O_CLOEXEC)
        try:
            if not kind(os.fstat(fd).st_mode):
                raise Refused('devices')
            os.chown(f'/proc/self/fd/{fd}', 0, 0)
            os.chmod(f'/proc/self/fd/{fd}', 0o600)
        finally:
            os.close(fd)


def prepare(provider):
    """Steps 1 to 3: disks, scratch, the run folders and the snapshot. Returns the run ID."""
    disks = resolve_disks(list_disks())
    restrict_devices(disks)
    run_id = take_scratch(f'/dev/{disks["scratch"]}')
    _tool(MKE2FS, '-q', '-F', '-t', 'ext4', '-m', '0', '-E', 'root_owner=0:0', f'/dev/{disks["scratch"]}')
    _tool(BUSYBOX, 'mount', '-t', 'ext4', '-o', 'nosuid,nodev,noatime', f'/dev/{disks["scratch"]}', RUN)
    os.chown(RUN, 0, 0)
    os.chmod(RUN, 0o711)
    for name in RUN_FOLDERS:
        os.mkdir(f'{RUN}/{name}', 0o700)
        os.chown(f'{RUN}/{name}', READER_UID, READER_GID)
    write_snapshot(f'{RUN}/snapshot', packet_members(read_device(f'/dev/{disks["packet"]}', PACKET_IMAGE_MAX_BYTES)))
    _tool(BUSYBOX, 'mount', '--bind', f'{RUN}/snapshot', f'{RUN}/snapshot')
    _tool(BUSYBOX, 'mount', '-o', 'remount,bind,ro,nosuid,nodev', f'{RUN}/snapshot')
    facts = os.statvfs(RUN)
    if facts.f_bavail * facts.f_frsize < FREE_MIN_BYTES:
        raise Refused('space')
    _space_check(f'{RUN}/tmp', FREE_MIN_BYTES)
    return run_id


def collect(provider, stdout, recipe):
    if provider == 'claude':
        return reader_result.claude_verdict(stdout, recipe['model'])
    tmp = os.open(f'{RUN}/tmp', os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW | os.O_CLOEXEC)
    try:
        facts = os.fstat(tmp)
        if not stat.S_ISDIR(facts.st_mode) or facts.st_uid != READER_UID:
            raise Refused('last-message-unsafe')
        return reader_result.codex_verdict(tmp)
    finally:
        os.close(tmp)


def run():
    with open('/proc/cmdline', 'r', encoding='ascii') as handle:
        provider = provider_from_cmdline(handle.read(4096))
    with open(f'{RECIPES}/{provider}.json', 'rb') as recipe, open(f'{RECIPES}/{provider}.argv', 'rb') as argv:
        chosen = reader_recipe(provider, recipe.read(65536), argv.read(1_048_576))
    run_id = prepare(provider)
    prompt = os.open(f'{RUN}/snapshot/prompt.txt', os.O_RDONLY | os.O_NOFOLLOW | os.O_CLOEXEC)
    pid, out = spawn(reader_command(provider, chosen['argv']), f'{RUN}/home', reader_environment(provider), prompt)
    os.close(prompt)
    stdout, failure = supervise(pid, out, chosen['deadline'], sweep_all)
    if remaining_processes():
        raise Refused('unconfirmed-cleanup')
    if failure:
        raise Refused(failure)
    publish(reader_result.frame(run_id, reader_result.envelope(run_id, collect(provider, stdout, chosen))))


def main():
    try:
        os.chdir('/')
        run()
    except BaseException:
        pass
    finally:
        os.sync()
        os.execv(BUSYBOX, [BUSYBOX, 'poweroff', '-f'])


if __name__ == '__main__':
    main()
