import { expect, test } from 'vitest';
import { checkIncidents, type ObservedIncident } from '../../../server/overlord/check-incidents';
import { factsFor, issue, subject } from './fixture';

const check = (...items: ObservedIncident[]) => checkIncidents(items, new Set(['alpha']), new Map());

test('rank open stops by reach and bind their exact episodes, independently of poll order and revision', () => {
    const one = issue(), two = issue();
    two.id = 'inc-' + '3'.repeat(16);
    two.subjects = [{ ...subject(), id: 'other' }, { ...subject(), id: 'third' }];
    two.actionFacts = factsFor(two);
    const a = check(one, two);
    expect(a.selected).toBe(two.id);
    two.revision++;
    two.actionFacts = factsFor(two);
    two.subjects.reverse();
    expect(check(two, one)).toEqual(a);
    two.subjects[0].episodeCount++;
    two.actionFacts = factsFor(two);
    expect(check(two, one)).not.toEqual(a);
    expect(() => check(one, one)).toThrow();
});

test('waits, uncertain writes, investigation, escalation and known ownership outrank eligibility', () => {
    const x = issue();
    for (const change of [{ state: 'dismissed' }, { state: 'recurred' }, { state: 'needs-joe' }, { state: 'fixing' },
        { research: { eligible: false } }, { repair: { issue: { number: 42 } } },
        { subjects: [{ ...subject(), unsettledEffect: true }] }, { subjects: [{ ...subject(), expected: 'hold' }] },
        { subjects: [{ ...subject(), carried: { status: 'unknown' } }] }])
        expect(check({ ...x, ...change }).selected).toBeNull();
    expect(check({ ...x, cause: { ...x.cause, author: 'model' } }).rows[0].owner).toBe('Ellis');
    expect(checkIncidents([x], new Set(), new Map()).selected).toBeNull();
    expect(checkIncidents([x], new Set(['alpha']), new Map([[x.id, 'Claude']])).rows[0]).toMatchObject({ candidate: false, owner: 'Claude' });
});

test('an open project pause defers other incidents for that project until it clears', () => {
    const stop = issue();
    const alphaPause = { ...subject(), kind: 'project', id: 'alpha', expected: 'pause' };
    const pause: ObservedIncident = { ...issue(), id: 'inc-' + '3'.repeat(16),
        subjects: [alphaPause, { ...alphaPause, projectId: 'gamma', id: 'gamma' }] };
    const unrelated: ObservedIncident = { ...issue(), id: 'inc-' + '4'.repeat(16),
        subjects: [{ ...subject(), projectId: 'beta' }] };
    unrelated.actionFacts = factsFor(unrelated);
    const fresh = new Set(['alpha', 'beta', 'gamma']), owners = new Map();

    expect(check(stop).selected).toBe(stop.id);
    const paused = checkIncidents([stop, pause], fresh, owners);
    expect(paused.selected).toBeNull();
    expect(paused.rows.find(row => row.id === stop.id)).toMatchObject({ candidate: false, reason: 'project paused' });
    expect(checkIncidents([stop, pause, unrelated], fresh, owners).selected).toBe(unrelated.id);

    pause.subjects[0].status = 'cleared';
    expect(checkIncidents([stop, pause], fresh, owners).selected).toBe(stop.id);
});

test('the same open subject in two incidents makes both copies ineligible', () => {
    const original = issue();
    const duplicate: ObservedIncident = { ...issue(), id: 'inc-' + '3'.repeat(16), fingerprint: '4'.repeat(64),
        subjects: [{ ...subject(), episode: 'second', episodeCount: 2 }] };
    duplicate.actionFacts = factsFor(duplicate);
    const fresh = new Set(['alpha']), owners = new Map([[original.id, 'Claude']]);

    const ambiguous = check(original, duplicate);
    expect(ambiguous.selected).toBeNull();
    for (const row of ambiguous.rows) expect(row).toMatchObject({ candidate: false, reason: 'ambiguous open subject' });
    expect(checkIncidents([original, duplicate], fresh, owners)).toMatchObject({ selected: null,
        rows: [{ id: original.id, candidate: false, owner: 'Claude' }, { id: duplicate.id, candidate: false }] });

    original.subjects[0].expected = 'hold';
    expect(check(original, duplicate).selected).toBeNull();
    original.subjects[0].status = 'cleared';
    original.subjects.push({ ...subject(), id: 'held-stop', expected: 'hold' });
    expect(check(original, duplicate).selected).toBe(duplicate.id);
});
