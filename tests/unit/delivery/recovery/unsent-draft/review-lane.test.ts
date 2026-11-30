import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes } from '../../support/fake-github';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { stoppedDraft } from './fixture';
import { interruptReviewMove } from './review-lane-fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function restartDraft(beforeLocalSave = false) {
    const f = await stoppedDraft('progress', { onDisk: true });
    await f.admit();
    await f.reconcileCard();
    const r = await interruptReviewMove(f, new GitHubDelivery(f.store, f.engine, f.execute), beforeLocalSave);
    await f.admit(r.store);
    const delivery = new GitHubDelivery(r.store, r.engine, f.execute);
    return { f, ...r, step: () => claimedDelivery(r.store, r.job, () => delivery.step(r.job), false) };
}

test.each([false, true])('a reopened job settles its exact verified final issue move (pending local row: %s)', async pending => {
    const f = await restartDraft(pending);
    const row = f.job.boardUpdates!.find(update => update.item === f.item && update.stage === 'draft')!;
    expect(row.status).toBe(pending ? 'pending' : 'verified');
    await f.step();
    expect(f.job.stage, f.job.detail).not.toBe('draft');
    expect(f.job.unsentDraftRecovery?.completedAt).toBeTruthy();
    expect(row.status).toBe('verified');
    expect(f.pushes()).toBe(1);
    expect(f.writes()).toBe(1);
    const restored = f.f.reopen();
    expect(restored.delivery.jobs.find(job => job.id === f.job.id)?.unsentDraftRecovery?.completedAt).toBeTruthy();
});

test.each(['same-option edit', 'different lane', 'legacy receipt', 'uncertain', 'wrong field', 'unrelated pending row'] as const)('keeps the original job stopped after %s', async reason => {
    const f = await restartDraft(true);
    const move = f.store.getEffect(f.id)!;
    if (reason === 'same-option edit') f.f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
    if (reason === 'different lane') f.f.state.cards[0].status = 'ready';
    if (reason === 'legacy receipt') f.store.putEffect({ ...move, receipt: { item: f.item, option: 'review' } });
    if (reason === 'uncertain') f.store.putEffect({ ...move, status: 'uncertain' });
    if (reason === 'wrong field') f.store.putEffect({ ...move, payload: { ...(move.payload as object), field: 'another-field' } });
    const row = f.job.boardUpdates!.find(update => update.item === f.item && update.stage === 'draft')!;
    if (reason === 'unrelated pending row') f.job.boardUpdates!.push({ ...row, stage: 'review', status: 'pending' });
    await f.step();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'draft' });
    expect(f.job.unsentDraftRecovery?.completedAt).toBeFalsy();
    expect(row.status).toBe('pending');
    expect(f.pushes()).toBe(1);
    expect(f.writes()).toBe(1);
});

test('a no-op requires the exact admitted issue card even when its replacement is already in review', async () => {
    const f = await stoppedDraft();
    await f.admit();
    await f.reconcileCard();
    f.state.cards.push({ id: 'replacement-issue-card', kind: 'Issue', number: 5, status: 'review' });
    const delivery = new GitHubDelivery(f.store, f.engine, f.execute);
    await claimedDelivery(f.store, f.job, () => delivery.step(f.job), false);
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'draft' });
    expect(f.job.detail).toContain('approved issue card');
    expect(f.job.unsentDraftRecovery?.completedAt).toBeFalsy();
});

test.each(['missing correlation', 'same-option edit before read-back'] as const)('cannot verify a final dispatch after %s', async reason => {
    const f = await stoppedDraft('progress');
    await f.admit();
    await f.reconcileCard();
    const delivery = new GitHubDelivery(f.store, f.engine, async (program, args, options) => {
        const output = await f.execute(program, args, options);
        if (program !== 'gh' || args[1] !== 'graphql' || !options?.input?.includes('clientMutationId')) return output;
        if (reason === 'same-option edit before read-back') {
            f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
            return output;
        }
        const result = JSON.parse(output);
        delete result.data.updateProjectV2ItemFieldValue.clientMutationId;
        return JSON.stringify(result);
    });
    await claimedDelivery(f.store, f.job, () => delivery.step(f.job), false);
    const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:issue-card`;
    expect(f.store.getEffect(id)).toMatchObject({ status: 'uncertain', dispatchedAt: expect.any(String) });
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'draft' });
    expect(f.job.unsentDraftRecovery?.completedAt).toBeFalsy();
    expect(f.state.mutations.filter(change => change.method === 'GRAPHQL' && JSON.parse(change.args[0]).mutation === id)).toHaveLength(1);
});
