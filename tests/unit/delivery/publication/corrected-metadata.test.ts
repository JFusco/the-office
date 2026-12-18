import { expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { metadataFixture, addMetadataHumanInput } from '../../../fixtures/pr-metadata';
import { digest } from '../../../../server/store/readback-evidence';
import { CommandFailure } from '../../../../server/workers/process';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { queueCorrectedMetadata } from '../../../../server/delivery/publication/corrected-metadata';
import { metadataAppliesToHead, metadataAdmissionRefusal } from '../../../../server/delivery/publication/metadata-context';
import { harnessPrepare } from '../../../../server/delivery/publication/prepare-stage';
import * as stageResult from '../../../../server/delivery/harness/stage-result';
import { requireMetadataReview, acceptMetadataReview } from '../../../../server/delivery/publication/metadata-review';
import type { StageResult } from '../../../../src/shared';

function correction() {
    const f = metadataFixture(), { job, record, delivery, store, pr } = f;
    store.finishClaim(f.claim.id, 'completed');
    record.phase = 'assessment';
    job.status = 'blocked';
    const blocked: StageResult = { outcome: 'blocked', commit: job.head, prId: job.pr, branch: job.branch, worktree: job.worktree,
        summary: 'Metadata', blocker: 'Stale', paidRuns: 0, previewUrl: '', qaRunDir: '', receipts: [], evidence: [],
        findings: [{ id: 'pr-metadata', status: 'open', summary: 'Stale', expected: 'Current', actual: 'Old', attempts: 0 }] };
    job.steps.push({ stage: 'lead-pr', result: blocked });
    pr.body = 'Corrected by operator. Closes #5';
    const input = { jobId: job.id, repairId: record.id, contentSha256: digest({ title: pr.title, body: pr.body }), scopeSha256: record.scopeSha256! };
    const execute = delivery.execute;
    const lint = { rejected: true };
    delivery.execute = async (program, args, options) => {
        if (lint.rejected && program === 'pnpm' && options?.input === f.selected.body)
            throw new CommandFailure('pnpm exited 1: Pull request body does not match the repository contract:\n- Missing check', 'other', true);
        return execute(program, args, options);
    };
    const effect = (status: 'prepared' | 'uncertain') => store.putEffect({
        id: 'intent', operation: 'github-merge', target: job.prUrl, work: f.claim.work, attemptId: job.id, authorization: 'office-harness',
        status, createdAt: store.clock.now().toISOString(), dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: 1,
        expectedState: { head: job.head }, payload: { sha: job.head } });
    const queue = () => queueCorrectedMetadata(delivery, job.key, job.head, input);
    const run = async () => {
        const claim = store.claimWork(f.claim.work, 'correction', 'prepare-pr')!;
        job.status = 'working';
        try { return await withAssignment(claim, 'delivery', () => harnessPrepare(delivery, job, f.root, true)); }
        finally { store.finishClaim(claim.id, 'completed'); }
    };
    return { ...f, input, queue, run, lint, blocked, effect };
}

test('failed correction admission leaves the original job blocked', () => {
    const f = correction(), detail = f.job.detail;
    const begin = vi.spyOn(f.store.db, 'exec').mockImplementationOnce(sql => {
        expect(sql).toBe('BEGIN IMMEDIATE');
        throw new Error('database is busy');
    });
    try {
        expect(f.queue).toThrow('database is busy');
        expect(f.job.status).toBe('blocked');
        expect(f.job.detail).toBe(detail);
        expect(f.record.correction).toBeUndefined();
    } finally { begin.mockRestore(); }
    f.queue();
    expect(f.job.status).toBe('queued');
});

test('exact correction retains rejection, requires independent verdict and rechecks at merge', async () => {
    const f = correction(), { record, job, store, delivery } = f, original = structuredClone(record.assessment);
    f.queue();
    expect(job.status).toBe('queued');
    expect(f.queue).toThrow();
    const result = await f.run();
    expect(result?.outcome).toBe('passed');
    expect(record.phase).toBe('review');
    expect(record.assessment).toEqual(original);
    expect(f.writes.patches).toBe(0);
    job.steps.push({ stage: 'prepare-pr', result: result! });
    await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/independent/);
    job.stage = 'lead-pr';
    const claim = store.claimWork(f.claim.work, 'fresh', 'lead-pr')!;
    const review: StageResult = { ...f.blocked, outcome: 'passed', blocker: '', findings: [{ ...f.blocked.findings[0], status: 'verified' }] };
    const before = new Set(store.state.workLog!.map(w => w.id));
    f.nativeAssessment(review, { stage: 'github-lead-pr', claim });
    job.steps.push({ stage: 'lead-pr', result: review });
    await withAssignment(claim, 'delivery', () => acceptMetadataReview(delivery, job, review, before));
    store.finishClaim(claim.id, 'completed');
    job.stage = 'merge';
    const merge = store.claimWork(f.claim.work, 'merge', 'merge')!;
    await withAssignment(merge, 'delivery', async () => {
        await requireMetadataReview(delivery, job);
        delivery.jobs.push({ ...job, id: 'other' });
        await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/competing/);
        delivery.jobs.pop();
        f.effect('uncertain');
        await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/unsettled/);
        f.effect('prepared');
        job.mergeIntentId = 'intent';
        await requireMetadataReview(delivery, job);
        const title = f.pr.title;
        f.pr.title += ' edited';
        await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/content/);
        f.pr.title = title;
        const execute = delivery.execute;
        let edited = false;
        delivery.execute = async (program, args, options) => {
            if (!edited && program === 'gh' && args[0] === 'pr' && args[1] === 'view' && args.includes('closingIssuesReferences')) {
                f.pr.title += ' edited during link read';
                edited = true;
            }
            return execute(program, args, options);
        };
        await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/content/);
        expect(edited).toBe(true);
    });
    store.finishClaim(merge.id, 'completed');
    job.head = 'd'.repeat(40);
    expect(metadataAppliesToHead(store, job)).toBe(false);
    expect(metadataAdmissionRefusal(store, job)).toBeUndefined();
    delete record.review;
    expect(metadataAppliesToHead(store, job)).toBe(true);
});

