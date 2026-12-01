import { describe, expect, test } from 'vitest';
import { cmsAggregateLeaves } from '../../../../server/maintenance/verification/cms-aggregate';
import { check, expectedCi, expectedPush, fixturePolicy } from './cms-aggregate-support';

describe('the exact CMS aggregate graph', () => {
    test('binds ordered CI and nested push leaves and keeps separate release/pack commands', () => {
        const ci = fixturePolicy('verify:ci');
        ci.checks.unshift({ ...check('release:preflight'), id: 'separate-release' });
        ci.checks.push(check('test:packed'));
        const leaves = [...cmsAggregateLeaves(ci).values()];
        expect(leaves.map(leaf => leaf.script)).toEqual(expectedCi);
        expect(leaves.map(leaf => leaf.parents)).toEqual([
            ['verify:ci'], ['verify:ci'], ...expectedPush.map(() => ['verify:ci', 'verify:push']),
        ]);
        expect([...cmsAggregateLeaves(fixturePolicy('verify:push')).values()].map(leaf => leaf.script)).toEqual(expectedPush);
        ci.checks.splice(3, 0, check('other'));
        expect(() => cmsAggregateLeaves(ci)).toThrow(/contiguous/);
    });

    test('refuses raw parents, misordered invocations, unsupported artifacts and mapping on a sibling', () => {
        const raw = fixturePolicy('verify:ci');
        raw.cmsAggregate = undefined;
        raw.checks.push(check('verify:ci'));
        expect(() => cmsAggregateLeaves(raw)).toThrow(/declared decomposed/);
        const reversed = fixturePolicy('verify:ci');
        reversed.checks[0].args[2] = 'test';
        expect(() => cmsAggregateLeaves(reversed)).toThrow(/authored graph/);
        const mappedSibling = fixturePolicy('verify:ci');
        mappedSibling.checks[0].rollupMap = mappedSibling.checks.find(s => s.id === 'types-build')!.rollupMap;
        expect(() => cmsAggregateLeaves(mappedSibling)).toThrow(/authored graph/);
        const missing = fixturePolicy('verify:ci');
        missing.baselineFiles = missing.baselineFiles.filter(pin => pin.path !== 'tsconfig.json');
        expect(() => cmsAggregateLeaves(missing)).toThrow(/exact baseline/);
    });
});
