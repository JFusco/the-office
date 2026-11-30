import { expect, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import type { stoppedDraft } from './fixture';

type Fixture = Pick<Awaited<ReturnType<typeof stoppedDraft>>, 'job' | 'store' | 'root' | 'reopen' | 'state' | 'provider'>;

/** The verified Effect is durable in both windows, while the job has not recorded draft completion. */
export async function interruptReviewMove(f: Fixture, delivery: GitHubDelivery, beforeLocalSave = false) {
    const item = f.job.stoppedCard!.route!.item;
    const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${item}`;
    const save = f.store.save.bind(f.store);
    const emit = f.store.emit.bind(f.store);
    const transaction = f.store.transaction.bind(f.store);
    let finalLaneEmitted = false, crashed = false;
    const emitted = vi.spyOn(f.store, 'emit').mockImplementation((...args) => {
        if (args[0] === 'board-lane') finalLaneEmitted = true;
        return emit(...args);
    });
    const localCredit = vi.spyOn(f.store, 'transaction').mockImplementation(operation => {
        if (!crashed && beforeLocalSave && !f.store.db.isTransaction && f.store.getEffect(id)?.status === 'verified' &&
            f.job.boardUpdates?.some(update => update.item === item && update.option === 'review' && update.status === 'pending')) {
            crashed = true;
            throw new Error('fixture interruption after final move');
        }
        return transaction(operation);
    });
    const interrupted = vi.spyOn(f.store, 'save').mockImplementation(() => {
        if (crashed) return;
        const savedMove = f.job.boardUpdates?.some(update => update.item === item && update.option === 'review' &&
            update.head === f.job.head && update.stage === 'draft' && update.status === 'verified');
        if (!f.store.db.isTransaction && finalLaneEmitted && savedMove && f.store.getEffect(id)?.status === 'verified' &&
            !f.job.unsentDraftRecovery!.completedAt) {
            save();
            crashed = true;
            throw new Error('fixture interruption after final move');
        }
        save();
    });
    f.job.status = 'working';
    try {
        await expect(claimedDelivery(f.store, f.job, () => harnessDraft(delivery, f.job, f.root), false))
            .rejects.toThrow('fixture interruption after final move');
    } finally { interrupted.mockRestore(); emitted.mockRestore(); localCredit.mockRestore(); }
    const restored = f.reopen();
    restored.store.recover();
    const job = restored.delivery.jobs.find(candidate => candidate.id === f.job.id)!;
    const writes = () => f.state.mutations.filter(change => change.method === 'GRAPHQL' &&
        JSON.parse(change.args[0]).item === item && JSON.parse(change.args[0]).option === 'review').length;
    const pushes = () => f.provider.filter(command => command.startsWith('git push ')).length;
    expect(job).toMatchObject({ id: f.job.id, head: f.job.head, status: 'interrupted', stage: 'draft' });
    expect(job.unsentDraftRecovery?.completedAt).toBeFalsy();
    expect(restored.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { mutation: id, item, field: 'status', option: 'review', revision: expect.any(String) } });
    expect(restored.store.getEffect(job.unsentDraftRecovery!.push!.id)?.status).toBe('verified');
    expect(f.state.cards[0].status).toBe('review');
    expect(writes()).toBe(1);
    expect(pushes()).toBe(1);
    return { ...restored, id, item, job, writes, pushes };
}
