import { expect, test } from 'vitest';
import { actionFacts } from '../../../server/incidents/action-facts';
import {
    displayBinding, displayIncident, displaySpecs, DISPLAY_PROJECT, DISPLAY_STAGE, DISPLAY_SUBJECT,
} from '../../../server/incidents/display-check';
import { routeFault } from '../../../server/incidents/repair/resume-routes';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { syncIncidents } from '../../../server/incidents/sync-incidents';
import { check, displayOffice, merge, source } from './display-fixture';
import { AT, office } from './incident-fixture';

test('the one Office-wide subject needs a fresh reproduction, never a project or a ticket', () => {
    const { ledger, sync } = displayOffice();
    sync(); sync(null); sync(check(merge, true));
    expect(ledger.list()).toEqual([]);
    syncIncidents(ledger, { ...office(), display: check(), unreadable: [{ projectId: DISPLAY_PROJECT, error: 'conflict' }] }, AT, undefined, () => {});
    expect(ledger.list()).toEqual([]);
    const [i] = sync(check()).incidents;
    expect(displayIncident(i, source)).toBe(true);
    expect(i.research.eligible).toBe(true);
    const subject = repairSubject(i.subjects[0]), stores = new Map();
    expect(subject.subject).toBe(DISPLAY_SUBJECT);
    expect(actionFacts(i, stores, AT, check())).toEqual([{ ...subject, revision: 1, projectId: DISPLAY_PROJECT, basis: 'current', harper: false }]);
    for (const reading of [null, check(merge), check(merge, true)])
        expect(actionFacts(i, stores, AT, reading)[0].basis).toBe('unknown');
    for (const reading of [check(), null, undefined]) expect(sync(reading, 1)).toEqual({ events: [], incidents: [] });
    const [later] = sync(check(merge), 2).incidents;
    expect(later.id).toBe(i.id);
    expect(displayIncident(later, merge)).toBe(true);
    expect(later.subjects[0].episodeCount).toBe(2);
    expect(repairSubject(later.subjects[0])).not.toEqual(subject);
});

test('a lookalike signal and any other actionable record are ineligible', () => {
    const [i] = displayOffice().sync(check()).incidents, [s] = i.subjects;
    for (const invalid of [
        { ...i, fingerprint: 'd'.repeat(64) }, { ...i, id: 'inc-' + '0'.repeat(16) },
        { ...i, cause: { ...i.cause, text: 'similar' } }, { ...i, subjects: [s, s] },
        ...[{ stage: 'delivery' }, { projectId: 'project' }, { episode: 'b'.repeat(64) }, { head: merge },
            { unsettledEffect: true }, { evidence: '' }, { lastWorker: 'w' }, { kind: 'delivery' },
            { stop: { kind: 'test', at: AT.toISOString() } }, { episodes: [] }].map(change => ({ ...i, subjects: [{ ...s, ...change }] })),
    ]) expect(displayIncident(invalid)).toBe(false);
    const { route } = displayBinding(repairSubject(s));
    const subject = { subject: DISPLAY_SUBJECT, stage: DISPLAY_STAGE, provider: 'office' };
    expect(routeFault(route, subject)).toBeNull();
    for (const changes of [{ subject: 'other/display-check/' + s.id }, { stage: 'other' }, { stage: null }, { provider: 'github' }])
        expect(routeFault(route, { ...subject, ...changes })).toBeTruthy();
    for (const payload of [{ key: 'other' }, { key: s.id, head: source }])
        expect(routeFault({ ...route, payload }, subject)).toBeTruthy();
});

test('switching to another failing or passing probe holds the earlier observation without borrowing freshness', () => {
    const { sync, ledger } = displayOffice();
    const [a, b] = displaySpecs.slice(1);
    const first = { ...check(), probe: a.probe, selector: a.before };
    const second = { ...check(), probe: b.probe, selector: b.before };
    const [one] = sync(first).incidents;
    const [two] = sync(second, 1).incidents;
    expect(one.id).not.toBe(two.id);
    expect(ledger.get(one.id)).toEqual(one);
    expect(actionFacts(one, new Map(), AT, first)[0].basis).toBe('current');
    expect(actionFacts(one, new Map(), AT, second)[0].basis).toBe('unknown');
    expect(actionFacts(two, new Map(), AT, first)[0].basis).toBe('unknown');
    sync({ ...check(merge, true), probe: b.probe, selector: b.after }, 2);
    expect(ledger.get(two.id)?.subjects[0].status).toBe('cleared');
    expect(ledger.get(one.id)).toEqual(one);
});
