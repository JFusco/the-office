import { expect, test } from 'vitest';
import { conflictFindingClassification, conflictOnlyAssessment } from '../../../../server/delivery/repairs/conflict-assessment';
import * as repair from '../../../../server/delivery/repairs/conflict-repair';
import type { Evidence, Finding, StageResult } from '../../../../src/shared';
import { passingResult } from '../support/marker-records';

const commit = 'a'.repeat(40);
const finding = (id: string): Finding => ({
    id, status: 'open', attempts: 0, summary: 'Conflict', expected: 'Clean merge', actual: 'Conflicting changes',
});
const evidence: Evidence = {
    id: 'proof', kind: 'review', summary: 'Merge conflict', commit, path: '', url: 'https://example.org/proof',
    environment: 'review', observedAt: '2026-12-31T00:00:00Z',
};
const typed = (overrides: Partial<StageResult> = {}) => passingResult(commit, {
    outcome: 'blocked', findings: [finding('integration')], evidence: [evidence],
    resolution: { kind: 'conflict-repair', findingIds: ['integration'], evidenceIds: ['proof'] },
    ...overrides,
});

test('repair and publication recovery share the same classification', () => {
    expect(repair.conflictFindingClassification).toBe(conflictFindingClassification);
    expect(repair.conflictOnlyAssessment).toBe(conflictOnlyAssessment);
});

test.each(['merge-conflicts', 'main-integration-conflict'])('a published %s can classify without granting repair', id => {
    const result = passingResult(commit, { findings: [finding(id)] });
    expect(conflictFindingClassification(result)).toBe(true);
    expect(conflictOnlyAssessment(result)).toBe(false);
    result.resolution = { kind: 'source-repair', findingIds: [id], evidenceIds: [] };
    result.outcome = 'failed';
    expect(conflictOnlyAssessment(result)).toBe(true);
    result.resolution.kind = 'conflict-repair';
    expect(conflictFindingClassification(result)).toBe(false);
});

test('a legacy assessment accepts only unique open conflicts', () => {
    const legacy = finding('merge-conflicts');
    for (const findings of [[], [legacy, legacy], [legacy, finding('source')]]) {
        expect(conflictFindingClassification(passingResult(commit, { findings }))).toBe(false);
    }
});

test('typed findings require exact evidence at the assessed commit', () => {
    expect(conflictOnlyAssessment(typed())).toBe(true);
    expect(conflictOnlyAssessment(typed({ evidence: [{ ...evidence, url: '', path: 'review.json' }] }))).toBe(true);
    for (const items of [[], [evidence, evidence], [{ ...evidence, id: 'other' }], [{ ...evidence, commit: 'other' }],
        [{ ...evidence, url: 'https://user@example.org' }], [{ ...evidence, url: 'http://example.org' }]]) {
        expect(conflictFindingClassification(typed({ evidence: items }))).toBe(false);
    }
    expect(conflictFindingClassification(typed({ findings: [finding('other')] }))).toBe(false);
});

test('paid runs, prerequisites and uncertain writes veto even an exact assessment', () => {
    expect(conflictOnlyAssessment(typed({ paidRuns: 1 }))).toBe(false);
    expect(conflictOnlyAssessment(typed({ prerequisites: [{
        target: { projectId: 'test', kind: 'issue', id: 'dependency' }, condition: 'issue-closed',
        evidence: 'Still open', observedAt: evidence.observedAt,
    }] }))).toBe(false);
    const read = { id: 'pr', action: 'read PR', target: 'PR', verified: false, uncertain: false, detail: '' };
    expect(conflictOnlyAssessment(typed({ receipts: [read] }))).toBe(true);
    expect(conflictOnlyAssessment(typed({ receipts: [{ ...read, uncertain: true }] }))).toBe(false);
    expect(conflictOnlyAssessment(typed({ receipts: [{ ...read, action: 'publish PR' }] }))).toBe(false);
});
