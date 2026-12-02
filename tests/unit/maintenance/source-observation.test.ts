import { expect, test } from 'vitest';
import { missingSourceKey, observationMarker, sourceMarker } from '../../../server/maintenance/source-observation';

test('structural and legacy observations keep distinct issue identities', () => {
    const row = { url: 'https://www.w3.org/TR/example/', status: 'current' as const, sha256: 'a'.repeat(64),
        baseline: 'a'.repeat(64), locators: { first: ['demo.first'] }, structural_change: 'b'.repeat(64), missing_anchors: [] };
    const structural = observationMarker(row);
    expect(sourceMarker.test(structural)).toBe(true);
    expect(structural).toContain('official-source-v2:');
    expect(observationMarker({ ...row, status: 'changed' })).toContain('official-source:');
});

test('the shared missing side uses canonical scope and historical version independently of a scan identity', () => {
    const source = 'https://www.w3.org/TR/example/';
    const version = 'a'.repeat(64);
    const left = missingSourceKey(source, 'reviewed', version, { a: ['one'], b: ['two'] });
    expect(missingSourceKey(source, 'reviewed', version, { b: ['two'], a: ['one'] })).toBe(left);
    expect(missingSourceKey(source, 'observed', version, { a: ['one'], b: ['two'] })).not.toBe(left);
    expect(missingSourceKey(source, 'reviewed', version, { a: ['one'] })).not.toBe(left);
});

test('the same gap has the same key when contract IDs are reordered within one fragment', () => {
    const source = 'https://www.w3.org/TR/example/';
    const version = 'a'.repeat(64);
    const original = { scope: ['second', 'first'] };
    const key = missingSourceKey(source, 'reviewed', version, original);
    expect(missingSourceKey(source, 'reviewed', version, { scope: ['first', 'second'] })).toBe(key);
    expect(missingSourceKey(source, 'reviewed', version, { scope: ['first', 'third'] })).not.toBe(key);
    expect(original.scope).toEqual(['second', 'first']);
});
