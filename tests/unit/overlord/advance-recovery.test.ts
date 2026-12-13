import { expect, test, vi } from 'vitest';
import { advanceRecovery, type RecoveryActions } from '../../../server/overlord/advance-recovery';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { stopped } from './recovery-fixture';

test('three source cases share one read, one learning event and no second attempt on replay', async () => {
    const { sample, store, commit } = stopped();
    const records = [1, 2, 3].map(v => ({ ...sample, route: 'source' as const, id: String(v), key: String(v).repeat(64) }));
    const learning = store.state.knowledge!;
    learning.enabled = true;
    const source = vi.fn<RecoveryActions['source']>(async (s, ids, current, commit) => {
        const receipt = { state: 'verified' as const, reason: 'new read', proof: 'e'.repeat(64) };
        s.transaction(() => commit(receipt));
        return receipt;
    });
    const run = () => advanceRecovery(store, commit, () => records, { source, reader: vi.fn(), native: vi.fn() });
    const first = await run();
    expect(first).toHaveLength(3);
    // The stub left these rows blocked. Do not project a stale success or repeat the provider read.
    expect((await run()).map(row => row.state)).toEqual(['held','held','held']);
    expect(source).toHaveBeenCalledTimes(1);
    expect(caseHistory(store)).toHaveLength(3);
    expect(learning.pending).toHaveLength(1);
    expect(store.activeClaims()).toHaveLength(0);
});

test('ineligible source cases get their first attempt only when ready', async () => {
    const { sample, store, commit } = stopped();
    const ready = new Set(['1', '3']);
    const records = [1, 2, 3].map(v => ({ ...sample, route: 'source' as const, id: String(v), key: String(v).repeat(64) }));
    const reader = vi.fn<RecoveryActions['reader']>(() => ({ state: 'held', reason: 'read checked' }));
    const native = vi.fn<RecoveryActions['native']>(async () => {
        await Promise.resolve();
        ready.delete('3');
        return { state: 'held', reason: 'native checked' };
    });
    const source = vi.fn<RecoveryActions['source']>(async () => ({ state: 'held', reason: 'comparison checked' }));
    const nativeCase = { ...sample, route: 'native' as const };
    const run = () => advanceRecovery(store, commit, () => [nativeCase, ...records],
        { source, reader, native, eligible: (_store, id) => ready.has(id) });

    await run();
    expect(source.mock.calls.map(([, ids]) => ids)).toEqual([['1']]);
    expect(caseHistory(store).filter(row => row.route === 'source')).toMatchObject([{ id: '1', attempt: 1 }]);

    ready.add('2');
    ready.add('3');
    await run();
    await run();
    expect(source.mock.calls.map(([, ids]) => ids)).toEqual([['1'], ['2', '3']]);
    expect(caseHistory(store).filter(row => row.route === 'source').map(row => [row.id, row.attempt]).sort())
        .toEqual([['1', 1], ['2', 1], ['3', 1]]);
});

test('an ownership loss or a simultaneous wake cannot dispatch a second check', async () => {
    const { sample, store, commit } = stopped();
    let open = true;
    const read = () => open ? [{ ...sample, route: 'native' as const }] : [];
    const native = vi.fn(async (_store, _id, current) => {
        await advanceRecovery(store, commit, read, { native, source: vi.fn(), reader: vi.fn() });
        open = false;
        expect(current()).toBe(false);
        return { state: 'waiting' as const, reason: 'owner changed' };
    });
    await advanceRecovery(store, commit, read, { native, source: vi.fn(), reader: vi.fn() });
    expect(native).toHaveBeenCalledTimes(1);
    expect(caseHistory(store)).toMatchObject([{ state: 'waiting' }]);
});

test('a crash while saving the receipt rolls back the domain changes and cannot teach Harper', async () => {
    const { sample, store, commit } = stopped();
    store.state.knowledge!.enabled = true;
    await advanceRecovery(store, commit, () => [sample], {
        reader(s, id, done) {
            return s.transaction(() => {
                s.state.messages[0].status = 'answered';
                done({ state: 'verified', reason: 'read', proof: 'a'.repeat(64) });
                throw Error('interruption');
            });
        }, source: vi.fn(), native: vi.fn(),
    });
    expect(store.state.messages[0].status).toBe('failed');
    expect(store.state.knowledge?.pending).toEqual([]);
    expect(caseHistory(store)).toMatchObject([{ state: 'waiting', attempt: 1 }]);
    expect(store.activeClaims()).toHaveLength(0);
});

test('a disconnected submitter cannot start a new read or discard an already admitted result', async () => {
    const { store, sample, commit } = stopped();
    const item = { ...sample, route: 'source' as const };
    let connected = false;
    const source = vi.fn<RecoveryActions['source']>(async (s, _ids, current, record) => {
        connected = false;
        expect(current()).toBe(true);
        const result = { state: 'verified' as const, proof: 'f'.repeat(64), reason: 'accepted' };
        s.transaction(() => record(result));
        return result;
    });
    const check = () => advanceRecovery(store, commit, () => [item], { reader: vi.fn(), native: vi.fn(), source }, () => connected);
    expect(await check()).toEqual([]);
    expect(caseHistory(store)).toEqual([]);
    connected = true;
    expect(await check()).toMatchObject([{ state: 'verified' }]);
    expect(source).toHaveBeenCalledOnce();
});
