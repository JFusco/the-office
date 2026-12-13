import { expect, test } from 'vitest';
import type { ActionFact } from '../../../server/incidents/action-fact';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { checkIncidents, ledger, type ObservedIncident } from '../../../server/overlord/check-incidents';
import { factsFor, issue, subject } from './fixture';

const check = (...incidents: unknown[]) => checkIncidents(ledger.parse({ incidents }).incidents, new Set(['alpha']), new Map());

test('interrupted read history stays visible without authorizing another diagnosis', () => {
    const item = issue();
    const stopped = { ...subject(), kind: 'reconciliation', stage: 'poll' };
    const fact = { ...repairSubject(stopped), projectId: stopped.projectId, revision: item.revision, basis: 'history', harper: false };
    const { incidents } = ledger.parse({ incidents: [{ ...item, subjects: [stopped], actionFacts: [fact] }] });
    const result = checkIncidents(incidents, new Set(['alpha']), new Map());
    expect(result.selected).toBeNull();
    expect(result.rows).toMatchObject([{ candidate: false, actions: [
        { digest: fact.digest, owner: 'Office', action: 'review history', harper: false },
    ] }]);
});

test('four clusters of 41 unresolved reads and an existing recovery cannot outrank a current stop', () => {
    const history = [16, 15, 8, 2].map((count, index) => {
        const item = issue();
        item.id = 'inc-' + String(index + 3).repeat(16);
        item.subjects = Array.from({ length: count }, (_, i) => ({ ...subject(), id: 'private-request-' + index + '-' + i,
            kind: 'reconciliation', stage: index < 2 ? 'refresh' : 'poll' }));
        item.actionFacts = factsFor(item, 'history');
        return item;
    });
    const recovery = issue();
    recovery.id = 'inc-' + '9'.repeat(16);
    recovery.subjects = [{ ...subject(), id: 'private-checkpoint', kind: 'checkpoint', stage: 'checkpoint' }];
    recovery.actionFacts = factsFor(recovery, 'recovery');
    recovery.actionFacts[0].harper = true;
    const waiting = check(...history, recovery);
    expect(waiting.selected).toBeNull();
    const actions = waiting.rows.flatMap(row => row.actions);
    expect(actions.filter(row => row.action === 'review history')).toHaveLength(41);
    expect(actions.at(-1)).toMatchObject({ owner: 'Morgan', action: 'reconcile original receipts', harper: true });
    expect(JSON.stringify(waiting)).not.toContain('private-');
    const current = issue();
    const next = check(...history, recovery, current);
    expect(next.selected).toBe(current.id);
    expect(next.rows.filter(row => row.candidate)).toHaveLength(1);
    expect(next.rows.slice(1)).toEqual(waiting.rows);
});

test('missing, stale, duplicated, extraneous and malformed bindings are advisory only', () => {
    const item = issue(), [fact] = factsFor(item);
    const claimed = { ...fact, harper: true };
    for (const actionFacts of [undefined, [], [claimed, claimed], [claimed, { ...claimed, basis: 'history' }],
        [{ ...claimed, projectId: 'other' }], [{ ...claimed, digest: 'f'.repeat(64) }], [{ ...claimed, revision: 2 }],
        [{ ...claimed, subject: 'other' }], [{ ...claimed, basis: 'unknown' }], [{ ...claimed, receipt: 'private' }],
        [claimed, { ...claimed, subject: 'other' }]]) {
        const result = check({ ...item, actionFacts });
        expect(result.selected).toBeNull();
        expect(result.rows[0].actions).toHaveLength(1);
        expect(JSON.stringify(result)).not.toContain('private');
    }
    expect(check({ ...item, revision: 2, actionFacts: [claimed] }).rows[0].actions[0].harper).toBe(false);
    expect(check({ ...item, subjects: [...item.subjects, ...item.subjects] }).selected).toBeNull();
    expect(check({ ...item, subjects: [{ ...subject(), head: 'next' }] }).selected).toBeNull();
    expect(check({ ...item, actionFacts: [claimed] }).selected).toBe(item.id);
});

test('a mixed group remains intact through partial evidence and reordered facts', () => {
    const item = issue();
    item.subjects.push({ ...subject(), id: 'old' });
    expect(check(item).selected).toBeNull();
    item.actionFacts = factsFor(item);
    item.actionFacts[1].basis = 'history';
    const report = check(item);
    expect(report.selected).toBeNull();
    expect(report.rows[0].actions.map(row => row.action).sort()).toEqual(['review history', 'review the group']);
    expect(report.rows[0].digests).toEqual(report.rows[0].actions.map(row => row.digest).sort());
    item.subjects.reverse();
    item.actionFacts.reverse();
    expect(check(item)).toEqual(report);
    item.subjects[0].status = 'cleared';
    item.actionFacts = factsFor(item);
    expect(check(item).selected).toBe(item.id);
});

test('existing waits and owners keep priority over current diagnosis and learning evidence', () => {
    const item = issue();
    const review = (basis: ActionFact['basis'], change: Partial<ObservedIncident['subjects'][number]> = {}) => {
        const subjects = [{ ...subject(), ...change }];
        const actionFacts = factsFor({ ...item, subjects }, basis);
        actionFacts[0].harper = true;
        const result = check({ ...item, subjects, actionFacts });
        expect(result.selected).toBeNull();
        const [action] = result.rows[0].actions;
        expect(action).toMatchObject({ harper: true, missing: expect.any(String), recheck: expect.any(String) });
        return action.owner;
    };
    expect(review('hours', { unsettledEffect: true })).toBe('Joe');
    expect(review('readback', { unsettledEffect: true })).toBe('Office');
    expect(review('current', { unsettledEffect: true })).toBe('Office');
    expect(review('current', { expected: 'hold' })).toBe('Office');
    expect(review('recovery', { expected: 'retry' })).toBe('Morgan');
    expect(review('proposal')).toBe('Harper and harness owner');
    expect(review('investigate')).toBe('Ellis');
    expect(checkIncidents([item], new Set(), new Map()).rows[0]).toMatchObject({ candidate: false, reason: 'ownership unknown' });
    expect(checkIncidents([item], new Set(['alpha']), new Map([[item.id, 'Claude']])).rows[0].actions)
        .toMatchObject([{ owner: 'Claude' }]);
});
