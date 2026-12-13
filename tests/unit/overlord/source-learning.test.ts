import { randomUUID } from 'node:crypto';
import { expect, test } from 'vitest';
import { appendLearningFacts } from '../../../server/knowledge/learning-facts';
import { retrospectiveFacts } from '../../../server/knowledge/retrospective-facts';
import { findSubject } from '../../../server/knowledge/retrospective-subject';
import { recoverSourceScan } from '../../../server/maintenance/recover-source-scan';
import { recheckProof, sourceStop } from '../../../server/maintenance/source-recheck';
import { finishCases, reserveCases } from '../../../server/overlord/recovery-journal';
import { sourceLearning } from '../../../server/overlord/source-learning';
import { digest } from '../../../server/store/readback-evidence';
import { sourceRecheckFixture } from '../maintenance/source-recheck-fixture';

function setup() {
    const f = sourceRecheckFixture(), { store, runs, ids, latest } = f;
    store.state.knowledge!.enabled = true;
    const batch = ids.map(id => ({ id, route: 'source' as const, key: digest(id), evidence: digest(id),
        projectId: store.project.id, rows: [], incidents: [] }));
    const record = { packetId: randomUUID(), sha256: digest('packet'), latest, checkedAt: new Date().toISOString() };
    function bind(issues: number[], issueCount = 6) {
        const comparison = { ...record, issueCount, gaps: issues.map((issue, i) => ({
            issue, key: digest(i), priorRun: 'private/prior-run', priorSha256: digest('private evidence'),
        })) };
        for (const run of runs) run.sourceRecheck = { ...structuredClone(comparison),
            proof: recheckProof(sourceStop(store.state, run.id)!.key, comparison) };
    }
    const receipt = () => digest(runs.map(run => run.sourceRecheck?.proof));
    return { ...f, batch, record, bind, receipt };
}

test('the real synthetic provider read creates one accepted Harper packet and no repeated admission', async () => {
    const { store, ids, batch, execute } = setup();
    const release = 'f'.repeat(40);
    const reserved = reserveCases(store, batch, release);
    const read = await recoverSourceScan(store, ids, () => true, execute, result => { finishCases(store, reserved, result); });
    expect(read.state).toBe('verified');
    expect(reserveCases(store, batch, release)).toEqual([]);
    const knowledge = store.state.knowledge!;
    expect(knowledge.pending).toHaveLength(1);
    const [pending] = knowledge.pending;
    const subject = findSubject(store, pending.id)!;
    const packet = appendLearningFacts(retrospectiveFacts(store, subject, pending), pending);
    const excerpts = Object.values(packet.catalog).filter(entry => entry.ref.includes(':overlord-reconciliation:'));
    expect(excerpts).toHaveLength(1);
    const result = JSON.parse(excerpts[0].detail.split('\n').at(-1)!);
    expect(result).toMatchObject({ cases: 3, comparison: { issueCount: 1, baselineGapIssues: [], omittedGapIssues: 0,
        originalFailuresPreserved: true, sourceReview: expect.stringContaining('Outstanding') } });
    expect(excerpts[0].detail).not.toContain(store.dataRoot);
});

test('reports distinct missing baselines in the accepted excerpt without reading source files', () => {
    const { store, record, batch, bind, receipt } = setup();
    bind([7, 4, 7]);
    const comparison = sourceLearning(store.state, batch, receipt());
    expect(comparison).toMatchObject({ packetId: record.packetId, sha256: record.sha256, issueCount: 6,
        baselineGapIssues: [4, 7], omittedGapIssues: 0, scan: record.latest.run });
    expect(JSON.stringify(comparison)).not.toContain('private');
    bind(Array.from({ length: 30 }, (_, i) => Number.MAX_SAFE_INTEGER - i), 30);
    const bounded = sourceLearning(store.state, batch, receipt())!;
    expect(bounded.baselineGapIssues).toHaveLength(12);
    expect(bounded.omittedGapIssues).toBe(18);
    expect(JSON.stringify(bounded).length).toBeLessThan(950);
});

test.each(['missing', 'tampered', 'mixed', 'incomplete', 'duplicate', 'foreign', 'wrong-proof', 'impossible'] as const)(
    'withholds scope for %s evidence', fault => {
        const { store, batch, bind, runs, receipt } = setup();
        bind([7, 4], fault === 'impossible' ? 1 : 6);
        const prior = receipt();
        const last = runs[2];
        if (fault === 'missing') delete last.sourceRecheck;
        if (fault === 'tampered') last.sourceRecheck!.issueCount++;
        if (fault === 'mixed') {
            const changed = last.sourceRecheck!;
            changed.packetId = randomUUID();
            changed.proof = recheckProof(sourceStop(store.state, last.id)!.key, changed);
        }
        if (fault === 'incomplete') batch.pop();
        if (fault === 'duplicate') batch[1] = batch[0];
        if (fault === 'foreign') batch[0].projectId = 'another';
        expect(sourceLearning(store.state, batch, fault === 'mixed' ? receipt() : fault === 'wrong-proof' ? '' : prior)).toBeUndefined();
    });

test('a held comparison does not create a learning event', () => {
    const { store, batch } = setup();
    finishCases(store, reserveCases(store, batch, 'f'.repeat(40)), { state: 'held', reason: 'missing', proof: digest('read') });
    expect(store.state.knowledge!.pending).toEqual([]);
});
