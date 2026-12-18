import { ReleaseMarkerRefusal } from '../publication/release-marker-stop';
import { existsSync } from 'node:fs';
import type { TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { clearPlanningOwner, protectedPlanning } from '../pipeline/planning-reroute';
import type { DependencyStores } from '../pipeline/dependencies';
import { assertMayMutate } from '../harness/guards';
import { ownerCompletionCheckout } from '../recovery/owner-completion/checkout';
import { retirementHold } from '../recovery/owner-completion/retirement-hold';
import { recordCandidateCleanup } from './cleanup-status';
import { notOwned, removeCandidate } from './remove-candidate';

/** Persist the follow-up with the closure receipt. Cancellation alone never authorizes deletion. */
export function scheduleRetiredCheckout(delivery: GitHubDelivery, job: TicketJob) {
    if (job.status !== 'cancelled' || job.candidateCleanup || job.adoptedRepairCheckout || notOwned(delivery.store, job)) return;
    job.candidateCleanup = { status: 'pending', retired: true, at: delivery.store.clock.now().toISOString(),
        detail: 'Check the retired worktree for local changes and preserve any unmerged branch.' };
}

/** The closure observer stays read-only. A subsequent assignment poll may retire its unpublished checkout. */
export async function cleanupRetiredCheckouts(delivery: GitHubDelivery, stores: () => DependencyStores) {
    const { store, execute } = delivery;
    for (const job of delivery.observableJobs()) {
        if (job.status !== 'cancelled' || !job.candidateCleanup?.retired || job.candidateCleanup.status !== 'pending') continue;
        const { id, key, branch, worktree, head, candidateBase } = job, tip = head || candidateBase;
        const planning = protectedPlanning(job);
        const guard = () => {
            assertMayMutate(store, delivery.observableJobs(), job, head);
            if (planning !== protectedPlanning(job) || planning && (job.id !== id || job.key !== key ||
                !clearPlanningOwner(delivery.sessionBridge?.forProject(store, key), store.project.id, key)))
                throw Error('Planning checkout cleanup needs clear ownership of the original ticket');
            if (store.state.draining || job.status !== 'cancelled' || !job.candidateCleanup?.retired ||
                job.head !== head || job.candidateBase !== candidateBase || job.worktree !== worktree || job.branch !== branch ||
                notOwned(store, job) || job.pr || job.prUrl || job.existingPR || job.adoptedRepairCheckout ||
                delivery.jobs.some(other => other !== job && (other.branch === branch || other.worktree === worktree) &&
                    other.requestedAt >= job.requestedAt))
                throw Error('Retired candidate ownership changed');
            const hold = retirementHold(delivery, job, stores);
            if (hold) throw Error(hold);
        };
        try {
            guard();
            if (!tip || !/^[a-f0-9]{40}$/.test(tip)) throw Error('Missing original candidate commit');
            if (existsSync(worktree))
                await ownerCompletionCheckout(delivery, job, { head: tip, branch, worktree });
            // Recheck after the remote and checkout reads, then again in the guard at each removal.
            if (planning) {
                try { await delivery.sessionBridge?.refresh(); } catch { continue; }
            }
            guard();
            const removal = await removeCandidate(store, execute, job, guard, tip, true);
            guard();
            recordCandidateCleanup(store, job, removal);
            job.detail = job.key + ' was retired after issue closure. History retained. ' + job.candidateCleanup.detail;
        } catch (error) {
            if (job.status !== 'cancelled' || !job.candidateCleanup?.retired) continue;
            const reason = error instanceof ReleaseMarkerRefusal && error.evidence.reason === 'indeterminate'
                ? Error('Could not verify the retired checkout. ' + (error.evidence.diagnostic || 'Review its publication history.'))
                : error;
            recordCandidateCleanup(store, job, reason instanceof Error ? reason : Error(String(reason)));
            job.candidateCleanup.retired = true;
        }
    }
}
