import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { PROCESS_WITNESS_PROGRAM } from '../../../../server/maintenance/publication/process-generation-program';

// Execute the actual state machine on an injected queue. No live kqueue, PID reads or default startup run.
const SIMULATED_KERNEL = String.raw`
import io
import sys
from types import SimpleNamespace

scope = {"__name__": "inert_fixture"}
exec(sys.argv[1], scope)
Witness, Refused = scope["Witness"], scope["Refused"]


class FakeKernel:
    def __init__(self):
        self.pending = []
        self.held = {}
        self.after_register = None
        self.before_remove = None
        self.registration_refused = False

    def register(self, pid, generation):
        if self.registration_refused:
            raise Refused()
        assert pid not in self.held
        self.held[pid] = generation
        if self.after_register == pid:
            self.exit(pid)

    def remove(self, pid, generation):
        if self.before_remove == pid:
            raise Refused()
        assert self.held.pop(pid) == generation

    def close(self):
        self.closed = True

    def exits(self):
        pending = self.pending
        self.pending = []
        return pending

    def exit(self, pid):
        self.pending.append((pid, self.held.pop(pid)))


kernel = FakeKernel()
watch = Witness(kernel)
def run_program(frames):
    stdin, stdout = sys.stdin, sys.stdout
    destination = io.BytesIO()
    sys.stdin = SimpleNamespace(buffer=io.BytesIO(frames))
    sys.stdout = SimpleNamespace(buffer=destination)
    scope["DarwinKernel"] = lambda: kernel
    try:
        status = scope["main"]()
        return status, destination.getvalue()
    finally:
        sys.stdin, sys.stdout = stdin, stdout


exec(sys.argv[2], {"kernel": kernel, "watch": watch, "Refused": Refused, "run_program": run_program})
`;

function runSynthetic(body: string, simulation = SIMULATED_KERNEL) {
    const output = spawnSync('/usr/bin/python3', ['-I', '-S', '-c', simulation, PROCESS_WITNESS_PROGRAM, body], {
        env: { PATH: '/usr/bin:/bin', LC_ALL: 'C' },
        encoding: 'utf8', timeout: 3_000, maxBuffer: 32_000,
    });
    expect(output.error).toBeUndefined();
    expect(output.stderr).toBe('');
    expect(output.status).toBe(0);
}

describe('watch-scoped native process witness state machine', () => {
    it('keeps a confirmed handle across CWD changes and gives a new handle to a reused PID', () => {
        runSynthetic(`
watch.arm([284])
assert watch.observe([284]) == {"holders": ["284@0000000000000001"], "ended": []}
watch.arm([])
assert watch.observe([]) == {"holders": [], "ended": []}
watch.arm([])
assert watch.observe([284]) == {"holders": ["284@0000000000000001"], "ended": []}
kernel.exit(284)
watch.arm([284])
assert watch.observe([284]) == {"holders": ["284@0000000000000002"], "ended": ["284@0000000000000001"]}
`);
    });

    it('uses actual exits to settle confirmed holders outside the current CWD and discards selector-only handles', () => {
        runSynthetic(`
watch.arm([284, 285, 286])
kernel.exit(285)
assert watch.observe([284]) == {"holders": ["284@0000000000000001"], "ended": []}
assert kernel.held == {284: 1}
watch.arm([])
kernel.exit(284)
assert watch.observe([]) == {"holders": [], "ended": ["284@0000000000000001"]}
watch.arm([286])
assert watch.observe([286]) == {"holders": ["286@0000000000000004"], "ended": []}
`);
    });

    it.each([
        ['unarmed holder', 'watch.arm([284])\nwatch.observe([285])'],
        ['exit after registration but before arm returns', 'kernel.after_register = 284\nwatch.arm([284])'],
        ['exit after arm but before authoritative read-back', 'watch.arm([284])\nkernel.exit(284)\nwatch.observe([284])'],
        ['stale generation event', 'watch.arm([284])\nkernel.pending.append((284, 6))\nwatch.observe([284])'],
        ['unverified registration receipt', 'kernel.registration_refused = True\nwatch.arm([284])'],
        ['unverified removal receipt', 'watch.arm([284])\nkernel.before_remove = 284\nwatch.observe([])'],
    ])('refuses %s', (_name, body) => {
        runSynthetic(`try:
${body.split('\n').map(line => `    ${line}`).join('\n')}
except Refused:
    pass
else:
    raise AssertionError("expected witness refusal")
`);
    });

    it('seals only after input EOF, a finished bracket and disposal of the owned queue', () => {
        runSynthetic(String.raw`
status, frames = run_program(
    b'{"seq":1,"op":"arm","pids":[]}\n'
    b'{"seq":2,"op":"observe","pids":[]}\n'
)
assert status == 0 and kernel.closed
assert frames == (
    b'{"seq":1}\n'
    b'{"seq":2,"holders":[],"ended":[]}\n'
    b'{"seq":2,"sealed":true}\n'
)
`);
    });

    it.each([
        { reason: 'no request', frames: '' },
        { reason: 'an open bracket', frames: String.raw`{"seq":1,"op":"arm","pids":[]}\n` },
        { reason: 'a known holder', frames: String.raw`{"seq":1,"op":"arm","pids":[284]}\n{"seq":2,"op":"observe","pids":[284]}\n` },
        { reason: 'a trailing partial request', frames: String.raw`{"seq":1,"op":"arm","pids":[]}\n{"seq":2,"op":"observe","pids":[]}\n{` },
    ])('refuses to seal with $reason', ({ frames }) => {
        runSynthetic(`try:
    run_program(b'''${frames}''')
except Refused:
    assert kernel.closed
else:
    raise AssertionError("expected seal refusal")
`);
    });
});

