import { afterEach, expect, test, vi } from 'vitest';
import { assertFieldSettled } from '../../../../server/delivery/stopped-card/board-write';
import { stoppedAt, stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { refusalWait } from '../../../../server/delivery/stopped-card/refusal-wait';
import { CARD_ACTION, scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';
import type { BoardUpdate, HarnessRequest } from '../../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

const STOPPED = '2026-12-11T13:00:00.000Z';
const REFUSED = '2026-12-11T14:00:00.000Z';
const REFUSAL = 'Error: An earlier write to this card needs read-back before another board move';

/** A pending Block refused by the field guard because the job's own earlier move of the card is unverified. */
function heldRefusal() {
    const f = fakeGitHub();
    let now = Date.parse(REFUSED);
    f.store.clock = { now: () => new Date(now), monotonic: () => now };
    const job = f.candidate({
        status: 'blocked', stage: 'draft', detail: 'Draft needs a decision.', stop: { kind: 'unclassified', at: STOPPED },
        retry: { attempts: 1, nextAt: '', history: [], exhausted: false },
    });
    const card: StoppedCard = {
        id: 'held-card', stop: stoppedAt(job), stage: job.stage, reason: job.detail, repository: f.store.project.repository,
        phase: 'pending', route: { project: 'project', item: 'issue-card', field: 'status', source: 'progress', block: 'block' },
    };
    job.stoppedCard = card;
    const row: BoardUpdate = { stage: 'draft', head: job.head, project: 'project', item: 'issue-card', field: 'status',
        option: 'progress', target: 'In progress', at: STOPPED, status: 'uncertain', detail: 'In progress lane is unverified.' };
    job.boardUpdates = [row];
    const request: HarnessRequest = { id: 'held-request', action: CARD_ACTION, key: job.key, head: card.id, lane: 'delivery',
        status: 'blocked', requestedAt: STOPPED, detail: REFUSAL, stop: { kind: 'unclassified', at: REFUSED } };
    f.store.state.coordination!.requests = [request];
    return { ...f, job, card, row, request, after: (ms: number) => { now = Date.parse(REFUSED) + ms; } };
}

function saveBlock({ store, job, card }: ReturnType<typeof heldRefusal>, dispatched: boolean) {
    const key = `stopped-card:${card.id}:block`, { project, item, field, block } = card.route!;
    store.putEffect({
        id: `harness:${job.id}:${key}`, work: { kind: 'delivery', id: job.id, projectId: store.project.id }, attemptId: job.id,
        operation: 'github-project-status', target: `${project}:${item}`, authorization: 'office-harness',
        payload: { project, item, field, option: block }, expectedState: { key }, status: dispatched ? 'uncertain' : 'rejected',
        createdAt: REFUSED, dispatchedAt: dispatched ? REFUSED : '', verifiedAt: '', elapsedMs: 0, error: '', receipt: null,
    });
}

test('a refusal held by the job\'s own unverified move waits ten minutes and stays blocked', () => {
    const f = heldRefusal();
    const { store, job, card, request, after } = f;
    expect(stoppedCardEligible(store, job)).toBe(true);
    expect(() => assertFieldSettled(store, card.route!, 'none')).toThrow('needs read-back');
    expect(refusalWait(store, job, card)).toBe(600_000);

    after(61_000);
    scheduleStoppedCards(store);
    expect(request).toMatchObject({ status: 'blocked', detail: REFUSAL, stop: { at: REFUSED } });
    after(599_999);
    scheduleStoppedCards(store);
    expect(request.status).toBe('blocked');

    after(600_000);
    scheduleStoppedCards(store);
    expect(request.status).toBe('queued');
    expect(request.stop).toBeUndefined();
    expect(store.state.coordination!.requests).toEqual([request]);
});

test('an unsent Block attempt rejected in preflight keeps the hold', () => {
    const f = heldRefusal();
    saveBlock(f, false);
    expect(refusalWait(f.store, f.job, f.card)).toBe(600_000);
});

test.each([
    ['the job stopped again', (f: ReturnType<typeof heldRefusal>) => { f.job.stop = { kind: 'unclassified', at: '2026-12-11T14:00:30.000Z' }; }],
    ['the job was requeued', (f: ReturnType<typeof heldRefusal>) => { f.job.status = 'queued'; }],
    ['a Block was dispatched', (f: ReturnType<typeof heldRefusal>) => saveBlock(f, true)],
    ['the row was verified', (f: ReturnType<typeof heldRefusal>) => { f.row.status = 'verified'; }],
    ['the row is on another card', (f: ReturnType<typeof heldRefusal>) => { f.row.item = 'other-card'; }],
    ['the row is on another field', (f: ReturnType<typeof heldRefusal>) => { f.row.field = 'other-field'; }],
    ['the card has no saved route', (f: ReturnType<typeof heldRefusal>) => { delete f.card.route; }],
    ['the card has moved past pending', (f: ReturnType<typeof heldRefusal>) => { f.card.phase = 'moved'; }],
] as const)('the request is queued again after a minute once %s', (_name, change) => {
    const f = heldRefusal();
    change(f);
    expect(refusalWait(f.store, f.job, f.card)).toBe(60_000);

    f.after(59_999);
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('blocked');
    f.after(61_000);
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('queued');
});

test('a conflict held only by another unsettled Effect keeps the one-minute retry', () => {
    const f = heldRefusal();
    const { store, job, card, request, after } = f;
    job.boardUpdates = [];
    store.putEffect({
        id: 'other-lane-write', work: { kind: 'delivery', id: 'other-job', projectId: store.project.id }, attemptId: 'other-job',
        operation: 'github-project-status', target: 'project:issue-card', authorization: 'office-harness',
        payload: { project: 'project', item: 'issue-card', field: 'status', option: 'review' }, expectedState: { key: 'lane:review' },
        status: 'uncertain', createdAt: STOPPED, dispatchedAt: STOPPED, verifiedAt: '', elapsedMs: 0, error: '', receipt: null,
    });
    expect(() => assertFieldSettled(store, card.route!, 'none')).toThrow('needs read-back');
    expect(refusalWait(store, job, card)).toBe(60_000);

    after(61_000);
    scheduleStoppedCards(store);
    expect(request.status).toBe('queued');
});

test('a request interrupted by a pause keeps the one-minute retry', () => {
    const f = heldRefusal();
    f.request.status = 'interrupted';
    expect(refusalWait(f.store, f.job, f.card)).toBe(600_000);

    f.after(61_000);
    scheduleStoppedCards(f.store);
    expect(f.request.status).toBe('queued');
});

test('a failed store read takes the one-minute retry and the scheduler goes on', () => {
    const f = heldRefusal();
    vi.spyOn(f.store, 'getEffect').mockImplementation(() => { throw new Error('database is locked'); });
    vi.spyOn(f.store, 'activeClaims').mockImplementation(() => { throw new Error('database is locked'); });
    expect(refusalWait(f.store, f.job, f.card)).toBe(60_000);
    vi.restoreAllMocks();

    vi.spyOn(f.store, 'getEffect').mockImplementation(() => { throw new Error('database is locked'); });
    f.after(61_000);
    expect(() => scheduleStoppedCards(f.store)).not.toThrow();
    expect(f.request.status).toBe('queued');
    vi.restoreAllMocks();
});