test('an evidence write failure leaves the correction eligible for operator retry', async () => {
    const f = correction(), { job, record, store, delivery } = f;
    const original = structuredClone(record.assessment), steps = structuredClone(job.steps);
    job.reviewContext = { head: job.head, issueUpdatedAt: f.state.issue.updated_at, prUpdatedAt: '', baseSha: f.pr.base.sha, target: f.pr.base.ref, step: 0 };
    job.reviewInputSha256 = 'prior-review';
    job.lastPRFingerprint = 'prior-pr';
    const context = structuredClone(job.reviewContext);
    const result = vi.spyOn(stageResult, 'harnessStageResult').mockImplementationOnce(() => { throw new Error('Preparation evidence write failed'); });
    const model = vi.spyOn(f.engine.agents, 'run').mockRejectedValue(new Error('Unexpected model run'));
    try {
        f.queue();
        await claimedDelivery(store, job, () => delivery.step(job));
        expect(result).toHaveBeenCalledOnce();
        expect(job).toMatchObject({ status: 'blocked', stage: 'prepare-pr', reviewContext: context, reviewInputSha256: 'prior-review', lastPRFingerprint: 'prior-pr' });
        expect(job.detail).toContain('Preparation evidence write failed');
        expect(job.steps).toEqual(steps);
        expect(record.phase).toBe('assessment');
        expect(record.publishedAfterStep).toBeUndefined();
        expect(record.assessment).toEqual(original);
        f.queue();
        await claimedDelivery(store, job, () => delivery.step(job));
        expect(job).toMatchObject({ status: 'queued', stage: 'lead-pr' });
        expect(job.steps.slice(0, -1)).toEqual(steps);
        expect(job.steps.at(-1)).toMatchObject({ stage: 'prepare-pr', result: { outcome: 'passed' } });
        expect(record.phase).toBe('review');
        expect(record.publishedAfterStep).toBe(steps.length);
        expect(record.assessment).toEqual(original);
        expect(job.reviewContext).toBeUndefined();
        expect(job.reviewInputSha256).toBeUndefined();
        expect(job.lastPRFingerprint).toBeUndefined();
        expect(f.writes.patches).toBe(0);
        expect(f.state.calls.some(call => call.startsWith('gh pr ready '))).toBe(false);
        expect(model).not.toHaveBeenCalled();
        await expect(requireMetadataReview(delivery, job)).rejects.toThrow(/independent/);
    } finally { result.mockRestore(); model.mockRestore(); }
});

test('a failed Lead and title-only fix support read-only retry after a preparation interruption', async () => {
    const f = correction();
    f.blocked.outcome = 'failed';
    f.pr.body = f.record.binding.before.body;
    f.pr.title += ' corrected';
    f.input.contentSha256 = digest({ title: f.pr.title, body: f.pr.body });
    f.queue();
    f.job.steps.push({ stage: 'prepare-pr', result: (await f.run())! });
    f.job.status = 'blocked';
    expect((await f.run())?.outcome).toBe('passed');
    expect(f.writes.patches).toBe(0);
    expect(f.record.publishedAfterStep).toBe(1);
});

test('an archived park for this exact assessment is excluded', () => {
    const f = correction();
    const metadata = { step: 0, resultSha256: digest(f.blocked) };
    Object.assign(f.job, { releasedParks: [{ metadata }] });
    expect(f.queue).toThrow();
    metadata.step = 1;
    f.queue();
    expect(f.job.status).toBe('queued');
});

test('scope is read again after checking the native link', async () => {
    const f = correction(), execute = f.delivery.execute;
    f.queue();
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('graphql')) f.state.issue.title += ' edited';
        return execute(program, args, options);
    };
    await expect(f.run()).rejects.toThrow(/scope/);
    expect(f.record.phase).toBe('assessment');
});

test.each(['job','repair','before','hold','input','effect','finding'] as const)('refuses invalid admission %s', kind => {
    const f = correction();
    if (kind === 'job') f.input.jobId += 'x';
    if (kind === 'repair') f.input.repairId += 'x';
    if (kind === 'before') f.input.contentSha256 = f.record.binding.beforeSha256;
    if (kind === 'hold') f.store.state.paused = true;
    if (kind === 'input') addMetadataHumanInput(f);
    if (kind === 'effect') f.effect('uncertain');
    if (kind === 'finding') f.blocked.findings = [];
    expect(f.queue).toThrow();
    expect(f.job.status).toBe('blocked');
    expect(f.record.correction).toBeUndefined();
});

test.each(['head','scope','draft','content','link','lint','invalid'] as const)('never writes when %s changes', async kind => {
    const f = correction();
    if (kind === 'invalid') {
        f.pr.body = 'Closes #33';
        f.input.contentSha256 = digest({ title: f.pr.title, body: f.pr.body });
    }
    f.queue();
    if (kind === 'head') f.pr.head.sha = 'c'.repeat(40);
    if (kind === 'scope') f.state.issue.title += ' updated';
    if (kind === 'draft') f.pr.draft = true;
    if (kind === 'content') f.pr.body += ' edited';
    if (kind === 'link') f.links.more = true;
    if (kind === 'lint') f.lint.rejected = false;
    await expect(f.run()).rejects.toThrow();
    expect(f.writes.patches).toBe(0);
    expect(f.record.phase).toBe('assessment');
});
