import { afterEach, expect, test, vi } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vendorFixture } from '../../fixtures/cms-vendor';
import { claimedDelivery } from '../../fixtures/delivery-claim';
import { cleanupFakes, editDescription, HEAD } from '../delivery/support/fake-github';
import { admitReadyCards } from '../../../server/delivery/intake/admission';
import { publishCandidate } from '../../../server/delivery/publication/publish-pr';
import { bindMetadata } from '../../../server/delivery/publication/metadata-context';
import { staleOwnDescription } from '../../../server/delivery/publication/stale-own-description';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { Agents } from '../../../server/workers/agents';
import type { command } from '../../../server/workers/process';
import { nativeResult } from '../workers/bound-writer/fixtures';
import { configureKnowledge } from '../../../server/knowledge/lesson-commands';
import { knowledgeSnapshot } from '../../../server/knowledge/knowledge-snapshot';
import { learningDigest } from '../../../server/knowledge/learning-events';
afterEach(cleanupFakes);

test('weekly handoff reaches one ordinary delivery, whose description remains bound to its original commit', async () => {
    const f = vendorFixture(), state = f.store.state.coordination!;
    const ctx = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
    f.state.cards.length = 0;
    const poll = () => {
        const card = f.state.cards.find(row => row.kind === 'Issue' && row.number === 5);
        const lane = f.state.lanes.find(row => row.id === card?.status);
        if (lane) admitReadyCards(ctx, f.delivery, [{ ...f.store.state.tickets[0], key: 'GH-5', pickupStatus: lane.name }], new Date());
    };
    f.hooks.afterPost = () => { poll(); expect(f.delivery.jobs).toHaveLength(0); };
    configureKnowledge(f.store, { enabled: true, improvementsEnabled: false });
    f.store.state.maintenance!.runs = [];
    const vendorResult = { ...f.review, approach: null, checks: [] };
    const executeWorker = vi.fn<typeof command>(async (program, args, options) => {
        if (program !== 'codex' || args[0] !== 'exec') throw new Error('Expected an isolated Codex worker');
        const prompt = String(options?.input);
        const result = prompt.includes('CMS maintenance · vendor-review')
            ? { ...vendorResult, sourceCoverageReport: null }
            : { ...vendorResult, findings: undefined, summary: 'Ordinary follow-up' };
        return nativeResult(result, options);
    });
    const maintenance = new GitHubMaintenance(f.store, new Agents(f.store, executeWorker), f.execute);
    const run = maintenance.request(false, new Date('2026-11-30T21:00:00.000Z'));
    for (let stage = 0; stage < 3; stage++) await maintenance.pump(run.id);
    expect(executeWorker).toHaveBeenCalledTimes(2);
    expect(run.cmsSourceCoverageMode).toEqual({ version: 1, origin: 'manual' });
    expect(run.error).toBe('');
    expect(run.status).toBe('completed');
    const raw = run.steps.find(step => step.stage === 'vendor-review')!.result;
    expect(raw.sourceCoverageReport).toBeNull();
    const { sourceCoverageReport: _report, ...learningResult } = raw;
    const learning = knowledgeSnapshot(f.store.project.id, f.store.state.knowledge)?.pending
        .flatMap(item => item.opportunities ?? []).find(item => item.stage === 'vendor-review');
    expect(learning?.digest).toBe(learningDigest({ disposition: 'accepted', ...learningResult }));
    expect(learning?.evidence[0].detail).toContain(f.review.findings[0].passage);
    expect(learning?.evidence[0].detail).not.toContain('sourceCoverageReport');
    expect(f.store.state.maintenance!.ledger).toContain(f.issueUrl);
    expect(f.state.prs).toEqual([]);
    expect(f.state.cards).toEqual([expect.objectContaining({ number: 5, status: 'ready' })]);
    poll(); poll();
    expect(f.delivery.jobs).toHaveLength(1);
    const admitted = f.delivery.jobs[0];
    const job = f.candidate({ stage: 'draft' });
    expect(job.id).toBe(admitted.id);
    const root = f.artifactRoot(job);
    writeFileSync(resolve(root, 'pr.json'), JSON.stringify({ title: 'docs(cms): describe limits', body: '## Summary\nField limits.\n## Linked issue\nCloses #5\n' }));
    const publication = await claimedDelivery(f.store, job, () => publishCandidate(f.store, f.execute, f.delivery.jobs, job, root));
    expect(publication).toMatchObject({ created: true, pushed: true });
    const pr = f.state.prs[0];
    job.head = f.state.local.head = pr.head.sha = 'c'.repeat(40);
    job.pr = pr.number;
    job.prUrl = pr.html_url;
    job.stage = 'lead-pr';
    f.store.state.coordination!.enabled = true;
    writeFileSync(resolve(job.worktree, 'package.json'), JSON.stringify({ packageManager: 'pnpm@10.34.9' }));
    f.delivery.execute = async (program, args, opts) => program === 'pnpm' && args[0] === '--version' ? '10.34.9' : f.execute(program, args, opts);
    const decide = () => claimedDelivery(f.store, job, () => staleOwnDescription(f.delivery, job, [],
        bindMetadata(f.delivery, job, pr, ['pr-metadata'], 'lead-pr'), pr));
    expect(await decide()).toMatchObject({ stale: true, proof: { head: HEAD, source: { kind: 'effect' } } });
    editDescription(pr, 'A maintainer edited this description.');
    expect(await decide()).toMatchObject({ stale: false });
});

test('a model-suggested issue number must match the finding even when delivery owns that number', async () => {
    const f = vendorFixture();
    f.review.findings = [{ ...f.review.findings[0], issue: 5 }];
    f.delivery.enqueue('GH-5');
    f.state.issue.body = 'Unrelated request with separate evidence.';
    f.run.status = 'queued';
    await f.maintenance.pump(f.run.id);
    expect(f.store.state.maintenance!.ledger).toContain('Ambiguous CMS issue match');
    expect(f.posts()).toBe(0);
    expect(f.delivery.jobs).toHaveLength(1);
});

test('an unidentified legacy writer prevents creation and retains the pending finding for read-back', async () => {
    const f = vendorFixture();
    f.store.state.maintenance!.runs.push({ ...f.run, id: 'legacy', stage: 'proposal', issueHandoff: undefined, status: 'blocked', steps: [] });
    f.run.status = 'queued';
    await f.maintenance.pump(f.run.id);
    expect(f.run.error).toContain('legacy still has an unidentified issue');
    expect(f.run.issueHandoff?.next).toBe(0);
    expect(f.posts()).toBe(0);
});

test('a resumed handoff preserves a Backlog card even when its own add receipt exists', async () => {
    const f = vendorFixture();
    f.state.cards.length = 0;
    f.run.status = 'queued';
    await f.maintenance.pump(f.run.id);
    expect(f.state.cards[0].status).toBe('ready');
    const writes = f.state.mutations.length;
    f.state.cards[0].status = 'backlog';
    f.run.issueHandoff = { next: 0, pending: 5 };
    f.run.status = 'queued';
    await f.maintenance.pump(f.run.id);
    expect(f.run.status).toBe('completed');
    expect(f.state.cards[0].status).toBe('backlog');
    expect(f.state.mutations).toHaveLength(writes);
});
