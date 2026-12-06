import { afterEach, expect, test, vi } from 'vitest';
import { HOLDS } from '../../../server/office/config';
import { retryReadOnlyStops } from '../../../server/jira-azure/retry-read-only-stop';
import { readOnlyStop } from '../../../server/jira-azure/read-only-stop';
import { DEATH, stoppedRead } from './read-only-stop-fixture';

type Fixture = ReturnType<typeof stoppedRead>;
afterEach(() => { delete HOLDS['CEC-900']; });
/** The engine's request, as far as this watcher sees it: a queued resume in the delivery queue. */
const request = (x: Fixture) => vi.fn((key: string) => {
    const queued = { id: `request-${x.store.state.deliveryQueue!.length}`, key, action: 'resume-ticket' as const, requestedAt: x.clock.now().toISOString(), status: 'queued' as const, error: '' };
    x.store.state.deliveryQueue!.push(queued);
    return queued;
});
const held = (answer: unknown = { outcome: 'passed' }) => vi.fn(async () => answer);
/** The fixture's run ended an hour before its clock: every pause has passed. */
const events = (x: Fixture, pattern: RegExp) => x.store.state.events.filter(event => pattern.test(event.message));

test.each([true, false])('one resume is requested for a stage whose read-only worker died (saved by an earlier release: %s)', async legacy => {
    const x = stoppedRead(legacy), resume = request(x), status = held();
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([x.t.key]);
    expect(resume).toHaveBeenCalledExactlyOnceWith(x.t.key);
    expect(status).toHaveBeenCalledExactlyOnceWith(x.t, 'In Progress');
    expect(events(x, /wrote nothing, so the Office is running the stage again \(automatic re-run 1\)/)).toHaveLength(1);
    // One request per stop: while it waits, after it finished, and after it was refused at its read-back.
    for (const status of ['queued', 'working', 'completed', 'blocked'] as const) {
        x.store.state.deliveryQueue!.at(-1)!.status = status;
        expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([]);
    }
    expect(resume).toHaveBeenCalledOnce();
});

test('a stage without a mapped status needs a matching read of the saved status', async () => {
    const x = stoppedRead(false, DEATH, 'plan'), resume = request(x);
    const status = vi.fn<() => Promise<unknown>>().mockResolvedValueOnce(undefined).mockResolvedValue({ outcome: 'passed' });
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(status).toHaveBeenCalledExactlyOnceWith(x.t, 'In Progress');
    expect(resume).not.toHaveBeenCalled();
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([x.t.key]);
    expect(status).toHaveBeenNthCalledWith(2, x.t, 'In Progress');
    expect(resume).toHaveBeenCalledExactlyOnceWith(x.t.key);
});

test('a stage with no mapped or saved status is left for a person', async () => {
    const x = stoppedRead(false, DEATH, 'plan'), resume = request(x), status = held();
    x.t.status = '';
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(status).not.toHaveBeenCalled();
    expect(resume).not.toHaveBeenCalled();
});

test('a historical pre-dispatch quota refusal cannot auto-resume a stopped writer', async () => {
    const x = stoppedRead(true, 'Provider quota wait', 'implement'), resume = request(x), status = held();
    const prior = { ...x.work, id: 'writer-timeout', failure: { category: 'uncertain-effect', dispatched: true, detail: 'Writer timed out' } };
    x.store.state.workLog!.splice(-1, 0, prior);
    Object.assign(x.work.failure, { category: 'provider-limit', dispatched: false });
    expect(readOnlyStop(x.t, x.store.state.workLog!)).toBeUndefined();
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(status).not.toHaveBeenCalled();
    expect(resume).not.toHaveBeenCalled();
});

