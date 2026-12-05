import { isDeepStrictEqual } from 'node:util';
import { settledBasePreflightWrite } from './base-preflight-board';
import type { BasePreflightRead, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { harnessDelivers } from '../harness/scope';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { retiredStageClaim } from '../recovery/published-target/retired-claim';
import { unsettledFor } from './draft-retry';

/** Identity at the original provider call, including the human owners and published candidate. */
export function basePreflightIdentity(store: Store, job: TicketJob): string {
    return digest([store.project.id, store.project.repository, store.project.target, store.project.githubProject,
        job.id, job.key, job.stage, job.head, job.branch, job.worktree, job.pr, job.prUrl, job.existingPR,
        job.admission, job.admittedAssignees, job.repairReason]);
}

/** The preceding release rejects this proof as a different candidate identity. */
export function basePreflightProofIdentity(identity: string, settled: NonNullable<BasePreflightRead['settledBoard']>, item: string) {
    return digest(['settled-board', identity, settled, item]);
}

export function ordinaryBaseUpdate(store: Store, job: TicketJob): boolean {
    return job.stage === 'update-base' && job.pr > 0 && /^[a-f0-9]{40}$/.test(job.head) && !!job.branch && !!job.worktree
        && !!job.admittedAssignees?.length && !!job.admission && harnessDelivers(store, job)
        && !job.repairCycle && (!job.baseBoardPreflight || !!job.baseBoardPreflight.acceptedHead) && !job.stoppedBaseUpdate && !job.staleDraftRefresh && !job.unsentDraftRecovery
        && !job.publishedTargets?.length && !job.prMetadataRepair && !job.parked && !job.mergeAttempt && !job.mergeIntentId
        && (!job.stoppedCard || job.stoppedCard.phase === 'released');
}

/** Used again after async reads and at each handoff to ordinary work. The original claim can never contain a worker. */
export function basePreflightBlock(store: Store, job: TicketJob, proof: BasePreflightRead,
    ledger = () => unsettledEffects(store)): string | undefined {
    const identity = basePreflightIdentity(store, job), settled = proof.settledBoard;
    if (!ordinaryBaseUpdate(store, job) || proof.identity !== (settled && proof.item
        ? basePreflightProofIdentity(identity, settled, proof.item) : identity))
        return 'The published base-update candidate, ownership or recovery route changed';
    if (settled && (proof.kind !== 'board' || !proof.item || proof.item === settled.item ||
        !isDeepStrictEqual(settled, settledBasePreflightWrite(store, job, proof.claim, settled.item))))
        return 'The original settled issue card write changed or is unavailable';
    try { retiredStageClaim(store, job, 'update-base', proof.claim); }
    catch { return 'The original base-update delivery claim has not retired'; }
    if (store.state.workLog?.some(w => w.claimId === proof.claim || w.requestId === job.id && ['running', 'stopping'].includes(w.status)))
        return 'The original claim dispatched a worker or this delivery has an active worker';
    const eligibility = assessDeliveryEligibility(store, job);
    if (!eligibility.eligible) return eligibility.blockers.join('; ');
    if (store.state.coordination?.jobs?.some(other => other !== job && other.key === job.key && !['completed', 'cancelled'].includes(other.status))
        || store.state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status)))
        return 'Another job or recovery owns this issue';
    if (job.boardUpdates?.some(u => u.status !== 'verified' || u.readBack)
        || job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, ledger()))
        return 'An unconfirmed write needs read-back';
}
