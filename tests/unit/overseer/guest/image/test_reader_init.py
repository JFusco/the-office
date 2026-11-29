"""Unit tests for server/overseer/guest/image/reader_init.py (#803): everything but the PID 1 entry point.

Run in the builder guest with the image's interpreter:
    /usr/bin/python3.14 -I -B -m unittest discover -v -s /opt/overseer-tests -p 'test_reader_*.py'
"""

import hashlib
import json
import os
import signal
import threading
import stat
import sys
import tempfile
import time
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
for candidate in (HERE, os.path.join(HERE, '..', '..', '..', '..', '..', 'server', 'overseer', 'guest', 'image')):
    if os.path.exists(os.path.join(candidate, 'reader_init.py')):
        sys.path.insert(0, os.path.abspath(candidate))
        break

import reader_init  # noqa: E402
from reader_result import Refused  # noqa: E402

RUN = '0f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a0b'
SH = '/bin/sh'
# The same three members, built by server/overseer/guest/packet-image.ts, digest to this value
# (tests/unit/overseer/guest/image/reader-packet.test.ts).
PACKET_MEMBERS = [('evidence.json', b'{"evidence":true}'), ('provider-schema.json', b'{"type":"object"}'), ('prompt.txt', b'Read the evidence. ' * 40)]
PACKET_SHA256 = '37127ebfa3daf4ba6978dee7f2c4a2a50ab31de0d6912b1285096df6162ad97d'


def refused(test, reason, run, *args):
    """Refused for exactly this reason; any other outcome, an unexpected exception included, fails the assertion."""
    try:
        run(*args)
    except Exception as error:  # noqa: BLE001 - every outcome is asserted below
        test.assertIsInstance(error, Refused, f'{type(error).__name__}: {error}')
        test.assertEqual(error.reason, reason)
    else:
        test.fail(f'not refused; expected {reason}')


def packet(members=PACKET_MEMBERS, end=1024):
    return b''.join(reader_init.packet_header(name, len(data)) + data + bytes(-len(data) % 512) for name, data in members) + bytes(end)


class CommandLineAndDisks(unittest.TestCase):
    def test_only_the_exact_command_lines_select_a_reader(self):
        base = 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader='
        self.assertEqual(reader_init.provider_from_cmdline(base + 'claude\n'), 'claude')
        self.assertEqual(reader_init.provider_from_cmdline(base + 'codex'), 'codex')
        for text in (base + 'other\n', base + 'claude \n', ' ' + base + 'claude', base + 'claude\n\n', base + 'claude init=/bin/sh', ''):
            refused(self, 'command-line', reader_init.provider_from_cmdline, text)

    def test_exactly_one_disk_per_role_with_its_access_mode(self):
        good = [('vda', 'root', True), ('vdb', 'packet', True), ('vdc', 'scratch', False)]
        self.assertEqual(reader_init.resolve_disks(good), {'root': 'vda', 'packet': 'vdb', 'scratch': 'vdc'})
        self.assertEqual(reader_init.resolve_disks(list(reversed(good))), {'root': 'vda', 'packet': 'vdb', 'scratch': 'vdc'})
        for listing in (good[:2], good + [('vdd', 'scratch', False)], good + [('vdd', 'share', False)],
                        [('vda', 'root', False)] + good[1:], good[:2] + [('vdc', 'scratch', True)], good[:2] + [('vdc', 'scratch', None)]):
            refused(self, 'disks', reader_init.resolve_disks, listing)

    def test_disks_are_listed_from_sysfs_serials_and_flags(self):
        with tempfile.TemporaryDirectory() as sys_block:
            for name, serial, ro in (('vda', 'root\n', '1\n'), ('vdb', 'packet\n', '1\n'), ('vdc', 'scratch\n', '0\n'), ('vdd', 'odd', 'x\n')):
                os.mkdir(os.path.join(sys_block, name))
                for attribute, value in (('serial', serial), ('ro', ro)):
                    with open(os.path.join(sys_block, name, attribute), 'w') as handle:
                        handle.write(value)
            os.mkdir(os.path.join(sys_block, 'loop0'))
            self.assertEqual(reader_init.list_disks(sys_block), [('vda', 'root', True), ('vdb', 'packet', True), ('vdc', 'scratch', False), ('vdd', 'odd', None)])


