import { afterEach, expect, test } from 'vitest';
import { measureHours } from '../../../server/time/hours-measurement';
import { hoursFixture } from './hours-fixture';

const cases: ReturnType<typeof hoursFixture>[] = [];
afterEach(() => cases.splice(0).forEach(x => x.store.close()));
function setup() {
    const x = hoursFixture(); cases.push(x);
    return { ...x, measure: () => measureHours(x.store, x.ledger, x.retry.key, x.entryId) };
}

test('confirmed overlapping work advances only the frozen day once, preserving posted days and excluding harness time', () => {
    const x = setup();
    const older = x.addWork('older', 100, '2026-11-30T14:30:00Z');
    const posted = { ...x.ledger.entries[0], id: 'GH-123:2026-11-30', date: '2026-11-30', seconds: 100, sourceIds: [older.id], status: 'posted' as const };
    x.ledger.entries.push(posted);
    x.addWork('overlapping', 900, '2026-12-01T14:20:00Z');
    x.addWork('deterministic').provider = 'harness';
    expect(x.measure()).toMatchObject({
        seconds: 2500, sourceIds: ['original', 'overlapping'],
        covered: [{ id: x.entryId, revision: 4, seconds: 2400 }, { id: posted.id, revision: 3, seconds: 100 }],
    });
    expect(x.ledger.entries[0]).toMatchObject({ status: 'uncertain', revision: 3, seconds: 1800 });
    x.addWork('extra', 3, '2026-11-30T15:30:00Z');
    expect(x.measure()).toBeNull();
});

test('additional same-day work cannot replace lost time from the frozen sources', () => {
    const x = setup();
    const original = x.store.state.workLog![0];
    const endedAt = '2026-12-01T14:20:00Z';
    Object.assign(original, { elapsedMs: 1_500_000, endedAt, lastHeartbeatAt: endedAt });
    x.addWork('later', 900);
    expect(x.ledger.entries[0].seconds).toBe(1800);
    expect(x.measure()).toBeNull();
});

test.each([
    ['live work', x => { x.addWork().status = 'running'; }],
    ['duplicate source', x => { x.addWork('original'); }],
    ['another day missing from the ledger', x => { x.addWork('older', 90, '2026-11-30T14:30:00Z'); }],
    ['missing original source', x => { x.ledger.entries[0].sourceIds = ['gone']; }],
    ['decreased confirmed work', x => { x.store.state.workLog![0].elapsedMs -= 1000; }],
    ['disabled period invalidating old time', x => { x.ledger.disabledPeriods = [{ start: '2026-12-01T14:00:00Z', end: '2026-12-01T14:05:00Z' }]; }],
] as [string, (x: ReturnType<typeof setup>) => void][])('withholds a proposal for %s', (_, change) => {
    const x = setup();
    change(x);
    expect(x.measure()).toBeNull();
});
