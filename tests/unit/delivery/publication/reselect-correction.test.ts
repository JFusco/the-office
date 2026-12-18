import { expect, test } from 'vitest';
import { metadataFixture } from '../../../fixtures/pr-metadata';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { queueCorrectedMetadata } from '../../../../server/delivery/publication/corrected-metadata';
import { readMetadataScope } from '../../../../server/delivery/publication/metadata-provider';
import { harnessPrepare } from '../../../../server/delivery/publication/prepare-stage';
import { acceptMetadataReview, requireMetadataReview } from '../../../../server/delivery/publication/metadata-review';
import { digest } from '../../../../server/store/readback-evidence';
import type { StageResult } from '../../../../src/shared';

async function stopped() {
    const f = metadataFixture(), { job, pr, record, delivery, store } = f;
    store.finishClaim(f.claim.id, 'completed');
    pr.body = 'Corrected description. Closes #5';
    const prior = { jobId: job.id, repairId: record.id,
        contentSha256: digest({ title: pr.title, body: pr.body }), scopeSha256: record.scopeSha256! };
    Object.assign(record, { phase: 'review', correction: prior, publishedAfterStep: job.steps.length });
    const result: StageResult = { outcome: 'passed', commit: job.head, prId: job.pr, branch: job.branch, worktree: job.worktree,
        summary: 'Checked', blocker: '', paidRuns: 0, previewUrl: '', qaRunDir: '', receipts: [], evidence: [],
        findings: [{ id: 'pr-metadata', status: 'verified', summary: 'Checked', expected: 'Current', actual: 'Current', attempts: 0 }] };
    job.steps.push({ stage: 'prepare-pr', result });
    const assess = async () => {
        job.stage = 'lead-pr';
        const before = new Set(store.state.workLog!.map(w => w.id));
        await claimedDelivery(store, job, async () => {
            const claim = store.activeClaims().find(c => c.work.id === job.id)!;
            f.nativeAssessment(result, { stage: 'github-lead-pr', claim });
            job.steps.push({ stage: 'lead-pr', result: structuredClone(result) });
            await acceptMetadataReview(delivery, job, result, before);
        });
    };
    await assess();
    const execute = delivery.execute, comments = [{ id: 1, body: 'Office stop' }];
    delivery.execute = async (program, args, options) => program === 'gh' && args[1]?.includes('/issues/5/comments?')
        ? JSON.stringify([comments]) : execute(program, args, options);
    await expect(assess()).rejects.toThrow('Corrected PR scope changed');
    job.status = 'blocked';
    job.detail = 'Error: Corrected PR scope changed';
    job.reviewContext = { head: job.head, target: pr.base.ref, baseSha: pr.base.sha, issueUpdatedAt: '', prUpdatedAt: '', step: job.steps.length - 1 };
    const selection = { ...prior, scopeSha256: digest(await readMetadataScope(delivery, job)) };
    const queue = () => queueCorrectedMetadata(delivery, job.key, job.head, selection);
    return { ...f, prior, selection, queue, assess, comments };
}

test('a new selection keeps the original review but requires full preparation and a new independent verdict', async () => {
    const { queue, job, store, record, prior, delivery, assess, root, writes, comments } = await stopped();
    const first = record.review;
    const reviewedAfterStep = record.reviewedAfterStep, context = structuredClone(job.reviewContext);
    queue();
    expect(record.priorScopes).toEqual([{ selection: prior, review: first, reviewedAfterStep, context }]);
    expect(record.review).toBeUndefined();
    expect(record.reviewedAfterStep).toBeUndefined();
    expect(job.reviewContext).toBeUndefined();
    expect(job.stage).toBe('prepare-pr');
    expect(job.status).toBe('queued');
    expect(queue).toThrow();
    await expect(requireMetadataReview(delivery, job)).rejects.toThrow('independent');
    const prepared = await claimedDelivery(store, job, () => harnessPrepare(delivery, job, root, true));
    expect(prepared?.outcome).toBe('passed');
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    await assess();
    expect(record.review?.workerId).not.toBe(first?.workerId);
    job.stage = 'merge';
    await claimedDelivery(store, job, () => requireMetadataReview(delivery, job));
    comments.push({ id: 2, body: 'Another comment' });
    await expect(claimedDelivery(store, job, () => requireMetadataReview(delivery, job))).rejects.toThrow('scope changed');
    expect(writes.patches).toBe(0);
});

test('preparation rejects comments added after reselection', async () => {
    const { queue, job, store, record, delivery, root, writes, comments } = await stopped();
    queue();
    comments.push({ id: 2, body: 'Another comment' });
    await expect(claimedDelivery(store, job, () => harnessPrepare(delivery, job, root, true))).rejects.toThrow('Corrected PR scope changed');
    expect(record.review).toBeUndefined();
    expect(record.reviewedAfterStep).toBeUndefined();
    expect(writes.patches).toBe(0);
});

test.each(['unchanged', 'text', 'hold', 'other stop', 'wrong head', 'prior review', 'failed review', 'pending merge', 'queued request'])('rejects %s', async kind => {
    const { selection, prior, store, job, queue, record } = await stopped();
    if (kind === 'unchanged') selection.scopeSha256 = prior.scopeSha256;
    if (kind === 'text') selection.contentSha256 = digest('different');
    if (kind === 'hold') store.state.paused = true;
    if (kind === 'other stop') job.detail = 'Different';
    if (kind === 'wrong head') job.head = 'c'.repeat(40);
    if (kind === 'prior review') delete record.review;
    if (kind === 'failed review') job.steps.at(-1)!.result.outcome = 'failed';
    if (kind === 'pending merge') job.mergeIntentId = 'attempt';
    if (kind === 'queued request') {
        (store.state.coordination!.requests ??= []).push({ id: 'queued-review', action: 'reconcile-review',
            key: job.key, head: '', status: 'queued', lane: 'delivery', requestedAt: store.clock.now().toISOString(), detail: '' });
    }
    expect(queue).toThrow();
    expect(job.status).toBe('blocked');
    expect(record.priorScopes).toBeUndefined();
});
