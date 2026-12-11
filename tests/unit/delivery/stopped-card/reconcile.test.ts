import { retireBacklogged } from '../../../../server/delivery/parking/retire-backlogged';
import { afterEach, expect, test } from 'vitest';
import { scheduleStoppedCards, waitingForCard } from '../../../../server/delivery/stopped-card/schedule';
import { observeHumanMoves } from '../../../../server/delivery/stopped-card/observe-human-move';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { requeuePRReview } from '../../../../server/scheduling/review-transitions';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { CREATED, cleanupFakes, fakeGitHub } from '../support/fake-github';
import type { Store } from '../../../../server/store/store';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { HarnessRequest } from '../../../../src/shared';

afterEach(cleanupFakes);

function stopped() {
    const f = fakeGitHub(5, { onDisk: true });
    const job = f.candidate({ status: 'blocked', stage: 'lead-pr', detail: 'Review metadata needs reconciliation.',
        stop: { kind: 'unclassified', at: f.store.clock.now().toISOString() } });
    f.state.cards[0].status = 'review';
    scheduleStoppedCards(f.store);
    return { ...f, job, request: f.store.state.coordination!.requests!.at(-1)! };
}

async function run(store: Store, delivery: GitHubDelivery, request: HarnessRequest) {
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, request));
        request.status = 'completed';
    } finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test('one comment and two moves across a PR recheck; a second stop gets its own episode', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.comments[0].body).toContain('Review metadata needs reconciliation');
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('completed');
    requeuePRReview(f.store, f.job);
    expect(waitingForCard(f.job)).toBe(true);
    await f.delivery.step(f.job);
    expect(f.job.status).toBe('queued');
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('review');
    expect(waitingForCard(f.job)).toBe(false);
    expect(f.state.comments).toHaveLength(1);
    f.job.status = 'blocked';
    f.job.stop!.at = new Date(Date.parse(f.job.stop!.at) + 1000).toISOString();
    scheduleStoppedCards(f.store);
    const second = f.store.state.coordination!.requests!.at(-1)!;
    expect(second.id).not.toBe(f.request.id);
    await run(f.store, f.delivery, second);
    expect(f.state.comments).toHaveLength(2);
});

test('restart reads a lost response, then finishes the comment and return even after a recheck', async () => {
    const f = stopped();
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    expect(f.state.cards[0].status).toBe('block');
    f.state.loseResponse = () => false;
    const live = f.reopen(), job = live.delivery.jobs[0], request = live.store.state.coordination!.requests![0];
    requeuePRReview(live.store, job);
    await run(live.store, live.delivery, request);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(2);
});

test('an observed human move out and back releases the claim on the card', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    f.state.cards[0].status = 'backlog';
    await observeHumanMoves(f.delivery);
    expect(f.job.status).toBe('blocked');
    f.state.cards[0].status = 'block';
    requeuePRReview(f.store, f.job);
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
});

test('a historical card already in Block is never claimed', async () => {
    const f = stopped();
    f.state.cards[0].status = 'block';
    await run(f.store, f.delivery, f.request);
    requeuePRReview(f.store, f.job);
    expect(waitingForCard(f.job)).toBe(false);
    expect(f.state.mutations).toEqual([]);
});

test('watching, interrupted, a model park and a scheduled provider retry have no projection', () => {
    const f = fakeGitHub();
    const job = f.candidate({ status: 'watching', stage: 'lead-pr' });
    scheduleStoppedCards(f.store);
    job.status = 'interrupted';
    scheduleStoppedCards(f.store);
    job.status = 'blocked';
    job.parked = { stage: 'lead-pr', reason: 'Decision', at: job.requestedAt, published: true };
    scheduleStoppedCards(f.store);
    delete job.parked;
    job.detail = 'gh: service unavailable (HTTP 503)';
    scheduleStoppedCards(f.store);
    expect(job.stoppedCard).toBeUndefined();
    expect(f.store.state.coordination!.requests).toHaveLength(0);
});

test('an old uncertain update keeps its field intact until it has been reconciled', async () => {
    const f = stopped();
    f.job.boardUpdates = [{ item: 'issue-card', project: 'project', field: 'status', option: 'review', target: 'In review',
        status: 'uncertain', at: f.job.requestedAt, stage: 'lead-pr', head: f.job.head, detail: 'Reply lost' }];
    // The card's Status was last set before that move, so reading it proves nothing about the move.
    f.state.cards[0].editedAt = new Date(Date.parse(f.job.requestedAt) - 1000).toISOString();
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow('earlier write');
    expect(f.job.boardUpdates[0]).toMatchObject({ status: 'uncertain', detail: 'Reply lost' });
    expect(f.state.mutations).toEqual([]);
    f.job.boardUpdates[0].status = 'verified';
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('block');
});

function legacyMove() {
    const f = fakeGitHub(5, { onDisk: true });
    const at = f.store.clock.now().toISOString();
    const job = f.candidate({ status: 'blocked', stage: 'implement', head: '', detail: 'Board transition needs read-back: gh: HTTP 499',
        stop: { kind: 'uncertain-effect', at } });
    job.boardUpdates = [{ stage: 'implement', head: '', project: 'project', item: 'issue-card', field: 'status', option: 'progress',
        target: 'In progress', at, status: 'uncertain', detail: 'gh: HTTP 499' }];
    f.state.cards[0].status = 'progress';
    f.state.cards[0].editedAt = new Date(Date.parse(at) + 1000).toISOString();
    scheduleStoppedCards(f.store);
    return { ...f, job, request: f.store.state.coordination!.requests!.at(-1)! };
}