test('the pauses grow, a provider\'s own retry time is kept, and a fourth stop in a row is a person\'s', async () => {
    const x = stoppedRead(), resume = request(x), at = (iso: string) => { x.clock.advance(Date.parse(iso) - x.clock.now().getTime()); };
    const again = (id: string, endedAt: string, failure = x.work.failure) => {
        const run = { ...x.work, id, endedAt, failure };
        x.store.state.workLog!.push(run);
        return run;
    };
    x.work.endedAt = '2026-10-31T20:00:00Z';
    at('2026-10-31T20:00:29Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([]);
    at('2026-10-31T20:00:30Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([x.t.key]);
    // The re-run died too: two minutes, then five.
    x.store.state.deliveryQueue!.at(-1)!.status = 'completed'; again('run-2', '2026-10-31T20:10:00Z');
    at('2026-10-31T20:11:59Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([]);
    at('2026-10-31T20:12:00Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([x.t.key]);
    x.store.state.deliveryQueue!.at(-1)!.status = 'completed'; again('run-3', '2026-10-31T20:20:00Z', { ...x.work.failure, category: 'provider-limit', retryAt: '2026-10-31T21:00:00Z' });
    at('2026-10-31T20:25:00Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([]);
    at('2026-10-31T21:00:00Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([x.t.key]);
    expect(events(x, /automatic re-run 3/)).toHaveLength(1);
    x.store.state.deliveryQueue!.at(-1)!.status = 'completed'; again('run-4', '2026-10-31T21:10:00Z');
    at('2026-11-02T00:00:00Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([]);
    expect(resume).toHaveBeenCalledTimes(3);
    // A run that returned ends the row: the next stop starts the count again.
    again('run-5', '2026-11-02T00:10:00Z'); Object.assign(x.store.state.workLog!.at(-1)!, { status: 'blocked', executionStatus: 'completed', failure: undefined });
    again('run-6', '2026-11-02T00:20:00Z');
    at('2026-11-02T00:20:30Z'); expect(await retryReadOnlyStops(x.store, resume, held())).toEqual([x.t.key]);
});

test('a ticket the Office should not move on by itself is left alone, and Jira is not read for it', async () => {
    const cases: [string, (x: Fixture) => void][] = [
        ['the Office is paused', x => { x.store.state.paused = true; }],
        ['the Office is draining', x => { x.store.state.draining = true; }],
        ['not a pilot ticket', x => { x.t.pilot = false; }],
        ['not blocked', x => { x.t.activity = 'waiting'; }],
        ['parked in Jira Blocked', x => { x.t.parked = { published: true } as any; }],
        ['held', x => { HOLDS[x.t.key] = 'Synthetic hold'; }],
        ['a request is already waiting', x => { x.store.state.deliveryQueue!.push({ id: 'r', key: x.t.key, action: 'resume-ticket', requestedAt: '2026-10-31T18:51:00Z', status: 'queued', error: '' }); }],
        ['a resume was already requested for this stop', x => { x.store.state.deliveryQueue!.push({ id: 'r', key: x.t.key, action: 'resume-ticket', requestedAt: '2026-10-31T19:30:00Z', status: 'blocked', error: 'Ownership/eligibility requires attention' }); }],
        ['the ticket has since been blocked for another reason', x => { x.t.blocker = 'Ownership/eligibility requires attention'; }],
        ['a writer\'s exit', x => { x.work.failure.category = 'uncertain-effect'; }],
        ['a write of the ticket is unsettled', x => { x.store.putEffect({ id: 'dev-update', work: { projectId: x.store.project.id, kind: 'delivery', id: 'another-owner' }, attemptId: 'attempt-1', operation: 'jira-dev-update', target: x.t.key, authorization: x.t.runId, payload: {}, expectedState: {}, status: 'uncertain', createdAt: '', dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null }); }],
    ];
    for (const [name, change] of cases) {
        const x = stoppedRead(true), resume = request(x), status = held();
        change(x);
        try {
            expect(await retryReadOnlyStops(x.store, resume, status), name).toEqual([]);
            expect(resume, name).not.toHaveBeenCalled();
            expect(status, name).not.toHaveBeenCalled();
        }
        finally { delete HOLDS[x.t.key]; }
    }
});

test.each([true, false])('a subtask move is checked against its delivery owner (same owner: %s)', async sameOwner => {
    const x = stoppedRead(), resume = request(x), status = held();
    x.store.putEffect({
        id: 'subtask-move', work: { projectId: x.store.project.id, kind: 'delivery', id: sameOwner ? x.t.key : 'CEC-901' },
        attemptId: 'attempt-1', operation: 'jira-transition', target: 'CEC-902', authorization: x.t.runId,
        payload: {}, expectedState: {}, status: 'uncertain', createdAt: '', dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null,
    });
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual(sameOwner ? [] : [x.t.key]);
    expect(status).toHaveBeenCalledTimes(sameOwner ? 0 : 1);
    expect(resume).toHaveBeenCalledTimes(sameOwner ? 0 : 1);
});

test('a Jira status or assignee a person changed is theirs: after three reads the stop is left as it is', async () => {
    const x = stoppedRead(true), resume = request(x), status = vi.fn(async () => undefined);
    for (let pass = 0; pass < 5; pass++) expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(status).toHaveBeenCalledTimes(3);
    expect(resume).not.toHaveBeenCalled();
    expect(events(x, /Jira did not show the ticket in In Progress with its assignee in 3 reads/)).toHaveLength(1);
});

test('a failed Jira read counts as a miss, and a read that then succeeds resumes the ticket', async () => {
    const x = stoppedRead(), resume = request(x), status = vi.fn<() => Promise<unknown>>().mockRejectedValueOnce(new Error('twg unavailable')).mockResolvedValue({ outcome: 'passed' });
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([x.t.key]);
});

test('a resume a guard refuses is reported once and not tried again', async () => {
    const x = stoppedRead(), resume = vi.fn(() => { throw new Error('Feature plan is paused'); }), status = held();
    for (let pass = 0; pass < 3; pass++) expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(resume).toHaveBeenCalledOnce();
    expect(status).toHaveBeenCalledOnce();
    expect(events(x, /its automatic resume was refused: Feature plan is paused\. Resume it by hand\./)).toHaveLength(1);
    expect(events(x, /running the stage again/)).toHaveLength(0);
});

test('a ticket that changed while Jira was read is not resumed', async () => {
    const x = stoppedRead(), resume = request(x);
    const status = vi.fn(async () => { x.t.parked = { published: true } as any; return { outcome: 'passed' }; });
    expect(await retryReadOnlyStops(x.store, resume, status)).toEqual([]);
    expect(resume).not.toHaveBeenCalled();
});
