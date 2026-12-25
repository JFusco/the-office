import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Effects, EffectUncertainError } from '../../../../../server/store/effects';
import { Store } from '../../../../../server/store/store';
import { cleanupFakes, fakeGitHub, HEAD } from '../../support/fake-github';
import { checkOutcome } from './outcome';

beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-01T15:00:00Z')); });
afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

function publication() {
    const f = fakeGitHub(5, { onDisk: true });
    const remote: string[] = [];
    const op = {
        id: 'publish-1', work: { projectId: f.store.project.id, kind: 'delivery' as const, id: 'job' },
        attemptId: 'attempt-1', operation: 'publish', target: 'branch', authorization: 'approved',
        payload: { head: HEAD }, expectedState: { draft: true },
        preflight: vi.fn(async () => {}),
        dispatch: vi.fn(async (payload: { head: string }): Promise<{ number: number }> => {
            remote.push(payload.head);
            throw new Error('reply lost');
        }),
        verify: vi.fn(async () => true),
    };
    function observe(store: Store) {
        const saved = store.getEffect<{ head: string }>(op.id)!;
        expect(saved.work).toEqual(op.work);
        expect(store.db.prepare('SELECT id FROM effects').all().map(row => row.id)).toEqual([op.id]);
        return { head: saved.payload.head, attempt: saved.attemptId, disposition: saved.status,
            receipt: saved.receipt, calls: op.dispatch.mock.calls.length, writes: [...remote] };
    }
    return { f, remote, op, observe };
}

test('16 reopening a crash snapshot rechecks an unsent intent and fences an attempted one', async () => {
    const { f, op, observe } = publication();
    // Independent SQLite images at the two commit boundaries. The fake transport stops before a remote write.
    const snapshot = (name: string) => f.store.db.prepare('VACUUM INTO ?').run(resolve(f.root, name));
    op.preflight.mockImplementationOnce(async () => { snapshot('prepared'); });
    op.dispatch.mockImplementationOnce(async () => { snapshot('dispatching'); throw new Error('interrupted'); });
    await expect(new Effects(f.store).execute(op)).rejects.toThrow(EffectUncertainError);
    const reopen = (name: string) => new Store(resolve(f.root, name), f.store.project, f.store.dataRoot);
    const unsent = reopen('prepared');
    try {
        expect(unsent.getEffect(op.id)?.status).toBe('prepared');
        op.preflight.mockRejectedValueOnce(new Error('withdrawn'));
        await expect(new Effects(unsent).execute(op)).rejects.toThrow('withdrawn');
        expect(unsent.getEffect(op.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    } finally { unsent.close(); }
    const attempted = reopen('dispatching');
    try {
        const recovery = new Effects(attempted);
        expect(attempted.getEffect(op.id)?.status).toBe('dispatching');
        await expect(recovery.execute(op)).rejects.toThrow(EffectUncertainError);
        const read = vi.fn(async () => ({ verified: false, receipt: null }));
        expect(await recovery.reconcile(op.id, read)).toBe(false);
        expect(read).toHaveBeenCalledOnce();
        await expect(recovery.execute(op)).rejects.toThrow(EffectUncertainError);
        checkOutcome(observe(attempted), { head: HEAD, attempt: 'attempt-1', disposition: 'dispatching',
            receipt: null, calls: 1, writes: [] }, 'calls', 2);
    } finally { attempted.close(); }
});

test('17 a lost reply is verified by read-back without repeating the write', async () => {
    const { f, remote, op, observe } = publication();
    await expect(new Effects(f.store).execute(op)).rejects.toThrow(EffectUncertainError);
    const { store } = f.reopen(), recovery = new Effects(store);
    expect(store.getEffect(op.id)?.status).toBe('uncertain');
    await expect(recovery.execute(op)).rejects.toThrow(EffectUncertainError);
    const receipt = { number: 7 };
    const read = vi.fn(async () => ({ verified: remote.length === 1 && remote[0] === HEAD, receipt }));
    expect(await recovery.reconcile(op.id, read)).toBe(true);
    expect(read).toHaveBeenCalledOnce();
    expect(await recovery.execute(op)).toEqual(receipt);
    checkOutcome(observe(store), { head: HEAD, attempt: 'attempt-1', disposition: 'verified',
        receipt, calls: 1, writes: [HEAD] }, 'writes', [HEAD, HEAD]);
});

test('18 an inconclusive read-back retains uncertainty and refuses a generic retry', async () => {
    const { f, op, observe } = publication();
    await expect(new Effects(f.store).execute(op)).rejects.toThrow(EffectUncertainError);
    const { store } = f.reopen(), recovery = new Effects(store);
    const read = vi.fn(async () => ({ verified: false, receipt: null }));
    expect(await recovery.reconcile(op.id, read)).toBe(false);
    expect(read).toHaveBeenCalledOnce();
    await expect(recovery.execute(op)).rejects.toThrow(EffectUncertainError);
    checkOutcome(observe(store), { head: HEAD, attempt: 'attempt-1', disposition: 'uncertain',
        receipt: null, calls: 1, writes: [HEAD] }, 'disposition', 'verified');
});
