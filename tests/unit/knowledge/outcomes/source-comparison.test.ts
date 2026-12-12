import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import type { WorkTime } from '../../../../src/shared';
import { lessonPurpose, selectLessons } from '../../../../server/knowledge/lesson-selection';
import { checkSourceComparison, observeSourceComparison } from '../../../../server/knowledge/outcomes/source-comparison';
import { verifyDocument } from '../../../../server/maintenance/source-comparison';
import { baselineLinksMatch, type CheckedSourceIssue } from '../../../../server/maintenance/source-review-evidence';
import { sha } from '../../../../server/store/readback-evidence';
import { knowledgeStore, learningLesson, maintenanceResult, maintenanceRun } from '../knowledge-fixture';

function fixture(changed = false, source = 'https://example.test/document') {
    const locators = { section: ['access.key', 'access.name'] };
    function version(passage: string, suffix: string) {
        const text = '😀' + passage + suffix;
        const document = { sha256: sha(text), representation: sha('<div>' + text + '</div>'), links: [], linkAssociations: [],
            passages: { section: { ids: locators.section, start: 1, end: 1 + passage.length, sha256: sha(passage) } } };
        const version = { ...document, edition: null };
        const verified = verifyDocument(version, locators, { document, text });
        return { version, text: verified.section };
    }
    const before = version('retained', 'first'), after = version(changed ? 'modified' : 'retained', 'second');
    const reviewedDigest = before.version.sha256, observedDigest = after.version.sha256;
    const origin = { run: 1, attempt: 1, revision: 'a'.repeat(40) };
    const accepted = { document: before.version, locators, origin };
    const scan = { ...origin, run: 2, artifact: 9, sha256: sha('archive') };
    const evidence: CheckedSourceIssue = {
        issue: 42, node: 'node', source, marker: 'scan', id: sha('id'), bodyHash: sha('body'), locators, accepted,
        scan, originalRun: 2, originalScan: scan, ineligible: null, baselineIneligible: null, retrievalFailure: false,
        observation: { mode: 'full', row: { reviewed: accepted, observed: after.version, expectedLinks: null,
            observation: { status: 'changed', url: source, baseline: reviewedDigest, sha256: observedDigest, locators } } },
        comparison: { reviewed: { ...before.version, proof: 'sealed-capture' }, observed: { ...after.version, proof: 'sealed-capture' },
            scopes: [{ fragment: 'section', ids: locators.section, reviewed: before.text, observed: after.text, changed }], links: null, gaps: [] },
    };
    const claim = { disposition: 'baseline-update', affected: locators, evidenceId: evidence.id, noImpact: { reviewedDigest, observedDigest } };
    return { evidence, claim };
}

test('the independent comparison checks both reproduced endpoints and the complete affected set', () => {
    const { evidence, claim } = fixture();
    expect(checkSourceComparison(evidence, claim, true).result).toBe('confirmed');
    expect(checkSourceComparison(evidence, { ...claim, affected: { section: ['access.key'] } }, true).result).toBe('contradicted');
    expect(checkSourceComparison(evidence, { ...claim, noImpact: { ...claim.noImpact, observedDigest: sha('other') } }, true).result).toBe('contradicted');
    expect(checkSourceComparison(evidence, { ...claim, evidenceId: 'unrelated' }, true).result).toBe('unknown');
    evidence.comparison.scopes[0].observed = 'unverified';
    expect(checkSourceComparison(evidence, claim, true).result).toBe('unknown');
    const changed = fixture(true);
    expect(checkSourceComparison(changed.evidence, changed.claim, true).result).toBe('contradicted');
    changed.evidence.comparison.reviewed = null;
    expect(checkSourceComparison(changed.evidence, changed.claim, true).result).toBe('unknown');
});

test('required APG link evidence distinguishes missing proof from a recorded change', () => {
    const source = 'https://www.w3.org/WAI/ARIA/apg/patterns/';
    const { evidence, claim } = fixture(false, source);
    const check = () => checkSourceComparison(evidence, claim, baselineLinksMatch(source, evidence.comparison)).result;
    expect(check()).toBe('unknown');
    expect(checkSourceComparison(evidence, { ...claim, affected: {} }, false).result).toBe('contradicted');
    const destinations = [source + 'fixture/'];
    evidence.comparison.links = { reviewed: destinations, observed: destinations, expected: destinations, associationsChanged: true };
    expect(check()).toBe('contradicted');
    evidence.comparison.links.associationsChanged = false;
    expect(check()).toBe('confirmed');
});

test('requires a matching saved worker result and keeps source review isolated from ordinary maintenance', () => {
    const f = knowledgeStore(), { store } = f;
    try {
        const { evidence, claim } = fixture();
        const k = store.state.knowledge!;
        k.enabled = true;
        k.lessons = [learningLesson('general', { stages: ['any'] })];
        const stage = 'source-review', assessment = { ...maintenanceResult(), findings: [claim] };
        const run = maintenanceRun({ sourceComparison: { gaps: [], sha256: sha('packet') },
            steps: [{ stage, role: 'pm', at: '', result: assessment }] });
        const id = randomUUID(), provider = 'synthetic', session = randomUUID(), now = store.clock.now().toISOString();
        const root = resolve(store.dataRoot, 'sessions', id);
        mkdirSync(root, { recursive: true });
        const save = (name: string, value: unknown) => writeFileSync(resolve(root, name), JSON.stringify(value));
        store.state.workLog = [{ id, provider, role: 'pm', stage, requestId: run.id, sessionId: session,
            endedAt: now, status: 'completed', executionStatus: 'completed' } as WorkTime];
        const saved = { result: assessment, provider, session };
        save('result.json', saved);
        save('execution-completion.json', { session, provider, workerId: id, resultSha256: sha(JSON.stringify(saved)) });
        const assignment = (projectId: string) => save('assignment.json', { id, role: 'pm', stage, claimId: null,
            work: { kind: 'maintenance', id: run.id, projectId }, scope: { repository: store.project.repository } });
        const observe = () => observeSourceComparison(store, run, assessment, [{ evidence, claim, linksMatch: true }]);
        assignment('foreign');
        observe();
        expect(k.observedActions).toBeUndefined();
        assignment(store.project.id);
        observe();
        observe();
        expect(k.observedActions).toMatchObject([{ subject: { kind: 'maintenance', id: run.id }, result: 'confirmed', offered: false, cited: false }]);
        expect(selectLessons(store, { stage }).selected).toHaveLength(1);
        expect(lessonPurpose(stage)).toBeUndefined();
        expect(selectLessons(store, { stage: 'follow-up' }).selected.map(ref => ref.id)).toEqual(['general']);
    } finally { f.close(); }
});
