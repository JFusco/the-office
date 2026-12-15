import { deliveryHints } from '../../../knowledge/delivery-hints';
import type { StageResult, TicketJob } from '../../../../src/shared';
import { ResultSchema } from '../../../workers/stage-result-schema';
import { currentAssignment } from '../../../workers/assignment-context';
import { stopReason } from '../stop-reason';
import type { GitHubDelivery } from '../github-delivery';
import { decideTechnicalReview } from './decide-review';
import { reviewInstructionsSnapshot, type ReviewInstructionsSnapshot } from './instructions';
import { createReviewDispatch } from './issue-assignment';
import { claimOwnsReview } from './writer-handoff';
import { refreshReviewDirectoryInputs } from './directory-evidence';

export async function runTechnicalReview(delivery: GitHubDelivery, job: TicketJob, root: string, previousWorkers: Set<string>,
    task: (input: ReviewInstructionsSnapshot) => string, timeout: number, inactivityTimeout: number) {
    const { store } = delivery;
    const claim = currentAssignment()?.claim;
    if (!claim || !claimOwnsReview(store, job, claim, 'review')) return;
    const refuse = (reason: string, status: 'interrupted' | 'blocked' = 'blocked') => store.transaction(() => {
        if (!claimOwnsReview(store, job, claim, 'review')) return;
        job.status = status;
        job.detail = reason;
        job.updatedAt = store.clock.now().toISOString();
        job.stop = stopReason(new Error(reason), store.state.paused, store.clock.now());
        store.emit('technical-review-stopped', reason, 'lead', job.key);
    });

    try { refreshReviewDirectoryInputs(store, job, claim); }
    catch (error) { refuse('Fresh directory evidence could not be captured. ' + String(error)); return; }
    const scope = await deliveryHints(store, job, '', delivery.execute, delivery.engine.agents.knowledgeContext);
    let inputs: ReviewInstructionsSnapshot;
    try { inputs = await reviewInstructionsSnapshot(delivery, job); }
    catch { refuse('Current GitHub technical review instructions could not be verified.'); return; }
    const dispatch = createReviewDispatch(delivery, job, inputs);
    let result: StageResult | undefined;
    try {
        result = await delivery.engine.agents.run('lead', task(inputs), ResultSchema, {
            knowledgeHints:{...scope,topic:inputs.source.issue.title}, artifactsRoot: root, cwd: job.worktree, readOnly: true, ticket: job.key, stage: 'github-review',
            requestId: job.id, enqueuedAt: job.requestedAt, timeout, inactivityTimeout, technicalReview: dispatch.runtime,
        });
    } catch {
        if (!dispatch.attempt()) { refuse('Technical review worker could not be admitted.'); return; }
    }
    const attempt = dispatch.attempt();
    if (!attempt) { refuse('Technical review returned without its issued assignment.'); return; }
    const returned = { claim, attempt, completion: dispatch.completion(), result, previousWorkers };
    try { await decideTechnicalReview(delivery, job, returned); }
    catch {
        try { await decideTechnicalReview(delivery, job, returned); }
        catch {
            refuse('Technical review decision could not be written. The original attempt is retained for reconciliation.', 'interrupted');
        }
    }
}
