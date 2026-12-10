import { afterEach, expect, onTestFinished, test } from 'vitest';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { requeueSpentPreflight } from '../../../../server/delivery/attempts/requeue-spent-preflight';
import { requeueReturned } from '../../../../server/delivery/parking/requeue-returned';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { scheduleStoppedCards, waitingForCard } from '../../../../server/delivery/stopped-card/schedule';
import { HOLDS } from '../../../../server/office/config';
import { systemClock } from '../../../../server/office/clock';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { basePreflightFixture, HTTP499 } from '../support/base-preflight';
import { BASE, cleanupFakes, fakeGitHub, HEAD } from '../support/fake-github';
import { update } from './retry-fixture';
import type { Store } from '../../../../server/store/store';
import type { AssignedIssue, TicketJob } from '../../../../src/shared';

afterEach(cleanupFakes);

function hold(key: string) {
    const previous = HOLDS[key];
    HOLDS[key] = 'Held by a person';
    onTestFinished(() => {
        if (previous === undefined) delete HOLDS[key];
        else HOLDS[key] = previous;
    });
}

const FIRST = '2026-12-01T10:00:00.000Z', STOPPED = '2026-12-01T10:01:00.000Z', RETURNED = '2026-12-01T10:10:00.000Z', NOW = '2026-12-01T10:20:00.000Z';
const SPENT = `Error: ${HTTP499}\nBase-update preflight read retry exhausted; team follow-up required.`;

/**
 * A published base update whose one preflight read retry failed under its own claim before the stage ran. The Office
 * has moved its issue card from In review to Block (Status set at 10:05:01) and commented on the stop.
 */
async function spent() {
    const f = fakeGitHub();
    const pr = f.state.cards[0].number + 1;
    f.store.clock = { now: () => new Date(NOW), monotonic: systemClock.monotonic };
    Object.assign(f.state.cards[0], { status: 'review', editedAt: '2026-12-01T10:05:00.000Z' });
    const job = f.candidate({ stage: 'update-base', status: 'blocked', pr, prUrl: `https://github.com/${f.store.project.repository}/pull/${pr}`,
        admittedAssignees: [f.state.user], repairReason: 'conflicts', detail: SPENT, stop: { kind: 'transient', at: STOPPED }, updatedAt: STOPPED,
        boardUpdates: [update({ stage: 'review', target: 'In review' })] });
    job.retry = { attempts: 1, limit: 1, nextAt: '', exhausted: true, stage: 'update-base', head: HEAD,
        history: [{ at: FIRST, detail: `Error: ${HTTP499}` }], latest: { at: STOPPED, detail: `Error: ${HTTP499}` },
        binding: { job: job.id, stop: FIRST, stage: 'update-base', head: HEAD, pr, branch: job.branch, worktree: job.worktree,
            mode: 'base-preflight', reason: 'published base-update preflight read', detail: `Error: ${HTTP499}`, queuedAt: FIRST, claim: 'retry-claim',
            preflight: { identity: 'first-read', claim: 'first-claim', kind: 'board', item: 'issue-card' } } };
    await runCard(f.store, f.delivery);
    expect(job.stoppedCard).toMatchObject({ phase: 'commented', route: { item: 'issue-card', source: 'review', block: 'block' } });
    expect(f.state.cards[0].status).toBe('block');
    return { f, store: f.store, job };
}
const card = (job: TicketJob, at = RETURNED, value: Partial<NonNullable<AssignedIssue['pickupBoard']>> = {}) =>
    [{ key: job.key, pickupStatus: 'In review', pickupBoard: { project: 'project', field: 'status', item: 'issue-card', option: 'review',
        revision: JSON.stringify(['value-issue-card', at]), ...value } }] as AssignedIssue[];
const SETTLED = { project: 'project', item: 'issue-card', field: 'status', option: 'progress', operation: 'lane', effect: 'effect', updateAt: FIRST, revision: JSON.stringify(['value-issue-card', FIRST]) };
const resumed = (store: Store) => store.state.events.filter(event => event.kind === 'delivery-resumed');

test('a spent preflight read runs update-base again once its card is back in the lane it was stopped from', async () => {
    const { store, job } = await spent();
    const retry = structuredClone(job.retry);
    expect(requeueReturned(store, [job], card(job))).toEqual([job.key]);
    expect(job).toMatchObject({ status: 'queued', stage: 'update-base', updatedAt: NOW, stoppedCard: { phase: 'commented', humanMoved: true },
        detail: 'Card returned to its lane; update-base runs again from its preflight. The spent read sent nothing.' });
    expect(job.retry).toEqual(retry);
    expect(resumed(store)).toHaveLength(1);
    // Stopped again without a new stop record: the same placement does not queue it a second time.
    job.status = 'blocked';
    expect(requeueReturned(store, [job], card(job))).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(resumed(store)).toHaveLength(1);
});

