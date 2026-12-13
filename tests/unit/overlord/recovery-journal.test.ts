import { expect, test } from 'vitest';
import { caseHistory, due, finishCases, priorCase, recheckCase, reserveCases } from '../../../server/overlord/recovery-journal';
import { stopped } from './recovery-fixture';

test('no admission for the same stop or competing work until its bounded read becomes due', () => {
    const { store, sample, commit } = stopped();
    const started = reserveCases(store, [sample], commit);
    expect(started).toHaveLength(1);
    expect(reserveCases(store, [sample], commit)).toEqual([]);
    const [saved] = finishCases(store, started, { state: 'waiting', reason: 'read failed' });
    expect(due(saved, sample, new Date(Date.parse(saved.nextAt!) - 1))).toBe(false);
    expect(due(saved, sample, new Date(saved.nextAt!))).toBe(true);
    expect(due({ ...saved, attempt: 3 }, sample, new Date(saved.nextAt!))).toBe(false);
    expect(due({ ...saved, state: 'held' }, sample, new Date(saved.nextAt!))).toBe(false);
    expect(due({ ...saved, state: 'held' }, { ...sample, evidence: 'changed' }, new Date())).toBe(true);
    expect(priorCase(store, sample.key)).toEqual(saved);
    expect(store.activeClaims()).toHaveLength(0);
    expect(caseHistory(store)).toEqual([saved]);
});

test('verified outcomes require a domain receipt and a claim that still owns the row', () => {
    const { store, sample, commit } = stopped();
    const batch = reserveCases(store, [sample], commit);
    expect(() => finishCases(store, batch, { state: 'verified', reason: 'not sufficient' })).toThrow();
    const done = { state: 'verified' as const, reason: 'inspected', proof: 'a'.repeat(64) };
    finishCases(store, batch, done);
    expect(() => finishCases(store, batch, done)).toThrow();
    expect(reserveCases(store, [sample], commit)).toEqual([]);
});

test('an interrupted claim cannot commit a recovered result', () => {
    const { store, sample, commit } = stopped();
    const batch = reserveCases(store, [sample], commit);
    store.finishClaim(batch[0].claim, 'interrupted');
    expect(() => finishCases(store, batch, { state: 'verified', reason: 'late', proof: 'e'.repeat(64) })).toThrow();
    expect(priorCase(store, sample.key)?.state).toBe('waiting');
});

test('a restart after the third reservation reports a hold and preserves the spent claim', () => {
    const { store, sample, commit } = stopped();
    const [saved] = reserveCases(store, [sample], commit);
    store.db.prepare('UPDATE overlord_recoveries SET body=? WHERE case_key=?').run(JSON.stringify({ ...saved, attempt: 3 }), saved.key);
    expect(recheckCase(store, sample)?.state).toBe('waiting');
    store.finishClaim(saved.claim, 'interrupted');
    expect(recheckCase(store, sample)).toMatchObject({ state: 'held', nextAt: null, claim: saved.claim });
    expect(reserveCases(store, [sample], commit)).toEqual([]);
});