test('a landed direct move with no Effect is read back at the Block claim, then a Backlog move retires the job', async () => {
    const f = legacyMove();
    await run(f.store, f.delivery, f.request);
    expect(f.job.boardUpdates![0]).toMatchObject({ status: 'verified', detail: 'Original board transition verified by read-back; no mutation repeated.' });
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
    expect(f.state.comments).toHaveLength(1);
    f.state.cards[0].status = 'backlog';
    const backlog = [{ ...f.store.state.tickets[0], pickupStatus: 'Backlog' }];
    expect(await retireBacklogged(f.store, f.delivery.execute, f.delivery.jobs, backlog)).toEqual([f.job.key]);
});

test('a job requeued while the claim reads its card keeps its direct move unread', async () => {
    const f = legacyMove(), execute = f.delivery.execute;
    f.delivery.execute = (async (program: string, args: string[], options?: { input?: string }) => {
        const out = await execute(program, args, options as never);
        if (args[1] === 'graphql' && JSON.parse(options?.input || '{}').query?.includes('updatedAt optionId')) f.job.status = 'queued';
        return out;
    }) as typeof execute;
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    expect(f.job.boardUpdates![0]).toMatchObject({ status: 'uncertain', detail: 'gh: HTTP 499' });
    expect(f.state.mutations).toEqual([]);
});

test('the lane return never reads back an earlier direct move', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    // Saved before the verified Block edit, so a read-back on the way out would credit it.
    f.job.boardUpdates = [{ item: 'issue-card', project: 'project', field: 'status', option: 'block', target: 'Block',
        status: 'uncertain', at: CREATED, stage: 'lead-pr', head: f.job.head, detail: 'Reply lost' }];
    requeuePRReview(f.store, f.job);
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow('earlier write');
    expect(f.job.boardUpdates[0]).toMatchObject({ status: 'uncertain', detail: 'Reply lost' });
    expect(f.state.cards[0].status).toBe('block');
});

test('a reassigned historical ticket has no new board or comment write', async () => {
    const f = stopped();
    f.state.issue.assignees = [];
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow('no longer belongs');
    expect(f.state.mutations).toEqual([]);
});

test('an uncertain comment is read back before restoration and never posted twice', async () => {
    const f = stopped();
    f.state.loseResponse = (_program, args) => args.includes('POST');
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    expect(f.state.comments).toHaveLength(1);
    requeuePRReview(f.store, f.job);
    await run(f.store, f.delivery, f.request);
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.cards[0].status).toBe('review');
});

test('a changed board definition cannot prevent read-back of the original move', async () => {
    const f = stopped();
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    f.state.lanes = f.state.lanes.filter(option => option.id !== 'review');
    f.state.loseResponse = () => false;
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard?.phase).toBe('commented');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
});

test('a job that reblocks during return preflight keeps its card in Block', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    requeuePRReview(f.store, f.job);
    f.state.fail = (_program, args) => {
        if (args[1]?.endsWith('/issues/5')) f.job.status = 'blocked';
        return false;
    };
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    expect(f.state.cards[0].status).toBe('block');
    expect(f.job.stoppedCard?.phase).toBe('commented');
});

test('an unobserved human move into Backlog before the recheck is left alone', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    f.state.cards[0].status = 'backlog';
    requeuePRReview(f.store, f.job);
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('backlog');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
});

test('a historical job needs positive admission even on a board the Office knows', () => {
    const f = fakeGitHub();
    const job = f.candidate({ status: 'blocked', stage: 'lead-pr' });
    delete job.admission;
    scheduleStoppedCards(f.store);
    expect(job.stoppedCard).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
});

test('a bare-item board intent from another producer protects its pending read-back', async () => {
    const f = stopped();
    const at = f.store.clock.now().toISOString();
    f.store.putEffect({ id: 'legacy-board', work: { kind: 'delivery', id: 'other', projectId: f.store.project.id }, attemptId: 'other',
        operation: 'github-project-status', authorization: 'office-harness', target: 'issue-card', payload: {}, expectedState: {},
        status: 'uncertain', createdAt: at, dispatchedAt: at, verifiedAt: '', receipt: null, error: 'Response lost', elapsedMs: null });
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow('earlier write');
    expect(f.state.mutations).toEqual([]);
});

test('a lost return response is still read back when a different stop supersedes the resume', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    requeuePRReview(f.store, f.job);
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    expect(f.state.cards[0].status).toBe('review');
    f.request.status = 'blocked';
    f.job.status = 'blocked';
    f.job.stop!.at = new Date(Date.parse(f.job.stop!.at) + 1000).toISOString();
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('queued');
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard?.phase).toBe('released');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(2);
});

test('a newer Status revision back in Block between polls belongs to the human move', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    f.state.cards[0].editedAt = '2026-11-29T20:45:00Z';
    requeuePRReview(f.store, f.job);
    await run(f.store, f.delivery, f.request);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
});

test('moving a stopped candidate to Backlog retires the episode across subsequent scheduler ticks', async () => {
    const f = stopped();
    await run(f.store, f.delivery, f.request);
    f.state.cards[0].status = 'backlog';
    const backlog = [{ ...f.store.state.tickets[0], pickupStatus: 'Backlog' }];
    expect(await retireBacklogged(f.store, f.delivery.execute, f.delivery.jobs, backlog)).toEqual([f.job.key]);
    expect(f.job.stoppedCard).toMatchObject({ humanMoved: true, phase: 'released' });
    const count = f.state.mutations.length;
    scheduleStoppedCards(f.store);
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('completed');
    expect(f.store.state.coordination!.requests).toHaveLength(1);
    expect(f.state.mutations).toHaveLength(count);
    expect(f.candidate().id).not.toBe(f.job.id);
});