class ScratchHeader(unittest.TestCase):
    def header(self, text=f'overseer-scratch 1 {RUN}\n'):
        return text.encode('ascii').ljust(512, b'\0')

    def test_the_exact_header_yields_its_run(self):
        self.assertEqual(reader_init.scratch_run_id(self.header()), RUN)

    def test_any_other_sector_is_refused(self):
        for sector in (self.header()[:511], self.header() + b'\0', self.header(f'overseer-scratch 2 {RUN}\n'), self.header(f'overseer-scratch 1 {RUN.upper()}\n'),
                       self.header(f'overseer-scratch 1 {RUN} \n'), self.header(f'overseer-scratch 1 {RUN}'), self.header()[:-1] + b'\x01',
                       self.header()[:100] + b'\x20' + self.header()[101:], bytes(512), 'text'):
            refused(self, 'scratch-header', reader_init.scratch_run_id, sector)

    def test_taking_the_scratch_disk_erases_the_header_and_reads_it_back(self):
        with tempfile.NamedTemporaryFile() as disk:
            disk.write(self.header() + b'\x55' * 4096)
            disk.flush()
            try:
                run_id = reader_init.take_scratch(disk.name)
            except Refused as error:
                self.fail(f'take_scratch refused a valid header: {error.reason}')
            self.assertEqual(run_id, RUN)
            with open(disk.name, 'rb') as handle:
                data = handle.read()
            self.assertEqual(data, bytes(512) + b'\x55' * 4096)
            refused(self, 'scratch-header', reader_init.take_scratch, disk.name)


class Packet(unittest.TestCase):
    def test_the_header_matches_the_host_builder(self):
        image = packet()
        self.assertEqual(hashlib.sha256(image).hexdigest(), PACKET_SHA256)
        self.assertEqual(reader_init.packet_members(image), PACKET_MEMBERS)
        self.assertEqual(reader_init.packet_members(image + bytes(512)), PACKET_MEMBERS)
        empty = [(name, b'') for name, _ in PACKET_MEMBERS]
        self.assertEqual(reader_init.packet_members(packet(empty)), empty)

    def test_order_metadata_padding_and_ending_are_exact(self):
        image = packet()
        swapped = [PACKET_MEMBERS[1], PACKET_MEMBERS[0], PACKET_MEMBERS[2]]
        changed_mode = bytearray(image)
        changed_mode[100:108] = b'0000644\0'
        bad_padding = bytearray(image)
        bad_padding[512 + 17] = 1
        bad_size = bytearray(image)
        bad_size[124:136] = b'0000000002x\0'
        for case in (packet(swapped), bytes(changed_mode), bytes(bad_padding), bytes(bad_size), packet(end=512), packet(end=0),
                     image + b'\x01' + bytes(511), image[:-1], image[:1024], packet(PACKET_MEMBERS + [('prompt.txt', b'x')]), 'image'):
            refused(self, 'packet', reader_init.packet_members, case)

    def test_member_and_image_bounds(self):
        oversized = reader_init.packet_header('evidence.json', reader_init.PACKET_ENTRY_MAX_BYTES + 1) + bytes(1024)
        refused(self, 'packet', reader_init.packet_members, oversized)
        refused(self, 'packet', reader_init.packet_members, bytes(reader_init.PACKET_IMAGE_MAX_BYTES + 512))
        with tempfile.NamedTemporaryFile() as device:
            device.write(packet())
            device.flush()
            self.assertEqual(reader_init.read_device(device.name, 4608), packet())
            refused(self, 'packet', reader_init.read_device, device.name, 4607)

    def test_the_snapshot_is_root_style_read_only(self):
        with tempfile.TemporaryDirectory() as parent:
            folder = os.path.join(parent, 'snapshot')
            reader_init.write_snapshot(folder, PACKET_MEMBERS)
            self.assertEqual(stat.S_IMODE(os.stat(folder).st_mode), 0o555)
            for name, data in PACKET_MEMBERS:
                path = os.path.join(folder, name)
                self.assertEqual(stat.S_IMODE(os.lstat(path).st_mode), 0o444)
                with open(path, 'rb') as handle:
                    self.assertEqual(handle.read(), data)
            self.assertEqual(sorted(os.listdir(folder)), sorted(name for name, _ in PACKET_MEMBERS))
            with self.assertRaises(FileExistsError):
                reader_init.write_snapshot(folder, PACKET_MEMBERS)


