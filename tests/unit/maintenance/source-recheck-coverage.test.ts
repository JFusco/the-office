import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { buildSourcePacket, savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { writeComparisonPacket } from '../../../server/maintenance/source-comparison-packet';
import { recoverSourceScan } from '../../../server/maintenance/recover-source-scan';
import { sourceRechecked } from '../../../server/maintenance/source-recheck';
import { sourceRecheckFixture } from './source-recheck-fixture';

async function knownGap() {
    const fixture = sourceRecheckFixture();
    const { store, repo, runs, provider, execute } = fixture;
    const id = 'prior-comparison', root = join(repo, 'runs', id);
    mkdirSync(root, { recursive: true });
    provider.gap = true;
    const { sourceComparison, input } = await buildSourcePacket(store, { id }, root, execute, Date.now());
    const item = input.observations[0];
    const finding = { issue: item.issue, source: item.source, marker: item.marker, evidenceId: item.id, disposition: 'leave-unchanged' };
    const passed = { outcome: 'passed' as const, summary: '', ledger: '', receipts: [], candidates: [], blocker: '' };
    const review = { ...passed, findings: [finding] };
    const at = new Date(Date.now() - 7 * 86400000).toISOString();
    runs.push({ id, requestedAt: at, startedAt: at, endedAt: at, status: 'completed', stage: 'complete',
        weekly: false, error: '', sourceComparison, steps: [
            { at, role: 'pm', stage: 'source-review', result: review },
            { at, role: 'pm', stage: 'source-handoff', result: passed },
        ] });
    const prior = runs.at(-1)!;
    const packet = savedSourceEvidence(store, prior)!;
    const replace = () => {
        rmSync(input.path);
        sourceComparison.sha256 = writeComparisonPacket(root, packet).sha256;
    };
    store.save();
    return { ...fixture, prior, packet, replace, finding };
}

test('the exact prior leave-unchanged gap permits a transport proof only, visibly retaining the editorial gap', async () => {
    const { store, ids, runs, execute, prior } = await knownGap();
    const result = await recoverSourceScan(store, ids, () => true, execute);
    expect(result).toMatchObject({ state: 'verified', reason: expect.stringContaining('source review remains outstanding') });
    expect(runs[0].sourceRecheck?.gaps).toEqual([{ issue: 7, key: prior.sourceComparison!.gaps[0],
        priorRun: prior.id, priorSha256: prior.sourceComparison!.sha256 }]);
    expect(runs[0].status).toBe('blocked');
    expect(sourceRechecked(store.state, ids[0])).toBeTruthy();
    runs[0].sourceRecheck!.gaps[0].key = 'b'.repeat(64);
    expect(sourceRechecked(store.state, ids[0])).toBeUndefined();
});

test.each(['issue', 'origin', 'source', 'side', 'observed text', 'changed body', 'no handoff', 'citation', 'disposition', 'omitted issue'])(
    'a prior gap cannot cover a mismatch in %s', async field => {
        const { store, ids, runs, execute, prior, packet, replace, finding, provider } = await knownGap();
        const [row] = packet.issues;
        if (field === 'issue') row.node = 'another-issue';
        if (field === 'origin') row.scan!.attempt++;
        if (field === 'source') row.source += 'other';
        if (field === 'side') row.comparison.gaps[0].side = 'observed';
        if (field === 'observed text') row.comparison.scopes[0].observed = 'changed';
        if (field === 'changed body') row.bodyHash = 'd'.repeat(64);
        if (field === 'no handoff') prior.steps.pop();
        if (field === 'citation') finding.evidenceId = 'c'.repeat(64);
        if (field === 'disposition') finding.disposition = 'contract-change';
        if (field === 'omitted issue') provider.missing = true;
        replace();
        expect(await recoverSourceScan(store, ids, () => true, execute)).toMatchObject({ state: 'held' });
        expect(runs.some(run => run.sourceRecheck)).toBe(false);
    });
