import { expect, test } from 'vitest';
import {
    displayBinding, displayBySubject, displayFailure, displaySpec, displaySpecs, DISPLAY_PROBE,
    DISPLAY_PROJECT, knownDisplay,
} from '../../../server/incidents/display-check';
import { check, source } from './display-fixture';

test('each registered check has one unique subject, stage, selector, test and pair of file hashes', () => {
    expect(displaySpecs.map(s => s.probe)).toEqual([DISPLAY_PROBE, 'slack-activity-expiry-v1', 'build-observation-skew-v1']);
    for (const key of ['subject', 'stage', 'file', 'test'] as const)
        expect(new Set(displaySpecs.map(spec => spec[key])).size).toBe(displaySpecs.length);
    expect(new Set(displaySpecs.flatMap(s => [s.before, s.after])).size).toBe(2 * displaySpecs.length);
    for (const spec of displaySpecs) {
        expect(spec.subject).toBe(`${DISPLAY_PROJECT}/display-check/${spec.probe}`);
        expect(displaySpec(spec.probe)).toBe(spec);
        expect(displayBySubject(spec.subject)).toBe(spec);
        const observed = displayFailure(source, spec.probe);
        expect(observed.subject).toMatchObject({ head: source, id: spec.probe, stage: spec.stage });
        expect(observed.cause.text).toBe(spec.probe);
        expect(observed.evidence).toBe(spec.evidence);
        expect(observed.subject.episode).not.toEqual(displayFailure('c'.repeat(40), spec.probe).subject.episode);
        for (const other of displaySpecs) {
            expect(knownDisplay({ ...check(), selector: spec.before, probe: other.probe })).toBe(spec === other);
            expect(knownDisplay({ ...check(), selector: spec.after, result: 'passed', probe: other.probe })).toBe(spec === other);
        }
        expect(knownDisplay({ ...check(), selector: spec.before })).toBe(spec.probe === DISPLAY_PROBE);
        expect(knownDisplay({ ...check(), selector: spec.after, probe: spec.probe })).toBe(false);
    }
    expect(displayFailure(source).subject.episode).toBe('b0b899609b0fb8a5c39d02f03e0d828a6b639c8bedce2d8905011772d48ba051');
});

test('an explicit malformed probe cannot select the original pilot', () => {
    for (const probe of [undefined, null, '', 'constructor', '__proto__', DISPLAY_PROBE + ' ', [DISPLAY_PROBE]]) {
        expect(displaySpec(probe)).toBeUndefined();
        expect(knownDisplay({ ...check(), probe: probe as string })).toBe(false);
    }
    expect(() => displayFailure(source, 'unknown')).toThrow();
    expect(() => displayBinding({ subject: DISPLAY_PROJECT + '/display-check/unknown', digest: 'd'.repeat(64) })).toThrow();
});
