import { expect, test, vi } from 'vitest';
import { readRepairWindow } from '../../../server/overlord/read-repair-window';

const health = (busy: boolean) => ({
    busy, serviceInstanceId: 'service', release: { commit: 'original', operation: 'deploy' },
    fence: { status: 'open' }, repairResumes: { enabled: true, revision: 4 },
});
function fixture() {
    let now = 0;
    const clock = { now: () => now, sleep: vi.fn(async (ms: number) => { now += ms; }) };
    const current = vi.fn(() => true);
    const next = vi.fn(async () => health(false));
    const load = vi.fn(async () => ({ incidents: [{ id: 'id', revision: 8 }] }));
    const run = (busy: boolean, idle = true) => readRepairWindow(async () => health(busy), next, load, 'id', idle, current, clock);
    return { clock, next, current, load, run };
}

test('a busy reading on either side discards the whole sample and returns only a new pair', async () => {
    const f = fixture();
    f.next.mockResolvedValueOnce(health(false)).mockResolvedValueOnce(health(true));
    const result = await f.run(true);
    expect(f.clock.sleep).toHaveBeenCalledTimes(2);
    expect(f.load).toHaveBeenCalledTimes(2);
    expect(result?.raw).toBe(await f.load.mock.results[1].value);
    expect(result?.info.busy).toBe(false);
    expect(result?.latest.busy).toBe(false);
    expect(f.next).toHaveBeenCalledTimes(4);
});

test('ordinary inspections and unbound idle checks never wait', async () => {
    const f = fixture();
    expect(await f.run(true, false)).toBeTruthy();
    expect(await readRepairWindow(async () => health(true), f.next, f.load, 'id', true, undefined, f.clock)).toBeNull();
    expect(f.load).toHaveBeenCalledOnce();
    expect(f.clock.sleep).not.toHaveBeenCalled();
});

test('only busy can wait, until the deadline or loss of private authority', async () => {
    const f = fixture();
    f.next.mockResolvedValue(health(true));
    expect(await f.run(true)).toBeNull();
    expect(f.clock.now()).toBe(120000);
    expect(f.load).not.toHaveBeenCalled();
    const g = fixture();
    g.current.mockImplementation(() => g.clock.now() === 0);
    expect(await g.run(true)).toBeNull();
    expect(g.next).not.toHaveBeenCalled();
    const h = fixture();
    h.next.mockRejectedValue(Error('unreadable'));
    await expect(h.run(false)).rejects.toThrow('unreadable');
    expect(h.clock.sleep).not.toHaveBeenCalled();
});

test.each(['retry health', 'incidents', 'final health'])('the idle deadline ends a pending %s read', async pending => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    try {
        const delayed = <T>(value: T) => new Promise<T>(resolve => setTimeout(() => resolve(value), 6000));
        const load = vi.fn(async (_signal?: AbortSignal) => {
            const raw = { incidents: [{ id: 'id', revision: 8 }] };
            return pending === 'incidents' ? delayed(raw) : raw;
        });
        const next = vi.fn(async (_signal?: AbortSignal) => {
            if (performance.now() < 115000) return health(true);
            return pending === 'retry health' || pending === 'final health' && load.mock.calls.length > 0
                ? delayed(health(false)) : health(false);
        });
        const finished = vi.fn();
        const result = readRepairWindow(async () => health(true), next, load, 'id', true, () => true).then(finished);
        await vi.advanceTimersByTimeAsync(115000);
        const calls = [next.mock.calls.length, load.mock.calls.length];
        const signal = (pending === 'incidents' ? load : next).mock.calls.at(-1)?.[0];
        await vi.advanceTimersByTimeAsync(4999);
        expect(finished).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        expect(finished).toHaveBeenCalledExactlyOnceWith(null);
        expect(signal?.aborted).toBe(true);
        await vi.advanceTimersByTimeAsync(1000);
        await result;
        expect([next.mock.calls.length, load.mock.calls.length]).toEqual(calls);
    } finally { vi.useRealTimers(); }
});

test.each([
    { serviceInstanceId: 'changed' }, { release: { commit: 'changed', operation: 'deploy' } },
    { release: { commit: 'original', operation: 'another' } }, { fence: { status: 'held' } },
    { repairResumes: { enabled: true, revision: 5 } }, { repairResumes: { enabled: false, revision: 4 } },
])('changed authority does not get a second chance during the same read: %j', async delta => {
    const f = fixture();
    f.next.mockResolvedValueOnce({ ...health(true), ...delta });
    expect(await f.run(false)).toBeNull();
    expect(f.next).toHaveBeenCalledOnce();
    expect(f.clock.sleep).not.toHaveBeenCalled();
});

test('a second incident read cannot adopt another revision or a missing subject', async () => {
    for (const incidents of [[], [{ id: 'id', revision: 9 }]]) {
        const f = fixture();
        f.next.mockResolvedValueOnce(health(true));
        f.load.mockResolvedValueOnce({ incidents: [{ id: 'id', revision: 8 }] }).mockResolvedValueOnce({ incidents });
        expect(await f.run(false)).toBeNull();
        expect(f.load).toHaveBeenCalledTimes(2);
    }
});
