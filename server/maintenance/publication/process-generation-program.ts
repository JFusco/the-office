// Embedded to keep the exact fixture-reviewed program in the built Office artifact.
export const PROCESS_WITNESS_MAX_HOLDERS = 1024;
export const PROCESS_WITNESS_MAX_FRAME = 64 * 1024;

export const PROCESS_WITNESS_PROGRAM = String.raw`
import json
import select
import sys

MAX_HOLDERS = ${PROCESS_WITNESS_MAX_HOLDERS}
MAX_FRAME = ${PROCESS_WITNESS_MAX_FRAME}
EV_RECEIPT = 0x0040  # sys/event.h; not exposed by every CPython build
MAX_SEQUENCE = (1 << 53) - 1
MAX_GENERATION = (1 << 64) - 1


class Refused(Exception):
    pass


class DarwinKernel:
    def __init__(self):
        if sys.platform != "darwin" or sys.maxsize != (1 << 63) - 1:
            raise Refused()
        self.queue = select.kqueue()

    def change(self, pid, generation, flags, notes):
        request = select.kevent(pid, select.KQ_FILTER_PROC, flags | EV_RECEIPT,
                                notes, 0, generation)
        receipts = self.queue.control([request], 1, 0)
        if len(receipts) != 1:
            raise Refused()
        receipt = receipts[0]
        if (receipt.ident != pid or receipt.filter != select.KQ_FILTER_PROC
                or receipt.udata != generation or not receipt.flags & select.KQ_EV_ERROR or receipt.data != 0):
            raise Refused()

    def register(self, pid, generation):
        self.change(pid, generation, select.KQ_EV_ADD | select.KQ_EV_ONESHOT, select.KQ_NOTE_EXIT)

    def remove(self, pid, generation):
        self.change(pid, generation, select.KQ_EV_DELETE, 0)

    def exits(self):
        events = self.queue.control(None, MAX_HOLDERS + 1, 0)
        if len(events) > MAX_HOLDERS:
            raise Refused()
        for note in events:
            if (note.filter != select.KQ_FILTER_PROC or note.flags & select.KQ_EV_ERROR
                    or not note.flags & select.KQ_EV_EOF or note.fflags != select.KQ_NOTE_EXIT):
                raise Refused()
            yield (note.ident, note.udata)

    def close(self):
        self.queue.close()


class Witness:
    def __init__(self, kernel):
        self.kernel = kernel
        self.active = {}
        self.owed = set()
        self.ended = []
        self.armed = None
        self.generation = 0

    def drain(self):
        pids = set()
        for pid, generation in self.kernel.exits():
            if self.active.get(pid) != generation:
                raise Refused()
            del self.active[pid]
            if pid in self.owed:
                self.owed.remove(pid)
                self.ended.append(identity(pid, generation))
            pids.add(pid)
        return pids

    def arm(self, pids):
        if self.armed is not None:
            raise Refused()
        selected = pid_set(pids)
        self.drain()
        if len(selected | self.active.keys()) > MAX_HOLDERS:
            raise Refused()
        for pid in pids:
            if pid not in self.active:
                if self.generation == MAX_GENERATION:
                    raise Refused()
                self.generation += 1
                self.kernel.register(pid, self.generation)
                self.active[pid] = self.generation
        if self.drain() & selected:
            raise Refused()
        # Every surviving handle is already attached before authoritative reads begin.
        self.armed = dict(self.active)

    def observe(self, pids):
        if self.armed is None:
            raise Refused()
        requested = pid_set(pids)
        self.drain()
        if any(pid not in self.armed or self.active.get(pid) != self.armed[pid] for pid in pids):
            raise Refused()
        # A PID observed only by the preliminary selector never becomes an obligation.
        for pid in self.active.keys() - (self.owed | requested):
            self.kernel.remove(pid, self.active[pid])
            del self.active[pid]
        if self.drain() & requested:
            raise Refused()
        holders = [identity(pid, self.active[pid]) for pid in pids]
        ended = self.ended
        self.ended = []
        self.owed.update(requested)
        self.armed = None
        return {"holders": holders, "ended": ended}

    def seal(self):
        if self.armed is not None or self.active or self.owed or self.ended:
            raise Refused()


def pid_set(pids):
    if not isinstance(pids, list) or len(pids) > MAX_HOLDERS:
        raise Refused()
    if any(type(pid) is not int or not 0 < pid <= 0x7fffffff for pid in pids):
        raise Refused()
    parsed = set(pids)
    if len(parsed) != len(pids):
        raise Refused()
    return parsed


def identity(pid, generation):
    return f"{pid}@{generation:016x}"


def object_once(pairs):
    value = dict(pairs)
    if len(value) != len(pairs):
        raise Refused()
    return value


def write_frame(output, value):
    data = json.dumps(value, separators=(",", ":")).encode("ascii") + b"\n"
    if len(data) > MAX_FRAME:
        raise Refused()
    output.write(data)
    output.flush()


def serve(witness, input, output):
    sequence = 0
    while True:
        frame = input.readline(MAX_FRAME + 1)
        if not frame:
            if not sequence:
                raise Refused()
            witness.seal()
            return sequence
        if len(frame) > MAX_FRAME or not frame.endswith(b"\n"):
            raise Refused()
        request = json.loads(frame, object_pairs_hook=object_once)
        if (not isinstance(request, dict) or type(request.get("seq")) is not int
                or request["seq"] != sequence + 1 or request["seq"] > MAX_SEQUENCE):
            raise Refused()
        sequence = request["seq"]
        if request.get("op") == "arm" and request.keys() == {"seq", "op", "pids"}:
            witness.arm(request["pids"])
            response = {}
        elif request.get("op") == "observe" and request.keys() == {"seq", "op", "pids"}:
            response = witness.observe(request["pids"])
        else:
            raise Refused()
        write_frame(output, {"seq": sequence, **response})


def main():
    kernel = DarwinKernel()
    try:
        sequence = serve(Witness(kernel), sys.stdin.buffer, sys.stdout.buffer)
    finally:
        kernel.close()
    # Only an orderly input EOF and a discharged native watch may emit a seal.
    write_frame(sys.stdout.buffer, {"seq": sequence, "sealed": True})
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        sys.exit(2)
`;
