import { describe, expect, it, vi } from 'vitest';
import { createProcessWitness, type ProcessWitnessTransport } from '../../../../server/maintenance/publication/process-generation';
import { PROCESS_WITNESS_MAX_HOLDERS } from '../../../../server/maintenance/publication/process-generation-program';

const pid = 284;
const key = (pid: number, generation: number) => `${pid}@${generation.toString(16).padStart(16, '0')}`;
const response = (seq: number, holders: string[] = [], ended: string[] = []) => ({ seq, holders, ended });

function fixture() {
    const exchange = vi.fn<ProcessWitnessTransport['exchange']>();
    const close = vi.fn<ProcessWitnessTransport['close']>(async () => {});
    const open = vi.fn(() => ({ exchange, close }));
    return { witness: createProcessWitness(open), exchange, open, close };
}

describe('process exit witness', () => {
    it('reuses one observer across brackets and associates known exits with the exact generation', async () => {
        const { witness, exchange, open, close } = fixture();
        const first = key(pid, 1), successor = key(pid, 3);
        exchange.mockResolvedValueOnce({ seq: 1 }).mockResolvedValueOnce(response(2, [first]))
            .mockResolvedValueOnce({ seq: 3 }).mockResolvedValueOnce(response(4, [first]))
            .mockResolvedValueOnce({ seq: 5 }).mockResolvedValueOnce(response(6, [successor], [first]));
        await witness.arm([pid], 100);
        expect(await witness.observe([pid], 101)).toEqual({ holders: [first], ended: [] });
        await witness.arm([], 100);
        expect(await witness.observe([pid], 101)).toEqual({ holders: [first], ended: [] });
        await witness.arm([pid], 100);
        expect(await witness.observe([pid], 101)).toEqual({ holders: [successor], ended: [first] });
        expect(open).toHaveBeenCalledTimes(1);
        expect(exchange.mock.calls).toEqual([
            [{ seq: 1, op: 'arm', pids: [pid] }, 100], [{ seq: 2, op: 'observe', pids: [pid] }, 101],
            [{ seq: 3, op: 'arm', pids: [] }, 100], [{ seq: 4, op: 'observe', pids: [pid] }, 101],
            [{ seq: 5, op: 'arm', pids: [pid] }, 100], [{ seq: 6, op: 'observe', pids: [pid] }, 101],
        ]);
        await expect(witness.close()).rejects.toThrow('Process exit witness is unavailable');
        expect(close).toHaveBeenCalledExactlyOnceWith(undefined);
    });

    it('supplies a seal sequence only after a completed bracket with no holder obligations', async () => {
        const { witness, exchange, close } = fixture();
        const first = key(pid, 1);
        exchange.mockResolvedValueOnce({ seq: 1 }).mockResolvedValueOnce(response(2, [first]))
            .mockResolvedValueOnce({ seq: 3 }).mockResolvedValueOnce(response(4, [], [first]));
        await witness.arm([pid], 100);
        await witness.observe([pid], 100);
        await witness.arm([], 100);
        await witness.observe([], 100);
        await witness.close();
        await witness.close();
        expect(close).toHaveBeenCalledExactlyOnceWith(4);
    });

    it('does not dispatch a new unarmed PID and never reopens an uncertain watch', async () => {
        const { witness, exchange, open } = fixture();
        exchange.mockResolvedValueOnce({ seq: 1 });
        await witness.arm([pid], 100);
        await expect(witness.observe([pid + 1], 100)).rejects.toThrow('Process exit witness is unavailable');
        await expect(witness.arm([pid + 1], 100)).rejects.toThrow('Process exit witness is unavailable');
        expect(exchange).toHaveBeenCalledOnce();
        expect(open).toHaveBeenCalledOnce();
    });

    it.each([
        response(4, [], [key(pid, 1)]),
        response(2, [key(pid + 1, 1)]),
        response(2, [key(pid, 1) + '\n']),
        response(2, [key(pid, 0)]),
        response(2, [key(pid, 1)], [key(pid + 1, 2)]),
        { ...response(2, [key(pid, 1)]), unexpected: 'field' },
    ])('rejects an inconsistent reply %#', async reply => {
        const { witness, exchange } = fixture();
        exchange.mockResolvedValueOnce({ seq: 1 }).mockResolvedValueOnce(reply);
        await witness.arm([pid], 100);
        await expect(witness.observe([pid], 100)).rejects.toThrow('Process exit witness is unavailable');
    });

    it('rejects reusing an ended generation even if the same PID is selected again', async () => {
        const { witness, exchange } = fixture();
        const first = key(pid, 1);
        exchange.mockResolvedValueOnce({ seq: 1 }).mockResolvedValueOnce(response(2, [first]))
            .mockResolvedValueOnce({ seq: 3 }).mockResolvedValueOnce(response(4, [first], [first]));
        await witness.arm([pid], 100);
        await witness.observe([pid], 100);
        await witness.arm([pid], 100);
        await expect(witness.observe([pid], 100)).rejects.toThrow('Process exit witness is unavailable');
    });

    it('keeps a lost observer closed to later claims and releases the original transport', async () => {
        const { witness, exchange, open, close } = fixture();
        exchange.mockResolvedValueOnce({ seq: 1 }).mockRejectedValueOnce(new Error('closed pipe'));
        await witness.arm([pid], 100);
        await expect(witness.observe([pid], 100)).rejects.toThrow('Process exit witness is unavailable');
        await expect(witness.arm([pid], 100)).rejects.toThrow('Process exit witness is unavailable');
        await expect(witness.close()).rejects.toThrow('Process exit witness is unavailable');
        expect(open).toHaveBeenCalledOnce();
        expect(close).toHaveBeenCalledExactlyOnceWith(undefined);
    });

    it.each([
        { pids: [pid, pid] }, { pids: [0] }, { pids: [-1] }, { pids: [1.1] }, { pids: [0x80000000] },
        { pids: Array.from({ length: PROCESS_WITNESS_MAX_HOLDERS + 1 }, (_, offset) => offset + 1) },
    ])('rejects an invalid selector without starting the helper %#', async ({ pids }) => {
        const { witness, open } = fixture();
        await expect(witness.arm(pids, 100)).rejects.toThrow('Process exit witness is unavailable');
        expect(open).not.toHaveBeenCalled();
    });

    it('rejects an out-of-order operation or timeout before spawn', async () => {
        const outOfOrder = fixture(), overDeadline = fixture();
        await expect(outOfOrder.witness.observe([], 100)).rejects.toThrow('Process exit witness is unavailable');
        await expect(overDeadline.witness.arm([], 10_001)).rejects.toThrow('Process exit witness is unavailable');
        expect(outOfOrder.open).not.toHaveBeenCalled();
        expect(overDeadline.open).not.toHaveBeenCalled();
    });
});
