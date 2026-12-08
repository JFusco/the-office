import { episodeRefs, PublishedTargetMoved } from '../published-target/refs';
import { sealedHistory } from '../published-target/history';
import { randomUUID } from 'node:crypto';
import { stoppedAt } from '../../stopped-card/eligible';
import { assertRefreshEvidence } from './evidence';
import { claimedRefresh, refreshRequirements, refreshStage, refreshStatus } from './stage';
import { digest } from '../../../store/readback-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { ROOT, DATA } from '../../../office/config';
import { releaseIdentity } from '../../../office/release-identity';
import { assertDeliveryMayMutate } from '../../harness/guards';
import { candidatePushes } from '../unsent-draft/admission';
import { assertDraftLane } from '../../stopped-card/lane-receipt';
import { checkRefreshRefs } from './facts';
import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';

export function bindRefreshClaim(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, saved = job.staleDraftRefresh!, claim = currentAssignment()?.claim;
    if (!claim || claim.work.kind !== 'delivery' || claim.work.projectId !== store.project.id ||
        claim.work.id !== job.id || claim.stage !== job.stage || claim.lane !== 'delivery' ||
        !store.activeClaims().some(c => c.id === claim.id) || job.status !== refreshStatus(job))
        throw new Error('The original scheduled refresh claim is required');
    const field = job.stage === 'update-base' ? 'writerClaim' : 'reviewClaim';
    if (saved[field]) throw new Error('This stage already spent its single claim. Retain its checkout and result for read-back.');
    saved[field] = claim.id;
    store.save();
}

export function checkRefreshClaim(delivery: Pick<GitHubDelivery, 'store' | 'jobs'>, job: TicketJob) {
    const { store } = delivery, saved = job.staleDraftRefresh!, input = saved.input;
    sealedHistory(store,job);
    const history = job.stage === 'review' ? job.steps.slice(0, -1) : job.steps;
    const claim = currentAssignment()?.claim;
    if (!claim || !claimedRefresh(job, claim.id) || store.state.draining || job.parked || job.prMetadataRepair ||
        job.repairCycle || job.unsentDraftRecovery || job.mergeAttempt || job.mergeApprovalRequired ||
        saved.worktree !== job.worktree || saved.branch !== job.branch || saved.repository !== store.project.repository ||
        saved.project !== store.project.id || saved.targetBranch !== store.project.target ||
        job.id !== input.job || job.pr !== input.pr || job.head !== (saved.integrated || input.head) ||
        job.stoppedCard?.id !== input.stop || job.stoppedCard.humanMoved ||
        digest(job.stoppedCard.route) !== digest(saved.card.route) || digest(job.stop) !== digest(saved.originalStop) ||
        refreshRequirements(store, job) !== saved.requirements || digest(history) !== saved.history || (job.stage === 'review' && digest(job.steps.at(-1)) !== saved.writerStep) ||
        store.state.coordination?.requests?.some(r => r.key === job.key && ['queued','working'].includes(r.status)) ||
        unsettledFor(store, job, unsettledEffects(store)) || (!job.publishedTargets?.length && candidatePushes(store, job, input.head).length) ||
        saved.integrated && candidatePushes(store, job, saved.integrated).length)
        throw new Error('The approved refresh, ownership or effect history changed');
    const live = releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: saved.loadedHash });
    if (live.status !== 'verified' || live.commit !== input.release) throw new Error('The bound release changed');
    if (job.stage === 'review') assertRefreshEvidence(store, job, false);
    assertDeliveryMayMutate(store, delivery.jobs, job, job.head);
}

export async function verifyRefreshStage(delivery: GitHubDelivery, job: TicketJob, newHead?: string) {
    const saved = job.staleDraftRefresh!;
    checkRefreshClaim(delivery, job);
    if (job.publishedTargets?.length) await episodeRefs(delivery.store,job,delivery.execute,newHead || saved.integrated);
    else await checkRefreshRefs(delivery.store, job, saved.input, saved.previousTarget, delivery.execute, newHead || saved.integrated);
    await assertDraftLane(delivery.store, job, delivery.execute, true);
    checkRefreshClaim(delivery, job);
}

export function stopRefresh(job: TicketJob, error: unknown, at: string) {
    if (!refreshStage(job)) return;
    const saved = job.staleDraftRefresh!;
    saved.failure = { at, detail: String(error).slice(0,1500) };
    job.stage = 'draft';
    job.status = 'blocked';
    job.stop = { kind: 'authority', at };
    job.detail = 'The admitted stale-draft continuation stopped. Morgan owns the saved worker and recovery details.';
    const episode = job.publishedTargets?.at(-1);
    if (episode) {
        job.status = 'interrupted'; // Earlier releases must not schedule a Block move for this granted episode.
        if (error instanceof PublishedTargetMoved) episode.supersededAt = at;
        job.stop = structuredClone(saved.originalStop);
        return;
    }
    if (job.stoppedCard?.phase === 'released' && saved.card.route) {
        job.stoppedCard = { id: randomUUID(), stage: job.stage, stop: stoppedAt(job), reason: job.detail,
            repository: saved.repository, route: structuredClone(saved.card.route), phase: 'reparking' };
    }
}
