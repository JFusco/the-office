import { afterEach, expect, test } from 'vitest';
import { Store } from '../../../server/store/store';
import { coordination } from '../../../server/scheduling/coordination';
import { captureTime, timeLedger } from '../../../server/time/time-accounting';
import { projectById } from '../../../server/office/projects';
import { runnableTickets } from '../../../server/triage/work-authority';
import type { TicketJob, WorkTime } from '../../../src/shared';
const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(s => s.close()));
function setup(project = 'brain') { const store = new Store(':memory:', projectById(project)); stores.push(store); store.state.coordination = coordination(); timeLedger(store).activatedAt = '2026-10-28T00:00:00Z'; return store; }
function work(id: string, startedAt: string, elapsedMs: number, extra: Partial<WorkTime> = {}): WorkTime { return { id, role: 'developer', task: 'Synthetic', ticket: 'GH-999', stage: 'implement', requestId: '', sessionId: '', provider: 'fixture', model: '', effort: '', status: 'completed', startedAt, lastHeartbeatAt: startedAt, endedAt: new Date(Date.parse(startedAt) + elapsedMs).toISOString(), elapsedMs, queuedMs: 999999, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: startedAt, ...extra }; }
test('time excludes queue/CI/uncertain history, unions overlaps, splits Eastern midnight, and never duplicates', () => {
    const store = setup('cec');
    store.state.workLog = [work('1', '2026-10-28T14:00:00Z', 60000), work('2', '2026-10-28T14:00:30Z', 60000), work('3', '2026-10-28T14:00:00Z', 999999, { durationUncertain: true }), work('4', '2026-10-29T03:59:30Z', 60000)];
    captureTime(store);
    captureTime(store);
    const entries = timeLedger(store).entries;
    expect(entries).toHaveLength(2);
    expect(entries.map(e => e.seconds)).toEqual([120, 30]);
    expect(entries.every(e => e.status === 'local')).toBe(true);
    expect(entries[0].detail).toContain('locally');
});
test.each([true, false])('GitHub hours are captured only for tickets with a job the project may run (runtime-only triage: %s)', runtimeOnly => {
    const store = setup(), c = store.state.coordination!;
    c.jobs = [{ id: 'admitted', key: 'GH-999', triageEffect: 'synthetic-triage-effect' }, { id: 'dormant', key: 'GH-998', admission: { kind: 'pickup', reference: 'synthetic' } }] as any;
    if (runtimeOnly) Object.assign(c, { triage: { enabled: true, generation: 1, assignee: 'fixture-owner' }, backgroundActivatedAt: null });
    store.state.workLog = [work('1', '2026-10-28T14:00:00Z', 60000), work('2', '2026-10-28T15:00:00Z', 60000, { ticket: 'GH-998' }), work('3', '2026-10-28T16:00:00Z', 60000, { ticket: 'GH-997' })];
    captureTime(store, runnableTickets(c));
    expect(timeLedger(store).entries.map(entry => entry.key)).toEqual(runtimeOnly ? ['GH-999'] : ['GH-999', 'GH-998', 'GH-997']);
});

test('direct time capture rebuilds a dormant GitHub ticket under runtime-only triage', () => {
    const store = setup(), c = store.state.coordination!;
    const measurement = work('dormant-run', '2026-10-28T14:00:00Z', 60000, { stage: 'readback', effortKind: 'substantive' });
    c.jobs = [{ id: 'dormant', key: measurement.ticket } as TicketJob];
    store.state.workLog = [measurement];
    captureTime(store);

    const [entry] = timeLedger(store).entries;
    const { seconds, sourceIds } = entry;
    expect(seconds).toBeGreaterThan(0);
    Object.assign(c, { triage: { enabled: true, generation: 1, assignee: 'fixture-owner' }, backgroundActivatedAt: null });
    expect(runnableTickets(c)?.has(measurement.ticket)).toBe(false);

    // Classification relabels the measurement and clears the affected total before recapture.
    measurement.effortKind = 'administrative';
    entry.seconds = 0;
    entry.sourceIds = [];
    captureTime(store);

    expect(entry).toMatchObject({ seconds, sourceIds });
});

test.each(['brain', 'cec'])('historical uncertainty cannot freeze new local task time on %s', project => {
    const store = setup(project), ledger = timeLedger(store);
    const ticket = project === 'brain' ? 'GH-999' : 'CEC-999';
    const first = work('1', '2026-10-28T14:00:00Z', 60_000, { ticket });
    store.state.workLog = [first];
    captureTime(store);
    Object.assign(ledger.entries[0], { status: 'uncertain', worklogId: 'historical' });
    ledger.publications = [{ id: 'old', status: 'uncertain', covered: [{ id: ledger.entries[0].id, revision: 1, seconds: 60 }] } as any];
    const receipts = structuredClone(ledger.publications);
    store.state.workLog.push(work('2', '2026-10-28T14:00:30Z', 60_000, { ticket }));
    const sessions = structuredClone(store.state.workLog);
    captureTime(store);
    captureTime(store);
    expect(store.state.workLog).toEqual(sessions);
    expect(ledger.entries).toMatchObject([{ status: 'local', seconds: 90, revision: 2, worklogId: 'historical' }]);
    expect(ledger.publications).toEqual(receipts);
});
