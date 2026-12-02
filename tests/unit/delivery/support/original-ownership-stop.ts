import { expect, vi } from 'vitest';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { laterBoardPreflight } from './later-board-preflight';
import type { EffectIntent } from '../../../../src/shared';

const at = (time: string) => vi.setSystemTime(new Date('2026-12-02T' + time + 'Z'));

/** Reproduce the ownership refusal after the original read-back and verified sibling move. */
export async function originalOwnershipStop() {
    const x = await laterBoardPreflight();
    const published = x.job().steps.at(-1)!.result;
    x.job().steps.push({ stage: 'validate', result: { ...structuredClone(published),
        qaRunDir: 'prior-qa-run', summary: 'Prior independent QA passed', paidRuns: 1 } });
    const earlier = x.prior[0];
    x.job().writerRestarts = [{ workId: 'retired-writer', stage: 'update-base', accepted: published.commit,
        abandoned: published.commit, ref: 'refs/office/retired', at: earlier.endedAt }];
    x.job().repairRelease = { id: 'spent-grant', incident: 'prior-incident', subject: 'original-delivery',
        fix: 'prior-fix', commit: published.commit, workId: 'retired-writer', stage: 'update-base', accepted: published.commit,
        grantedAt: earlier.startedAt, consumedAt: earlier.endedAt };
    at('11:00:00');
    await x.observe();
    await x.execute();
    const priorRequest = x.request().id;
    at('11:19:54');
    let interruptReturn = false;
    let captureReturn: (() => void) | undefined;
    x.onMutation((item, option, before) => {
        if (item === x.pr.id) {
            if (before) x.pr.editedAt = '2026-12-02T11:19:55Z';
            else at('11:19:57');
            return;
        }
        if (before) return;
        const blocking = option === 'block';
        const now = new Date().getTime();
        const revised = new Date(now + 1000).toISOString(), eventAt = new Date(now + 2000).toISOString();
        x.issue.editedAt = revised;
        const block = x.f.state.lanes.find(lane => lane.id === 'block')!.name;
        x.changes.push({ ...x.changes[0], id: blocking ? 'office-block' : 'office-return',
            previousStatus: blocking ? 'In progress' : block, status: blocking ? block : 'In progress', createdAt: eventAt });
        vi.setSystemTime(new Date(now + 7000));
        if (!blocking) captureReturn?.();
        if (!blocking && interruptReturn) {
            interruptReturn = false;
            throw new Error('Synthetic lost response after the original issue returned');
        }
    });
    x.afterRead(query => {
        if (query.includes('timelineItems') && x.pr.status === 'progress') {
            x.owner('uncertain');
            at('17:00:11.544');
        }
    });
    await x.runStage();
    x.afterRead(() => {});
    expect(x.job()).toMatchObject({ stage: 'update-base', status: 'blocked',
        detail: 'Error: Complete fresh clear original-issue ownership is required',
        stop: { kind: 'unclassified', at: '2026-12-02T17:00:11.544Z' } });
    expect(x.work).not.toHaveBeenCalled();
    x.owner('clear');
    const cardRequest = () => x.store.state.coordination!.requests!.find(request =>
        request.action === 'reconcile-stopped-card' && request.head === x.job().stoppedCard?.id)!;
    at('17:00:42');
    scheduleStoppedCards(x.store);
    await x.execute(cardRequest());
    expect(x.job().stoppedCard?.phase).toBe('commented');
    expect(x.issue.status).toBe('block');
    const job = x.job(), updates = job.boardUpdates!;
    // Unrelated settled history accounts for the other moves and Effects on the incident job.
    while (updates.length < 14) updates.unshift({ ...updates[0], stage: 'prepare-pr', detail: 'Verified historical review lane' });
    const work = { kind: 'delivery', projectId: x.store.project.id, id: job.id } as const;
    const ledgerSize = () => Number(x.store.db.prepare('SELECT count(*) AS n FROM effects').get()!.n);
    while (ledgerSize() < 22) {
        const id = 'historical-comment-' + ledgerSize();
        const date = '2026-11-30T13:00:00Z';
        const effect: EffectIntent = { id, work, attemptId: job.id, operation: 'github-issue-comment', target: job.key,
            authorization: 'office-harness', payload: {}, expectedState: { key: id }, status: 'verified', createdAt: date,
            dispatchedAt: date, verifiedAt: date, receipt: { id }, error: '', elapsedMs: 0 };
        x.store.putEffect(effect);
    }
    x.store.save();
    expect(updates.filter(update => update.status === 'verified')).toHaveLength(14);
    expect(ledgerSize()).toBe(22);
    at('17:08:40');
    async function resume() {
        await x.observe();
        const request = x.request();
        expect(request.action).toBe('reconcile-base-update');
        expect(request.id).not.toBe(priorRequest);
        await x.execute(request);
        return request;
    }
    async function returnCard() {
        scheduleStoppedCards(x.store);
        await x.execute(cardRequest());
    }
    async function expectOneReturnAndWriter() {
        const job = x.job(), id = 'harness:' + job.id + ':stopped-card:' + job.stoppedCard!.id + ':return';
        const writes = x.f.state.mutations.length;
        await returnCard();
        expect(x.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { item: x.issue.id, option: 'progress' } });
        expect(job.stoppedCard!.phase).toBe('released');
        await x.runStage();
        expect(x.f.state.mutations).toHaveLength(writes + 1);
        expect(x.work).toHaveBeenCalledTimes(1);
    }
    return { x, priorRequest, cardRequest, resume, returnCard, expectOneReturnAndWriter, onReturnDispatch: (capture: () => void) => { captureReturn = capture; }, loseReturn: () => { interruptReturn = true; } };
}
