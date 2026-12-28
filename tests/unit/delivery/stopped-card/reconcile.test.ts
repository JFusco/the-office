import { retireBacklogged } from '../../../../server/delivery/parking/retire-backlogged';
import { afterEach, expect, test } from 'vitest';
import { scheduleStoppedCards, waitingForCard } from '../../../../server/delivery/stopped-card/schedule';
import { observeHumanMoves } from '../../../../server/delivery/stopped-card/observe-human-move';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { requeuePRReview } from '../../../../server/scheduling/review-transitions';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { CREATED, cleanupFakes, fakeGitHub } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';
import { markAwaitingRepair, unmark } from '../../incidents/repair/mark-fixture';
import { stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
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

/** A request admitted before the planning refusal was recognized. */
async function queuedPlanningCard() {
    const f = planningFixture();
    f.proposal.findings[0].advisory = false;
    await f.step();
    const { job, delivery } = f, { store } = delivery;
    expect(job.stop?.planningReroute?.blocking).toBe(1);
    const refusal = { stop: job.stop, detail: job.detail };
    job.stop = { kind: 'unclassified', at: job.stop!.at };
    job.detail = 'Stopped during implementation.';
    scheduleStoppedCards(store);
    const request = store.state.coordination!.requests!.at(-1)!;
    expect(request.head).toBe(job.stoppedCard!.id);
    return { ...f, store, request, recognize: () => Object.assign(job, refusal) };
}

test.each(['owned', 'uncertain'])('the claimed handler drops an unsent request for a planning refusal with %s ownership', async status => {
    const f = await queuedPlanningCard();
    f.recognize();
    f.ownership.ownership.status = status;
    const writes = structuredClone(f.state.mutations);
    await run(f.store, f.delivery, f.request);
    scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.request.status).toBe('completed');
    expect(f.state.mutations).toEqual(writes);
});

test.each(['block', 'comment'])('a protected planning stop verifies a lost %s response without sending anything else', async operation => {
    const f = await queuedPlanningCard();
    f.state.loseResponse = (_program, args) => operation === 'block' ? args[1] === 'graphql' : args.includes('POST');
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow();
    const id = `harness:${f.job.id}:stopped-card:${f.job.stoppedCard!.id}:${operation}`;
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    f.recognize();
    f.ownership.ownership.status = 'owned';
    f.state.loseResponse = () => false;
    const writes = structuredClone(f.state.mutations);
    f.request.status = 'blocked';
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('queued');
    await run(f.store, f.delivery, f.request);
    scheduleStoppedCards(f.store);
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(f.job.stoppedCard?.phase).toBe(operation === 'block' ? 'released' : 'commented');
    expect(f.request.status).toBe('completed');
    expect(f.state.mutations).toEqual(writes);
});

test('a planning handoff does not return an earlier Block move to its old lane', async () => {
    const f = await queuedPlanningCard();
    await run(f.store, f.delivery, f.request);
    const writes = structuredClone(f.state.mutations);
    f.recognize();
    f.job.status = 'queued';
    scheduleStoppedCards(f.store);
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard?.phase).toBe('released');
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.mutations).toEqual(writes);
});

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

function markRepairWait(f: ReturnType<typeof stopped>) {
    const at = f.store.clock.now().toISOString();
    markAwaitingRepair(f.store.state, f.store.project.id, { kind: 'delivery', id: f.job.id }, f.job.stage, { since: at, progressAt: at });
    expect(stoppedCardEligible(f.store, f.job)).toBe(false);
}

test('a repair wait admitted before the claimed handler leaves the same stop free for a second admission once it ends', async () => {
    const f = stopped(), first = f.job.stoppedCard!;
    markRepairWait(f);
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
    // While the wait holds, no poll admits the stop again: a drop cannot start an admit-and-drop loop.
    for (let poll = 0; poll < 3; poll++) scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.store.state.coordination!.requests).toHaveLength(1);
    unmark(f.store.state);
    scheduleStoppedCards(f.store);
    const second = f.store.state.coordination!.requests!.at(-1)!;
    expect(second.id).not.toBe(f.request.id);
    expect(f.job.stoppedCard).toMatchObject({ stop: first.stop, phase: 'pending' });
    expect(f.job.stoppedCard!.id).not.toBe(first.id);
    await run(f.store, f.delivery, second);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.comments).toHaveLength(1);
});

test('a card with a saved route is still released when its stop is no longer eligible', async () => {
    const f = stopped(), card = f.job.stoppedCard!;
    card.route = { project: 'project', field: 'status', item: 'issue-card', source: 'review', block: 'block' };
    markRepairWait(f);
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard).toBe(card);
    expect(card.phase).toBe('released');
    unmark(f.store.state);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});