// Exercise the stock adapter against the documented Darwin event shape without creating a native queue.
const SIMULATED_SELECT = String.raw`
import sys
from collections import namedtuple
from types import SimpleNamespace

Event = namedtuple("Event", "ident filter flags fflags data udata")
ADD, DELETE, ONESHOT, RECEIPT = 0x1, 0x2, 0x10, 0x40
EOF, ERROR, PROC, EXIT = 0x8000, 0x4000, -5, 0x80000000
PID, GENERATION = 284, 0xFEDCBA9876543210


class Queue:
    def __init__(self):
        self.calls = []
        self.replies = []
        self.closed = False

    def control(self, changes, limit, timeout):
        self.calls.append((changes, limit, timeout))
        return self.replies.pop(0)

    def close(self):
        assert not self.closed
        self.closed = True


queue = Queue()
scope = {"__name__": "inert_fixture"}
exec(sys.argv[1], scope)
scope["sys"] = SimpleNamespace(platform="darwin", maxsize=(1 << 63) - 1)
scope["select"] = SimpleNamespace(
    kqueue=lambda: queue, kevent=Event, KQ_EV_ADD=ADD, KQ_EV_DELETE=DELETE,
    KQ_EV_ONESHOT=ONESHOT, KQ_FILTER_PROC=PROC, KQ_NOTE_EXIT=EXIT,
    KQ_EV_ERROR=ERROR, KQ_EV_EOF=EOF,
)
kernel = scope["DarwinKernel"]()
receipt = Event(PID, PROC, ADD | ONESHOT | RECEIPT | ERROR, EXIT, 0, GENERATION)
exit_note = Event(PID, PROC, EOF | ONESHOT, EXIT, 0, GENERATION)

def require_refusal(operation):
    try:
        operation()
    except scope["Refused"]:
        return
    raise AssertionError("expected native adapter refusal")

exec(sys.argv[2])
`;

describe('Darwin process witness event adapter', () => {
    it('requests the exact flags and forwards only a genuine exit event with its full generation', () => {
        runSynthetic(`
temporary_receipt = receipt._replace(ident=PID + 1, udata=GENERATION + 1)
queue.replies.extend([[receipt], [], [exit_note], [temporary_receipt],
                      [temporary_receipt._replace(flags=DELETE | RECEIPT | ERROR, fflags=0)]])
kernel.register(PID, GENERATION)
assert list(kernel.exits()) == []
assert list(kernel.exits()) == [(PID, GENERATION)]
kernel.register(PID + 1, GENERATION + 1)
kernel.remove(PID + 1, GENERATION + 1)
kernel.close()
assert queue.closed and not queue.replies
assert queue.calls == [
    ([Event(PID, PROC, ADD | ONESHOT | RECEIPT, EXIT, 0, GENERATION)], 1, 0),
    (None, 1025, 0),
    (None, 1025, 0),
    ([Event(PID + 1, PROC, ADD | ONESHOT | RECEIPT, EXIT, 0, GENERATION + 1)], 1, 0),
    ([Event(PID + 1, PROC, DELETE | RECEIPT, 0, 0, GENERATION + 1)], 1, 0),
]
`, SIMULATED_SELECT);
    });

    it('binds a holder only after the registration receipt and settles it only after NOTE_EXIT', () => {
        runSynthetic(`
queue.replies.extend([[], [receipt._replace(udata=1)], [], [], [], [], [], [exit_note._replace(udata=1)], []])
witness = scope["Witness"](kernel)
witness.arm([PID])
assert witness.observe([PID]) == {"holders": ["284@0000000000000001"], "ended": []}
witness.arm([])
assert witness.observe([]) == {"holders": [], "ended": ["284@0000000000000001"]}
witness.seal()
kernel.close()
assert queue.closed and not queue.replies
assert queue.calls[1] == ([Event(PID, PROC, ADD | ONESHOT | RECEIPT, EXIT, 0, 1)], 1, 0)
assert all(call == (None, 1025, 0) for index, call in enumerate(queue.calls) if index != 1)
`, SIMULATED_SELECT);
    });

    it.each([
        '[]', '[receipt, receipt]', '[receipt._replace(data=3)]', '[receipt._replace(flags=EOF)]',
        '[receipt._replace(ident=PID + 1)]', '[receipt._replace(filter=-1)]', '[receipt._replace(udata=GENERATION - 1)]',
    ])('refuses an invalid registration receipt %#', queueReply => {
        runSynthetic(`
queue.replies.append(${queueReply})
require_refusal(lambda: kernel.register(PID, GENERATION))
assert len(queue.calls) == 1 and not queue.replies
`, SIMULATED_SELECT);
    });

    it.each([
        '[exit_note._replace(flags=ONESHOT)]', '[exit_note._replace(flags=EOF | ERROR)]',
        '[exit_note._replace(filter=-1)]', '[exit_note._replace(fflags=0x20000000)]',
        '[exit_note._replace(fflags=EXIT | 0x20000000)]', '[exit_note] * 1025',
    ])('refuses a malformed, unexpected or saturated exit read %#', queueReply => {
        runSynthetic(`
queue.replies.append(${queueReply})
require_refusal(lambda: list(kernel.exits()))
assert queue.calls == [(None, 1025, 0)] and not queue.replies
`, SIMULATED_SELECT);
    });
});