class Recipe(unittest.TestCase):
    ARGV = b'-p\0--model\0claude-sonnet-5-5\0'

    def recipe(self, **changes):
        fields = {'provider': 'claude', 'model': 'claude-sonnet-5-5', 'effort': 'high', 'deadlineSeconds': 600, 'argvSha256': hashlib.sha256(self.ARGV).hexdigest()}
        fields.update(changes)
        return json.dumps({key: value for key, value in fields.items() if value is not ...}).encode()

    def test_a_bound_recipe_yields_model_effort_deadline_and_argv(self):
        self.assertEqual(reader_init.reader_recipe('claude', self.recipe(), self.ARGV),
                         {'model': 'claude-sonnet-5-5', 'effort': 'high', 'deadline': 600, 'argv': ['-p', '--model', 'claude-sonnet-5-5']})
        self.assertEqual(reader_init.reader_recipe('claude', self.recipe(deadlineSeconds=3600), self.ARGV)['deadline'], 3600)

    def test_unbound_or_malformed_recipes_are_refused(self):
        for recipe, argv in ((self.recipe(provider='codex'), self.ARGV), (self.recipe(model='bad model'), self.ARGV), (self.recipe(effort=3), self.ARGV),
                             (self.recipe(deadlineSeconds=0), self.ARGV), (self.recipe(deadlineSeconds=3601), self.ARGV), (self.recipe(deadlineSeconds=True), self.ARGV),
                             (self.recipe(deadlineSeconds=1.5), self.ARGV), (self.recipe(argvSha256='0' * 64), self.ARGV), (self.recipe(extra=1), self.ARGV),
                             (self.recipe(effort=...), self.ARGV), (b'[]', self.ARGV), (b'\xff', self.ARGV), (b'{"a":NaN}', self.ARGV)):
            refused(self, 'recipe', reader_init.reader_recipe, 'claude', recipe, argv)
        for argv in (b'-p\0--model', b'\0', b'-p\0\0x\0', b'\xff\0'):
            refused(self, 'recipe', reader_init.reader_recipe, 'claude', self.recipe(argvSha256=hashlib.sha256(argv).hexdigest()), argv)

    def test_the_environment_and_command_are_fixed(self):
        self.assertEqual(reader_init.reader_environment('claude'), {
            'PATH': '/usr/bin:/bin:/usr/sbin:/sbin', 'LANG': 'en_US.UTF-8', 'LC_ALL': 'en_US.UTF-8', 'HOME': '/run/r/home', 'TMPDIR': '/run/r/tmp',
            'CLAUDE_CONFIG_DIR': '/run/r/provider', 'OFFICE_DATA_ROOT': '/run/r/office-data', 'OFFICE_NO_POLL': '1'})
        codex = reader_init.reader_environment('codex')
        self.assertEqual(codex['CODEX_HOME'], '/run/r/provider')
        self.assertNotIn('CLAUDE_CONFIG_DIR', codex)
        refused(self, 'provider', reader_init.reader_environment, 'gemini')
        self.assertEqual(reader_init.reader_command('codex', ['exec', '-']), [
            '/bin/setpriv', '--reuid=1000', '--regid=1000', '--clear-groups', '--inh-caps=-all', '--ambient-caps=-all',
            '--bounding-set=-all', '--no-new-privs', '--', '/opt/codex/codex', 'exec', '-'])


def group_sweep(pid):
    try:
        os.killpg(pid, signal.SIGKILL)
    except ProcessLookupError:
        pass