test('a card with a dispatched Block move is kept and never admitted again for its stop', async () => {
    const f = stopped(), card = f.job.stoppedCard!;
    await run(f.store, f.delivery, f.request);
    const writes = f.state.mutations.length;
    // A restart that lost the phase write: the move was dispatched, so the card stays, whatever eligibility says now.
    card.phase = 'pending';
    markRepairWait(f);
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard).toBe(card);
    expect(card.phase).toBe('commented');
    expect(f.state.mutations).toHaveLength(writes);
    unmark(f.store.state);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests).toHaveLength(1);
});

test('a card with a dispatched Block move and no saved route is never dropped', async () => {
    const f = stopped(), card = f.job.stoppedCard!;
    await run(f.store, f.delivery, f.request);
    const writes = f.state.mutations.length;
    // A record from before routes were saved: the move alone keeps the card, and its read-back still needs the lane.
    card.phase = 'pending';
    delete card.route;
    markRepairWait(f);
    await expect(run(f.store, f.delivery, f.request)).rejects.toThrow(/no saved lane/);
    expect(f.job.stoppedCard).toBe(card);
    expect(card.phase).toBe('pending');
    expect(f.state.mutations).toHaveLength(writes);
});

test('a card a person already moved keeps its release, so its stop is not admitted again', async () => {
    const f = stopped(), card = f.job.stoppedCard!;
    card.humanMoved = true;
    markRepairWait(f);
    await run(f.store, f.delivery, f.request);
    expect(f.job.stoppedCard).toBe(card);
    expect(card).toMatchObject({ phase: 'released', humanMoved: true });
    unmark(f.store.state);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});

async function automaticValidationReturn() {
    const f = stopped();
    f.job.stage = 'validate';
    f.job.stoppedCard!.stage = 'validate';
    f.job.stoppedCard!.stop = JSON.stringify(['validate', f.job.head, f.job.stop!.at]);
    await run(f.store, f.delivery, f.request);
    f.job.stoppedCard!.validation = { head: f.job.head, merge: 'c'.repeat(40), adoption: 'saved' };
    f.job.status = 'queued';
    scheduleStoppedCards(f.store);
    f.store.save();
    return f;
}

test('a human move after automatic validation admission prevents release across restart', async () => {
    const f = await automaticValidationReturn();
    const reopened = f.reopen();
    const request = reopened.store.state.coordination!.requests!.at(-1)!;
    f.state.cards[0].status = 'progress';
    await run(reopened.store, reopened.delivery, request);
    expect(reopened.delivery.jobs[0]).toMatchObject({ status: 'blocked', stoppedCard: { phase: 'commented', humanMoved: true } });
    expect(reopened.delivery.jobs[0].stoppedCard?.validation).toBeUndefined();
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
});

test.each(['before preflight', 'during preflight', 'after dispatch'])(
    'automatic validation respects ticket ownership acquired %s', async timing => {
        const f = await automaticValidationReturn(), { store, job, request, state } = f;
        const work = { projectId: store.project.id, kind: 'delivery' as const, id: 'ticket:' + job.key };
        const takeOwnership = () => store.claimWork(work, 'other', 'validate', 'delivery')!;
        const writes = structuredClone(state.mutations);
        if (timing === 'after dispatch') {
            state.loseResponse = (_program, args) => args[1] === 'graphql';
            await expect(run(store, f.delivery, request)).rejects.toThrow();
            expect(state.cards[0].status).toBe('review');
            state.loseResponse = () => false;
            takeOwnership();
            const dispatchedWrites = structuredClone(state.mutations);
            await run(store, f.delivery, request);
            expect(job.stoppedCard?.phase).toBe('released');
            expect(state.mutations).toEqual(dispatchedWrites);
            return;
        }
        let claim = timing === 'before preflight' ? takeOwnership() : undefined;
        if (timing === 'during preflight') state.fail = (_program, args) => {
            if (!claim && args[1]?.endsWith('/issues/5')) claim = takeOwnership();
            return false;
        };
        await expect(run(store, f.delivery, request)).rejects.toThrow('Another owner is active');
        expect(state.mutations).toEqual(writes);
        expect(state.cards[0].status).toBe('block');
        expect(job.stoppedCard).toMatchObject({ phase: 'commented', validation: { head: job.head } });
        store.finishClaim(claim!.id, 'completed');
        await run(store, f.delivery, request);
        expect(job.stoppedCard?.phase).toBe('released');
        expect(state.cards[0].status).toBe('review');
    });