test('an interrupted spent base update is returned the same way', async () => {
    const { store, job } = await spent();
    job.status = 'interrupted';
    expect(requeueReturned(store, [job], card(job))).toEqual([job.key]);
    expect(job.status).toBe('queued');
});

test('a later pre-write stop stays blocked with the previous stop’s commented card', async () => {
    const { store, job } = await spent();
    const LATER = '2026-12-01T10:12:00.000Z';
    Object.assign(job, { detail: `Error: ${HTTP499}`, stop: { kind: 'transient', at: LATER, basePreflight: { identity: 'second-read', claim: 'ordinary-claim', kind: 'issue' } }, updatedAt: LATER });
    expect(deliveryRetryDecision(store, job, new Date(NOW)).state).toBe('ineligible');
    const retry = structuredClone(job.retry);
    expect(requeueReturned(store, [job], card(job, '2026-12-01T10:15:00.000Z'))).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(job.retry).toEqual(retry);
    expect(resumed(store)).toHaveLength(0);
});

test('only a later placement can answer the stop after a verified Office return', async () => {
    const { store, job } = await spent();
    const { id, route } = job.stoppedCard!;
    const { project, item, field, source: option } = route!;
    const key = `stopped-card:${id}:return`;
    const assigned = card(job);
    store.putEffect({
        id: `harness:${job.id}:${key}`, work: { kind: 'delivery', projectId: store.project.id, id: job.id }, attemptId: job.id,
        operation: 'github-project-status', target: `${project}:${item}`, authorization: 'office-harness',
        payload: { project, item, field, option }, expectedState: { key }, status: 'verified',
        createdAt: RETURNED, dispatchedAt: RETURNED, verifiedAt: RETURNED, error: '', elapsedMs: 0,
        receipt: { item, option, revision: assigned[0].pickupBoard!.revision },
    });
    expect(requeueReturned(store, [job], assigned)).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(job.stoppedCard?.humanMoved).toBeUndefined();
    expect(resumed(store)).toHaveLength(0);

    expect(requeueReturned(store, [job], card(job, '2026-12-01T10:15:00.000Z'))).toEqual([job.key]);
    expect(resumed(store)).toHaveLength(1);
});

test.each<[string, (job: TicketJob, store: Store) => AssignedIssue[] | void]>([
    ['a card in another lane', job => card(job, RETURNED, { option: 'progress' })],
    ['a card on another board item', job => card(job, RETURNED, { item: 'pr-card' })],
    ['a card on another board field', job => card(job, RETURNED, { field: 'other-status' })],
    ['a card with no board identity', job => [{ key: job.key, pickupStatus: 'In review' }] as AssignedIssue[]],
    ['a card placed before the stop', job => card(job, '2026-12-01T10:00:30.000Z')],
    ['a card read before the Office moved it to Block', job => card(job, '2026-12-01T10:03:00.000Z')],
    ['a card the Office never moved to Block', job => { job.stoppedCard!.id = 'another-episode'; }],
    ['a job off harness delivery', job => { job.implementationRecovery = { workId: 'writer', kind: 'candidate', at: FIRST }; }],
    ['a card placed before the job was last touched', job => { job.updatedAt = '2026-12-01T10:11:00.000Z'; }],
    ['a card dated ahead of the Office clock', job => card(job, '2999-01-01T00:00:00.000Z')],
    ['a settled issue-card move on the retry', job => { job.retry!.binding!.preflight!.settledBoard = { ...SETTLED }; }],
    ['a settled issue-card move on the stop', job => { job.stop!.basePreflight = { identity: 'read', claim: 'claim', kind: 'board', item: 'pr-card', settledBoard: { ...SETTLED } }; }],
    ['a non-transient stop', job => { job.stop!.kind = 'uncertain-effect'; }],
    ['a stop with no pre-write proof', job => { job.retry!.latest!.at = FIRST; }],
    ['a retry with its allowance left', job => { job.retry!.exhausted = false; }],
    ['an ordinary read retry', job => { job.retry!.binding!.mode = 'read'; }],
    ['a retry for another head', job => { job.retry!.head = BASE; }],
    ['a retry bound to another candidate', job => { job.retry!.binding!.branch = `${job.branch}-other`; }],
    ['an unverified board update', job => { job.boardUpdates![0].status = 'uncertain'; }],
    ['a board update read back off target', job => { job.boardUpdates![0].readBack = { outcome: 'not-at-target', observed: 'ready', at: FIRST }; }],
    ['an uncertain step effect', job => { job.steps.push({ stage: 'update-base', result: { receipts: [{ action: 'push', uncertain: true }] } } as any); }],
    ['an unsettled Effect', (job, store) => { store.putEffect({ id: 'open', work: { projectId: store.project.id, kind: 'delivery', id: job.id }, status: 'uncertain' } as any); }],
    ['a card the Office has not commented on', job => { job.stoppedCard!.phase = 'moved'; }],
    ['a stopped implementation', job => { job.stage = 'implement'; }],
    ['a held ticket', job => { hold(job.key); }],
    ['a held pull request', job => { hold(`GH-${job.pr}`); }],
    ['a parked job', job => { job.parked = { stage: 'update-base', reason: 'Parked', at: FIRST, published: true }; }],
    ['a live worker', (job, store) => { (store.state.workLog ??= []).push({ id: 'run-1', requestId: job.id, ticket: job.key, status: 'running' } as any); }],
    ['a paused Office', (_job, store) => { store.state.paused = true; }],
    ['a draining Office', (_job, store) => { store.state.draining = true; }],
])('%s leaves the spent base update as it is', async (_name, arrange) => {
    const { store, job } = await spent();
    // The same call queues it before the arrangement, so the arrangement is what keeps it stopped.
    const probe = structuredClone(job);
    expect(requeueReturned(store, [probe], card(probe))).toEqual([job.key]);
    const assigned = arrange(job, store) ?? card(job), arranged = structuredClone(job);
    expect(requeueReturned(store, [job], assigned)).toEqual([]);
    expect(job).toEqual(arranged);
});