class Supervision(unittest.TestCase):
    def run_script(self, script, deadline=10, spool_max=1024 * 1024, stdin=b'prompt'):
        with tempfile.TemporaryDirectory() as home, tempfile.TemporaryFile() as prompt:
            prompt.write(stdin)
            prompt.seek(0)
            pid, out = reader_init.spawn([SH, '-c', script], home, {'PATH': '/usr/bin:/bin', 'HOME': home}, prompt.fileno())
            return reader_init.supervise(pid, out, deadline, group_sweep, spool_max)

    def test_a_clean_exit_returns_stdout_with_the_prompt_on_stdin(self):
        self.assertEqual(self.run_script('printf "out:"; cat; printf "|%s" "$HOME" >/dev/null; exit 0'), (b'out:prompt', None))
        self.assertEqual(self.run_script('exec 1>&-; exit 0'), (b'', None))
        self.assertEqual(self.run_script('echo error >&2; exit 0'), (b'', None))

    def test_nonzero_exit_timeout_and_overflow_fail(self):
        self.assertEqual(self.run_script('printf partial; exit 3'), (b'partial', 'nonzero-exit'))
        started = time.monotonic()
        self.assertEqual(self.run_script('sleep 30', deadline=1)[1], 'timeout')
        self.assertLess(time.monotonic() - started, 10)
        self.assertEqual(self.run_script('head -c 5000 /dev/zero; exit 0', spool_max=4096)[1], 'overflow')
        self.assertEqual(self.run_script('head -c 4096 /dev/zero; exit 0', spool_max=4096), (bytes(4096), None))

    def test_the_leader_exit_is_seen_while_a_descendant_holds_stdout(self):
        started = time.monotonic()
        stdout, failure = self.run_script('(sleep 30; printf late) & printf early; exit 0')
        self.assertEqual((stdout, failure), (b'early', None))
        self.assertLess(time.monotonic() - started, 10)

    def test_a_descendant_the_sweep_cannot_reach_leaves_cleanup_unconfirmed(self):
        with tempfile.TemporaryDirectory() as folder:
            marker = os.path.join(folder, 'pid')
            original = reader_init.DRAIN_GRACE_SECONDS
            reader_init.DRAIN_GRACE_SECONDS = 1
            try:
                script = f'{sys.executable} -I -c "import os,time; os.setsid(); open(\'{marker}\',\'w\').write(str(os.getpid())); time.sleep(30)" & sleep 2; exit 0'
                stdout, failure = self.run_script(script)
            finally:
                reader_init.DRAIN_GRACE_SECONDS = original
                if os.path.exists(marker):
                    with open(marker) as handle:
                        os.kill(int(handle.read()), signal.SIGKILL)
            self.assertEqual(failure, 'unconfirmed-cleanup')


class Processes(unittest.TestCase):
    def test_everything_but_pid_1_and_kernel_threads_remains(self):
        with tempfile.TemporaryDirectory() as proc:
            for pid, line in (('1', '1 (init) S 0 1'), ('2', '2 (kthreadd) S 0 0'), ('3', '3 (kworker/0:0) I 2 0'),
                              ('40', '40 (a) b) S 1 40'), ('41', '41 (python3) S 40 40'), ('self', '')):
                os.mkdir(os.path.join(proc, pid))
                with open(os.path.join(proc, pid, 'stat'), 'w') as handle:
                    handle.write(line)
            os.mkdir(os.path.join(proc, '99'))
            self.assertEqual(reader_init.remaining_processes(proc), [40, 41])


class Port(unittest.TestCase):
    def test_one_frame_is_written_untranslated(self):
        master, slave = os.openpty()
        try:
            frame = b'overseer-guest-result 1 header\npayload\n'
            received = bytearray()

            def drain():
                while len(received) < len(frame):
                    received.extend(os.read(master, 4096))
            reader = threading.Thread(target=drain, daemon=True)
            reader.start()
            reader_init.publish(frame, os.ttyname(slave))
            reader.join(10)
            self.assertEqual(bytes(received), frame)
        finally:
            os.close(master)
            os.close(slave)


if __name__ == '__main__':
    unittest.main()
