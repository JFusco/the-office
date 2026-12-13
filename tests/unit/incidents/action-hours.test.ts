import { expect, test } from 'vitest';
import type { TimeLedgerState, TimePublication } from '../../../src/contracts/timing';
import { spentHours } from '../../../server/incidents/action-hours';
import { AT, later } from './incident-fixture';

function sample() {
    const key = 'GH-1', id = key + ':2026-11-20';
    const day = { key, id, seconds: 90, date: '2026-11-20', revision: 3, status: 'uncertain' as const, sourceIds: [], detail: '', url: '' };
    const first = {
        id: 'first', projectId: 'alpha', key, provider: 'github', status: 'not-landed', createdAt: AT.toISOString(),
        itemId: 'card', fieldId: 'field', worklogId: '', baseline: 0, previousValue: 0, intendedValue: 0.01,
        payload: {}, covered: [{ id, revision: 2, seconds: 36 }], detail: '', notLanded: { by: 'office', at: later(12).toISOString() },
    } satisfies TimePublication & { notLanded: { by: string; at: string } };
    const retry = {
        ...first, id: 'retry', status: 'uncertain' as const, intendedValue: 0.025,
        notLanded: undefined, createdAt: later(14).toISOString(), covered: [{ id, revision: 3, seconds: 90 }],
        readbackAt: later(25).toISOString(),
        readbackNote: 'A second hours write in a row for GH-1 never landed (board still 0h); the Office resends only once. Reconcile by hand.',
    };
    const ledger: TimeLedgerState = { enabled: true, githubField: true, activatedAt: '', entries: [day], publications: [first, retry] };
    return { ledger, first, retry, day, spent: () => spentHours(ledger, 'alpha', id) };
}

test('both original hours attempts bind the same target and retry coverage, excluding a later day', () => {
    const { ledger, day, spent } = sample();
    ledger.entries.push({ ...day, id: 'later', status: 'pending' });
    expect(spent()).toBe(true);
    expect(spentHours(ledger, 'beta', day.id)).toBe(false);
    day.revision++;
    expect(spent()).toBe(false);
});

test('missing or conflicting retry proof stays with Office', () => {
    for (const change of [{ itemId: 'different' }, { fieldId: 'different' }, { readbackNote: 'changed' },
        { readbackAt: later(19).toISOString() }, { readbackAt: '' }, { covered: [] }, { status: 'verified' }]) {
        const { retry, spent } = sample();
        Object.assign(retry, change);
        expect(spent()).toBe(false);
    }
    const { ledger, first, spent } = sample();
    ledger.publications!.splice(1, 0, { ...first, status: 'verified' });
    expect(spent()).toBe(false);
});
