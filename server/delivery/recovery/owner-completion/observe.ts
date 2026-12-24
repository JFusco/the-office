import { scheduleRetiredCheckout } from '../../candidate/retired-checkout';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { clearPlanningOwner, protectedPlanning } from '../../pipeline/planning-reroute';
import { completedClosure } from './completed-closure';
import { retirementHold, retirementRecords } from './retirement-hold';

/**
 * Work that is not running and has no pull request or merge of its own. A job with one is settled through that
 * pull request, and a saved draft result that names the pull request the Office published counts even when the
 * job's own fields are empty. A number a model wrote into any other result is not the job's pull request.
 */
export function retirable(job: TicketJob) {
    return ['queued', 'blocked', 'interrupted'].includes(job.status) && /^GH-[1-9]\d*$/.test(job.key) &&
        !job.pr && !job.prUrl && !job.existingPR && !job.mergeAttempt && !job.mergeIntentId && !job.mergeCommit && !job.mergeApprovalRequired &&
        !job.steps.some(step => step.stage === 'draft' && step.result.prId);
}

/**
 * Joe's rule: an issue closed as completed retires its Office job. No closing pull request or account of
 * earlier attempts is asked for. An unfinished planning handoff waits until other sessions release the ticket.
 * `retirementHold` names the local holds. Reads only:
 * nothing is sent to a provider, and the job's history, worktree and branch are kept. Reopening the issue
 * does not start the job again under triage; moving its card back to Backlog does.
 */
export async function retireCompletedIssues(delivery: GitHubDelivery,
    stores: () => DependencyStores = () => new Map([[delivery.store.project.id, delivery.store]])) {
    const { store } = delivery;
    // Authority is read again at each point: a project can enter runtime-only triage while the issue is read.
    const standing = (job: TicketJob) => !store.state.paused && !store.state.draining && delivery.observableJobs().includes(job) && retirable(job);
    for (const job of delivery.observableJobs().filter(retirable)) {
        // Something local holds the job: no provider read.
        if (!standing(job) || retirementHold(delivery, job, stores)) continue;
        const prior = structuredClone(job);
        try {
            const planning = protectedPlanning(prior);
            const ownerClear = () => !planning || clearPlanningOwner(delivery.sessionBridge?.forProject(store, prior.key), store.project.id, prior.key);
            if (!ownerClear()) continue;
            const before = retirementRecords(store, job);
            const closure = await completedClosure(delivery, job);
            if (!closure) continue;
            if (planning) await delivery.sessionBridge?.refresh();
            store.transaction(() => {
                // A claim, hold, write or any change to the job taken during the read leaves it as it is, finished or not.
                if (!standing(job) || !isDeepStrictEqual(job, prior) || !ownerClear() || retirementHold(delivery, job, stores) ||
                    !isDeepStrictEqual(retirementRecords(store, job), before)) return;
                job.status = 'cancelled';
                // The closure replaces the refusal text and appends a step. Keep the ownership requirement for deferred cleanup.
                if (planning && job.stop) job.stop = { ...job.stop, planningHold: true };
                delete job.ownerCompletionWait;
                job.updatedAt = store.clock.now().toISOString();
                scheduleRetiredCheckout(delivery, job);
                job.detail = `${job.key} was closed as completed. Retired the Office job at ${prior.stage}; its history${job.candidateCleanup?.retired ? ' is kept and checkout cleanup is scheduled' : job.worktree ? ', worktree and branch are kept' : ' is kept'}. Office completion is not claimed.`;
                job.steps.push({ stage: 'external-delivery-readback', result: { outcome: 'passed', summary: job.detail, commit: job.head || '', evidence: [], findings: [],
                    receipts: [{ id: 'external-delivery:' + job.id, action: 'external-delivery-readback', target: closure.issue, verified: true, uncertain: false,
                        detail: JSON.stringify({ prior, closure, observedAt: job.updatedAt }) }],
                    previewUrl: '', worktree: job.worktree, branch: job.branch, prId: 0, qaRunDir: '', paidRuns: 0, blocker: '' } });
                store.emit('github-delivery-retired', job.detail, 'pm', job.key);
            });
        }
        catch { /* An unavailable or incomplete read is not evidence; the job stays for the next poll. */ }
    }
}
