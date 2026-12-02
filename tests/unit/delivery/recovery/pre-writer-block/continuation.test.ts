import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { savedState } from '../../../store/saved-state-fixture';
import { BASE, cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test('one admitted original job survives restart, returns its issue once and checks the pinned target', async () => {
    const { x, priorRequest, returnCard } = await originalOwnershipStop();
    const original = structuredClone(x.job());
    const outboxId = 'ticket-job:' + original.id;
    expect(currentOutbox(x.store).find(item => item.id === outboxId)).toMatchObject({ status: 'open', role: 'pm' });
    await Promise.all([x.observe(), x.observe()]);
    const request = x.request();
    expect(request).toMatchObject({ action: 'reconcile-base-update', head: original.head, status: 'queued' });
    expect(request.id).not.toBe(priorRequest);
    expect(request.boardPreflightId).toBeTruthy();
    x.reopen();
    await x.observe();
    expect(x.request().id).toBe(request.id);
    const boundRequests = () => x.store.state.coordination!.requests!.filter(r => r.boardPreflightId === request.boardPreflightId);
    expect(boundRequests()).toHaveLength(1);
    await x.execute();
    const db = new DatabaseSync(resolve(x.f.root, 'office.sqlite'), { readOnly: true });
    try {
        const state = savedState({ db }), jobs = state.coordination!.jobs!.filter(j => j.id === original.id);
        expect(jobs).toHaveLength(1);
        expect(jobs[0]).toMatchObject({ key: original.key, stage: 'update-base', pr: original.pr, status: 'queued',
            repairCycle: original.repairCycle, baseBoardPreflight: { requestId: priorRequest, target: BASE }, steps: original.steps });
        expect(state.coordination!.requests!.find(r => r.id === request.id)).toMatchObject({ status: 'completed' });
    } finally { db.close(); }
    x.reopen();
    await returnCard();
    expect(x.job().stoppedCard?.phase).toBe('released');
    expect(x.issue.status).toBe('progress');
    x.reopen();
    const commit = '6'.repeat(40), path = resolve(x.f.artifactRoot(x.job()), 'checks.log');
    writeFileSync(path, 'Fixture checks passed.');
    x.work.mockImplementation(async () => {
        x.f.state.local.head = commit;
        return { ...original.steps.at(-1)!.result, commit, outcome: 'passed', evidence: [{
            kind: 'checks', id: 'updated-head-checks', commit, path, environment: 'fixture', summary: 'Checks passed',
            url: '', observedAt: x.store.clock.now().toISOString(),
        }] };
    });
    await x.runStage();
    x.reopen();
    await x.observe();
    expect(x.work, x.job().baseBoardPreflight?.blockedContinuation?.refusal || x.job().detail).toHaveBeenCalledTimes(1);
    expect(x.work.mock.calls[0][1]).toContain('verify the fetched target is exactly ' + BASE);
    expect(x.job()).toMatchObject({ id: original.id, head: commit, baseBoardPreflight: { acceptedHead: commit } });
    expect(x.job().steps.slice(0, original.steps.length)).toEqual(original.steps);
    expect(x.job().boardUpdates!.slice(0, original.boardUpdates!.length)).toEqual(original.boardUpdates);
    expect(x.job().writerRestarts).toEqual(original.writerRestarts);
    expect(x.job().repairRelease).toEqual(original.repairRelease);
    expect(x.job().repairCycle?.attempts).toBe(original.repairCycle?.attempts);
    expect(boundRequests()).toHaveLength(1);
    expect(x.f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(4);
    expect(currentOutbox(x.store).find(item => item.id === outboxId)).toMatchObject({ status: 'resolved' });
});

test('an accepted head without a result on the pending job restores the original stop', async () => {
    const { x, resume, returnCard } = await originalOwnershipStop(), original = structuredClone(x.job());
    expect((await resume()).status).toBe('completed');
    await returnCard();
    expect(x.job().stoppedCard!.phase).toBe('released');
    x.job().baseBoardPreflight!.acceptedHead = '6'.repeat(40);
    x.owner('owned');
    await x.runStage();
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'blocked', head: original.head, stop: original.stop, detail: original.detail, steps: original.steps });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open' });
    expect(x.work).not.toHaveBeenCalled();
});

test('a lost writer result cannot fund a second admission from the same episode', async () => {
    const { x, resume, returnCard } = await originalOwnershipStop();
    expect((await resume()).status).toBe('completed');
    await returnCard();
    await x.runStage();
    const firstClaim = x.job().baseBoardPreflight?.blockedContinuation?.writerClaim;
    expect(firstClaim).toBeTruthy();
    expect(x.work).toHaveBeenCalledTimes(1);
    x.reopen();
    x.job().status = 'queued';
    await x.runStage();
    expect(x.job().baseBoardPreflight?.blockedContinuation?.writerClaim).toBe(firstClaim);
    expect(x.work).toHaveBeenCalledTimes(1);
    expect(x.job().status).toBe('blocked');
});
