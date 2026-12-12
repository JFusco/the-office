import { expect, test } from 'vitest';
import { bindEvent, currentCase, repairCase, startEvent } from '../../../server/overlord/repair-case';
import { later } from '../incidents/incident-fixture';
import { admission, fixing } from './repair-fixture';

test('duplicate observations do not change the repair and the original event can be replayed', () => {
    const { incident, claim, now } = admission();
    const event = startEvent(incident, 38);
    incident.lastObservedAt = now.toISOString();
    expect(startEvent(incident, 38)).toEqual(event);
    expect(currentCase(incident, claim, 38, now)).toBe(true);
    incident.subjects[0].head = 'changed';
    expect(repairCase(incident).key).not.toBe(claim);
    expect(currentCase(incident, claim, 38, now)).toBe(false);
});

test('the original owner and unexpired wait must still cover the same work', () => {
    const { incident, claim, now } = fixing();
    expect(currentCase(incident, claim, 38, now)).toBe(true);
    expect(currentCase(incident, claim, 38, later(48 * 60))).toBe(false);
    expect(currentCase(incident, claim, 39, now)).toBe(false);
    incident.subjects[0].episodeCount++;
    expect(currentCase(incident, claim, 38, now)).toBe(false);
});

test('every subject requires a current route and boundary or an explicit reason', () => {
    const { incident } = fixing(), merge = 'd'.repeat(40);
    const [record] = incident.repair!.subjects;
    const route = { action: 'reconcile-review', expectedStage: 'review', payload: { key: 'GH-1' } };
    const binding = { ...record, disposition: 'route' as const, route, boundary: { kind: 'stage-left' as const, stage: 'review' } };
    expect(bindEvent(incident, merge, [binding])).toMatchObject({ kind: 'fix-bound', reference: merge });
    expect(bindEvent(incident, merge, [])).toBeNull();
    expect(bindEvent(incident, merge, [{ ...record, disposition: 'undeclared-boundary', route, reason: 'unknown' }])).toBeNull();
    expect(bindEvent(incident, merge, [{ ...binding, route: { ...route, action: 'arbitrary' } }])).toBeNull();
    expect(bindEvent(incident, merge, [{ ...record, disposition: 'no-route', reason: 'Requires operator' }])).toBeTruthy();
});

test.each([
    { kind: 'checkpoint', id: 'cp-1', stage: 'checkpoint', action: 'reconcile-native-checkpoint', key: 'cp-1', canLeaveStage: false },
    { kind: 'intake', id: 'review-1', stage: 'assignment-review', action: 'review-assignment', key: 'GH-1', canLeaveStage: true },
] as const)('the $action route requires a boundary its outcome reader can judge', ({ kind, id, stage, action, key, canLeaveStage }) => {
    const { incident } = fixing(admission({ kind, id, stage })), merge = 'd'.repeat(40);
    const [record] = incident.repair!.subjects;
    const binding = { ...record, disposition: 'route' as const, route: { action, expectedStage: stage, payload: { key } } };
    expect(bindEvent(incident, merge, [{ ...binding, boundary: { kind: 'record-settled' } }])).toMatchObject({ kind: 'fix-bound' });
    expect(bindEvent(incident, merge, [{ ...binding, boundary: { kind: 'stage-result-passed', stage } }])).toBeNull();
    const leaving = bindEvent(incident, merge, [{ ...binding, boundary: { kind: 'stage-left', stage } }]);
    if (canLeaveStage) expect(leaving).toMatchObject({ kind: 'fix-bound' });
    else expect(leaving).toBeNull();
});
