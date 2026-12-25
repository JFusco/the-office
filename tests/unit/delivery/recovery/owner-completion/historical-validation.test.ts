import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { mergedIssue } from './merged-issue';
import { retireCompletedIssues } from '../../../../../server/delivery/recovery/owner-completion/observe';
import type { StageResult } from '../../../../../src/shared';

afterEach(cleanupFakes);
function parkedRepair() {
    const setup = mergedIssue('historical-validation'), { job } = setup;
    const sourceHead = 'b'.repeat(40), branch = 'codex/5-topic', worktree = '/retained';
    job.stage = 'validate';
    Object.assign(job, { branch, worktree, head: HEAD });
    job.parked = { stage: job.stage, reason: 'validation blocked', published: true, at: '2026-12-04T12:00:00Z' };
    job.repairCycle = { owner: 'developer', sourceHead, sourceStage: 'review', attempts: 1, phase: 'verify',
        pendingFindingIds: ['a'], findingAttempts: { a: 1 } };
    const step = (stage: string, outcome: StageResult['outcome'], commit: string, status: 'open' | 'fixed' | 'verified') => ({
        stage, result: { ...job.steps[0].result, branch, worktree, outcome, commit,
            findings: [{ id: 'a', summary: '', expected: '', actual: '', status, attempts: 1 }] },
    });
    job.steps.push(step('review', 'blocked', sourceHead, 'open'), step('update-base', 'passed', HEAD, 'fixed'),
        step('review', 'passed', HEAD, 'verified'), step('validate', 'blocked', HEAD, 'fixed'));
    return setup;
}

test('only a bound historical decision cancels and retains the full repair, refusal and checkout', async () => {
    const { f, job, decide, inspect, apply, pull } = parkedRepair();
    await retireCompletedIssues(f.delivery);
    await expect(decide(undefined)).rejects.toThrow('unpublished');
    const before = structuredClone(job), report = await inspect();
    expect(report).toMatchObject({ evidence: { resolution: 'historical-validation', closing: { pull: 7, branch: pull.headRefName } } });
    expect(job).toEqual(before);
    await expect(decide(report.confirmation)).rejects.toThrow();
    await apply(report.confirmation);
    expect(job.status).toBe('cancelled');
    expect(job.candidateCleanup).toBeUndefined();
    const saved = f.reopen().delivery.jobs[0];
    expect(saved.repairCycle).toEqual(before.repairCycle);
    expect(saved.parked).toEqual(before.parked);
    expect(JSON.parse(saved.steps.at(-1)!.result.receipts[0].detail)).toMatchObject({ prior: JSON.parse(JSON.stringify(before)), evidence: report.evidence });
    expect(f.state.mutations).toEqual([]);
});

test.each([
    ['repair', 'historical validation'],
    ['other head', 'historical validation'],
    ['missing finding', 'historical validation'],
    ['active request', 'unpublished delivery'],
    ['session', 'ownership is not clear'],
    ['different merge', 'Inspect the current'],
    ['different closing branch', 'Inspect the current'],
    ['not planned', 'must follow the stop'],
    ['pending card', 'historical validation'],
    ['uncertain write', 'unpublished delivery'],
    ['published', 'unpublished delivery'],
    ['stale park', 'Inspect the current'],
])(
    'retains the repair on %s', async (change, message) => {
        const { f, job, inspect, apply, pull, view } = parkedRepair();
        const { confirmation } = await inspect();
        if (change === 'repair') job.repairCycle!.phase = 'repair';
        if (change === 'other head') job.steps.at(-1)!.result.commit = 'c'.repeat(40);
        if (change === 'missing finding') job.steps.at(-2)!.result.findings = [];
        if (change === 'active request') job.parked!.continuationQueued = 'queued';
        if (change === 'session') view.ownership.status = 'uncertain';
        if (change === 'different merge') pull.mergeCommit.oid = 'c'.repeat(40);
        if (change === 'different closing branch') pull.headRefName = 'delivered/renamed';
        if (change === 'not planned') f.state.issue.state_reason = 'not_planned';
        if (change === 'pending card') job.stoppedCard = { id: 'c', stage: job.stage, reason: '', repository: '', phase: 'pending', stop: '' };
        if (change === 'uncertain write') job.parked!.unconfirmed = [{ write: 'status', error: 'unknown' }];
        if (change === 'published') job.pr = 2;
        if (change === 'stale park') job.parked!.reason = 'other';
        await expect(apply(confirmation)).rejects.toThrow(message);
        expect(job.status).toBe('blocked');
        expect(f.state.mutations).toEqual([]);
    });

test.each(['head', 'branch'])('refuses a closing pull request with the parked candidate %s', async field => {
    const { f, job, inspect, pull } = parkedRepair();
    if (field === 'head') pull.headRefOid = job.head;
    else pull.headRefName = job.branch;
    await expect(inspect()).rejects.toThrow('unrelated to the parked candidate');
    expect(job.status).toBe('blocked');
    expect(f.state.mutations).toEqual([]);
});

test('inspects a matching named repair scope with an unrelated advisory finding', async () => {
    const { f, job, inspect } = parkedRepair();
    const review = job.steps.at(-4)!.result;
    review.findings.push({ ...review.findings[0], id: 'b', advisory: true });
    review.resolution = { kind: 'source-repair', findingIds: ['a'], evidenceIds: [] };
    const before = structuredClone(job);
    expect(await inspect()).toHaveProperty('confirmation', expect.any(String));
    expect(job).toEqual(before);
    expect(f.state.mutations).toEqual([]);
});

test.each<[string, NonNullable<StageResult['resolution']>]>([
    ['a finding missing from the cycle', { kind: 'source-repair', findingIds: ['a', 'b'], evidenceIds: [] }],
    ['a different finding', { kind: 'source-repair', findingIds: ['b'], evidenceIds: [] }],
    ['a duplicate finding', { kind: 'source-repair', findingIds: ['a', 'a'], evidenceIds: [] }],
    ['a different resolution kind', { kind: 'scope', findingIds: ['a'], evidenceIds: [] }],
])(
    'refuses a recorded repair scope with %s', async (_change, resolution) => {
        const { f, job, inspect } = parkedRepair();
        const review = job.steps.at(-4)!.result;
        review.findings.push({ ...review.findings[0], id: 'b' });
        review.resolution = resolution;
        const before = structuredClone(job);
        await expect(inspect()).rejects.toThrow('historical validation');
        expect(job).toEqual(before);
        expect(f.state.mutations).toEqual([]);
    });
