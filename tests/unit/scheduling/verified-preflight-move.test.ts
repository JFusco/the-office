import { afterEach, expect, test, vi } from 'vitest';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { reconcileBoardPreflight } from '../../../server/delivery/recovery/board-preflight';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { Store } from '../../../server/store/store';
import { withAssignment } from '../../../server/workers/assignment-context';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { BASE, HEAD, cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { laterBoardPreflight } from '../delivery/support/later-board-preflight';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

function expectQueued(store: Store) {
    const job = store.state.coordination!.jobs![0];
    const operation = 'Board move verified. The delivery stage still needs verification.';
    expect(job.status).toBe('queued');
    expect(deliveryEvidence(store)(job)).toMatchObject({ operation, claimed: false, accepted: false });
    const teamQueue = deliveryTeamQueue(store, []);
    expect(teamQueue[0].progress).toMatchObject({ state: 'queued', operation });
    expect(writerOutbox(store, store.state, teamQueue).find(item => item.id === 'ticket-job:' + job.id))
        .toMatchObject({ status: 'watching', delivery: { operation, state: 'queued' } });
    expect(pmQueueItems({ ...store.state, teamQueue }).find(row => row.key === job.key))
        .toMatchObject({ group: 'queued', detail: expect.stringContaining(operation) });
}

test.each([false, true])('first base update shows only the verified board operation after restart, both cards=%s', async both => {
    const f = fakeGitHub(5, { onDisk: true }), { store } = f;
    const job = f.candidate({ stage: 'update-base', status: 'blocked', pr: 156, existingPR: true,
        prUrl: 'https://github.com/' + store.project.repository + '/pull/156',
        stop: { kind: 'uncertain-effect', at: '2026-11-10T02:05:30Z' },
        detail: 'Error: Board transition needs read-back: HTTP 499' });
    store.state.coordination!.enabled = true;
    job.boardUpdates = [{ stage: 'update-base', head: HEAD, project: 'project', item: 'pr-card', field: 'status',
        option: 'progress', target: 'In progress', at: '2026-11-10T02:05:29Z', status: 'uncertain', detail: 'HTTP 499' }];
    if (both) job.boardUpdates.push({ ...job.boardUpdates[0], item: 'issue-card' });
    f.state.cards[0].status = 'progress';
    f.state.cards.push({ id: 'pr-card', kind: 'PullRequest', number: 156, status: 'progress' });
    f.state.prs.push({ number: 156, html_url: job.prUrl, state: 'open', body: 'Closes #5',
        head: { sha: HEAD, ref: job.branch, repo: { full_name: store.project.repository } },
        base: { ref: 'main', sha: BASE, repo: { full_name: store.project.repository } }, merged_at: null });
    const request = enqueueRequest(store, 'reconcile-base-update', job.key, HEAD);
    expect(request.deliveryVisit).toBeDefined();
    request.status = 'working';
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'fixture', request.action)!;
    const owner = async () => ({ complete: true, fresh: true, project: store.project.id, key: job.key, ownership: { status: 'clear' } });
    await withAssignment(claim, 'delivery', () => reconcileBoardPreflight(f.delivery, request, owner));
    store.finishClaim(claim.id, 'completed');
    expect(job.baseBoardPreflight).toBeUndefined();
    expectQueued(store);
    const reopened = f.reopen().store;
    expectQueued(reopened);
    const original = reopened.state.coordination!.jobs![0], move = original.boardUpdates![0];
    const saved = reopened.state.coordination!.requests!.find(r => r.id === request.id)!;
    const check = () => deliveryEvidence(reopened)(original).operation;
    saved.boardPreflightId = 'unrelated';
    expect(check()).toBe('');
    saved.boardPreflightId = request.boardPreflightId;
    saved.deliveryVisit!.visit = 'other stop';
    expect(check()).toBe('');
    saved.deliveryVisit!.visit = request.deliveryVisit!.visit;
    move.head = BASE;
    expect(check()).toBe('');
    move.head = HEAD;
    move.at = '2026-11-10T02:05:28Z';
    expect(check()).toBe('');
    move.at = original.stop!.at;
    expect(check()).toBe('');
    expect(f.state.mutations).toEqual([]);
});

test.each([false, true])('the sibling move needs its own completed request and receipt, same timestamps=%s', async sameTime => {
    const x = await laterBoardPreflight();
    await x.observe();
    await x.execute();
    if (!sameTime) vi.setSystemTime(new Date('2026-12-01T16:36:07Z'));
    let interrupted = false;
    x.afterRead((query, item) => {
        if (!interrupted && x.f.state.mutations.length === 2 && item === 'pr-card' && query.includes('updatedAt') && !query.startsWith('mutation')) {
            interrupted = true;
            if (!sameTime) vi.setSystemTime(new Date('2026-12-01T16:36:09Z'));
            throw new Error('Lost sibling verification read');
        }
    });
    await x.runStage();
    expect(interrupted).toBe(true);
    x.reopen();
    await x.observe();
    await x.execute();
    expect(x.request().status).toBe('completed');
    expectQueued(x.store);
    x.reopen();
    expectQueued(x.store);
    const move = x.job().boardUpdates!.at(-1)!;
    const effect = x.store.getEffect(move.uncertainEffect!)!;
    x.store.putEffect({ ...effect, status: 'uncertain', verifiedAt: '' });
    expect(deliveryEvidence(x.store)(x.job()).operation).toBe('');
    x.store.putEffect(effect);
    expectQueued(x.store);
    x.request().boardPreflightId = 'superseded';
    expect(deliveryEvidence(x.store)(x.job()).operation).toBe('');
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(2);
});