test('the transition itself refuses, changing nothing, without its card', async () => {
    const { store, job } = await spent();
    const before = structuredClone(job);
    expect(() => requeueSpentPreflight(store, job, card(job, RETURNED, { option: 'block' })[0])).toThrow('lane it was stopped from');
    expect(job).toEqual(before);
});

/** The stopped-card request as the delivery scheduler runs it, under its own claim. */
async function runCard(store: Store, delivery: ReturnType<typeof fakeGitHub>['delivery']) {
    scheduleStoppedCards(store);
    const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card' && r.status === 'queued')!;
    expect(request).toBeDefined();
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, request));
        request.status = 'completed';
    } finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test('a returned card is released with no Status write and each later pre-write stop can be returned again', async () => {
    const o = basePreflightFixture();
    // The first read fails before any write; the one bound retry fails again before its stage runs.
    await o.pump(); o.queue(); await o.pump();
    expect(o.job).toMatchObject({ status: 'blocked', stop: { kind: 'transient' }, retry: { exhausted: true, attempts: 1 } });
    expect(o.job.stop!.basePreflight).toBeUndefined();
    expect(o.job.retry!.latest!.at).toBe(o.job.stop!.at);
    const retry = structuredClone(o.job.retry);
    const statusWrites = () => o.f.state.mutations.filter(m => m.method === 'GRAPHQL').length;
    let later = 0;
    const returnCard = async () => {
        // The Office moves the card to Block and comments on the stop; a person then puts it back where it was.
        await runCard(o.store, o.f.delivery);
        expect(o.job.stoppedCard).toMatchObject({ phase: 'commented', route: { source: 'progress' } });
        expect(o.f.state.cards[0].status).toBe('block');
        later += 60_000;
        const at = new Date(Date.now() + later);
        o.store.clock = { now: () => new Date(at.getTime() + 1000), monotonic: systemClock.monotonic };
        Object.assign(o.f.state.cards[0], { status: 'progress', editedAt: at.toISOString() });
        const board = await o.engine.github.board();
        return board!.items.map(item => ({ key: `GH-${item.number}`, pickupStatus: item.status, pickupBoard: item.pickupBoard })) as AssignedIssue[];
    };
    for (const round of [1, 2]) {
        const assigned = await returnCard();
        const writes = statusWrites();
        expect(requeueReturned(o.store, o.store.state.coordination!.jobs!, assigned), `round ${round}`).toEqual([o.job.key]);
        expect(o.job.retry).toEqual(retry);
        expect(waitingForCard(o.job)).toBe(true);
        // The Office's own return has nothing to write: the person already moved the card.
        await runCard(o.store, o.f.delivery);
        expect(o.job.stoppedCard?.phase).toBe('released');
        expect(statusWrites()).toBe(writes);
        expect(o.f.state.cards[0].status).toBe('progress');
        expect(requeueReturned(o.store, o.store.state.coordination!.jobs!, assigned)).toEqual([]);
        // The ordinary stage runs from its preflight and stops again on the same pre-write card read, under a new claim.
        o.store.clock = systemClock;
        await o.pump();
        expect(o.job).toMatchObject({ status: 'blocked', stage: 'update-base', stop: { kind: 'transient', basePreflight: { kind: 'board' } } });
        expect(o.job.stop!.basePreflight!.settledBoard).toBeUndefined();
        expect(o.job.retry).toEqual(retry);
        expect(o.worker).not.toHaveBeenCalled();
    }
    // Only the two Block moves were written; nothing was resent.
    expect(statusWrites()).toBe(2);
});
