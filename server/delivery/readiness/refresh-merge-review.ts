import { isDeepStrictEqual } from 'node:util';
import { publisherTarget, PublisherTargetNotClean } from './publisher-target';
import { currentHeadChecks } from './github-check-selection';
import { teamReviewedHead, mergeAuthorized } from './team-review';
import { harnessMayMerge } from './merge-ceiling';
import { matchingOwner } from '../intake/admitted-assignees';
import { deliveryHumanInputs, deliveryInputSha256 } from '../../github/github-context';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** A preflight may invalidate acceptance after an asynchronous provider read. */
export class FreshMergeReview extends Error {}

/** Changed inputs queue a fresh read-only assessment; no acceptance or write is reused. */
export async function refreshMergeReview(delivery: GitHubDelivery, job: TicketJob, pr: any, scheduled = false) {
    const { store } = delivery, context = job.reviewContext;
    const eligible = (allowDraining = false) => {
        const assignment = scheduled ? currentAssignment() : undefined;
        const intent = store.getEffect(job.mergeIntentId || `merge:${job.id}:${job.head}`);
        return job.reviewContext === context && (context || teamReviewedHead(store, job) && harnessMayMerge(store) &&
            mergeAuthorized(store, job) && (!job.mergeAuthorization || job.mergeAuthorization.head === job.head)) && job.stage === 'merge' &&
            (scheduled ? ['working', 'queued'] : ['blocked', 'interrupted', 'watching']).includes(job.status) &&
            !job.mergeAttempt && !job.mergeCommit && !job.mergeApprovalRequired && !holdReason(store.project, job.key) && !store.state.paused && (allowDraining || !store.state.draining) &&
            delivery.jobs.find(j => j.id === job.id) === job &&
            !store.activeClaims().some(c => c.work.kind === 'delivery' && c.work.id === job.id && c.id !== assignment?.claim.id) &&
            !store.state.workLog?.some(w => w.requestId === job.id && ['running', 'stopping'].includes(w.status) && w.claimId !== assignment?.claim.id) &&
            !job.steps.some(s => hasUncertainEffects(s.stage, s.result)) &&
            (!intent || !intent.dispatchedAt && ['prepared', 'rejected'].includes(intent.status));
    };
    const validPR = () => pr.state === 'open' && !pr.draft && pr.head?.sha === job.head && pr.base?.ref === store.project.target;
    if (!eligible(scheduled) || !validPR()) {
        if (scheduled && context) throw new Error('Accepted merge context cannot be validated before dispatch');
        return false;
    }
    let target;
    try {
        target = await publisherTarget(delivery, job, pr);
    } catch (error) {
        // A blocked or unstable PR with genuinely pending checks follows the existing typed wait.
        // Passing checks alone cannot turn a non-clean provider response into target proof.
        if (error instanceof PublisherTargetNotClean) await currentHeadChecks(delivery, job, pr);
        throw error;
    }
    if (!context && !target) return false;
    const issue = await delivery.api(`issues/${Number(job.key.slice(3))}`);
    if (!eligible(scheduled) || !validPR() || !context && (issue.state !== 'open' || issue.pull_request ||
        (!job.existingPR || !!job.admittedAssignees) && !matchingOwner(job, issue.assignees))) {
        if (scheduled) throw new Error('Accepted merge context changed during validation');
        return false;
    }
    // GitHub can retain the PR's saved base SHA/timestamp while mergeability changes.
    if (context && pr.mergeable !== false && context.head === pr.head.sha && context.target === pr.base.ref && context.baseSha === pr.base.sha && context.prUpdatedAt === pr.updated_at && context.issueUpdatedAt === issue.updated_at &&
        (job.reviewInputSha256 ? job.reviewInputSha256 === deliveryInputSha256(store, job.key) : !deliveryHumanInputs(store, job.key).length)) {
        if (context.publisherTarget && pr.mergeable == null) {
            if (scheduled) throw new Error('GitHub mergeability is still being computed; no merge dispatched');
            return false;
        }
        if (isDeepStrictEqual(target, context.publisherTarget)) return false;
    }
    if (!eligible()) {
        if (scheduled) throw new Error('Merge review changed while reassessment cannot be queued; no merge dispatched');
        return false;
    }
    job.stage = 'lead-pr'; job.status = 'queued';
    delete job.reviewContext;
    // Only an absent or proven undispatched intent passed eligible(); retain its durable effect row.
    delete job.mergeIntentId;
    job.detail = 'Base, issue or authenticated review inputs changed before any merge write; fresh current-head Lead review queued. Prior assessments retained.';
    store.emit('merge-review-refreshed', job.detail, 'lead', job.key);
    return true;
}
