import { afterEach, expect, test } from 'vitest';
import { hoursHistory } from '../../../server/time/hours-history';
import { hoursFixture } from './hours-fixture';

type Fixture = ReturnType<typeof hoursFixture>;
const cases: Fixture[] = [];
afterEach(() => cases.splice(0).forEach(x => x.store.close()));
function setup() {
    const x = hoursFixture(); cases.push(x); return x;
}

test('keeps the baseline once, validates both different failed totals and derives one fresh rounded total', () => {
    const x = setup();
    x.ledger.baselines![x.retry.key] = { baseline: 0.5, lastWritten: 0.75, itemId: 'ITEM' };
    for (const attempt of x.ledger.publications!) {
        attempt.baseline = 0.5;
        attempt.intendedValue += 0.5;
        Object.assign(attempt.payload!, { hours: attempt.intendedValue });
    }
    x.previous.previousValue = 0.5;
    x.first.previousValue = x.retry.previousValue = 0.75;
    x.retry.readbackNote = x.retry.readbackNote.replace('0.25h', '0.75h');
    x.addWork('new', 119);
    expect(hoursHistory(x.store, x.entryId)?.target).toMatchObject({
        previousValue: 0.75, attemptedValue: 1, intendedValue: 1.0331, baseline: 0.5, seconds: 1919,
        covered: [{ id: x.entryId, seconds: 1919, revision: 4 }],
    });
});

test.each([
    ['wrong provider', x => { x.store.project.provider = 'azure'; }],
    ['posting disabled', x => { x.ledger.githubField = false; }],
    ['no verified receipt', x => { x.ledger.publications!.shift(); }],
    ['prior verified on a different field', x => { x.previous.fieldId = 'OTHER'; }],
    ['wrong board', x => { Object.assign(x.retry.payload!, { project: 'OTHER' }); }],
    ['different prior project', x => { x.previous.projectId = 'OTHER'; }],
    ['forged retry total', x => { x.retry.intendedValue = 1; Object.assign(x.retry.payload!, { hours: 1 }); }],
    ['wrong baseline', x => { x.ledger.baselines![x.retry.key].baseline = 0.5; }],
    ['prior value changed', x => { x.ledger.baselines![x.retry.key].lastWritten = 0.9; }],
    ['first miss shorter than settling time', x => { x.first.notLanded.at = '2026-12-01T14:19:59Z'; }],
    ['second miss shorter than settling time', x => { x.retry.readbackAt = '2026-12-01T14:39:59Z'; }],
    ['future read', x => { x.retry.readbackAt = '2026-12-02T00:00:00Z'; }],
    ['ambiguous receipt', x => { x.ledger.publications!.unshift({ ...x.retry, key: 'GH-2' }); }],
    ['superseding publication', x => { x.ledger.publications!.push({ ...x.retry, id: 'new' }); }],
    ['unchanged revision with altered seconds', x => { x.first.covered[0].revision = 3; }],
    ['stale revision', x => { x.ledger.entries[0].revision = 4; }],
    ['invalid revision', x => { x.retry.covered[0].revision = x.ledger.entries[0].revision = 3.5; }],
    ['uncovered day', x => { x.ledger.entries.push({ ...x.ledger.entries[0], id: 'GH-123:2026-11-30' }); }],
    ['duplicate coverage', x => { x.retry.covered.push(x.retry.covered[0]); }],
    ['zero seconds', x => { x.retry.covered[0].seconds = x.ledger.entries[0].seconds = 0; }],
    ['incorrect hold', x => { x.retry.readbackNote = 'Unconfirmed'; }],
] as [string, (x: Fixture) => void][])('rejects %s before reading the provider', (_, change) => {
    const x = setup();
    change(x);
    expect(hoursHistory(x.store, x.entryId)).toBeNull();
});
