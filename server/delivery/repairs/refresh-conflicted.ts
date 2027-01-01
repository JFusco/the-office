import { TEST_MERGE_MISMATCH } from '../readiness/publisher-target';
import { projectPolicy } from '../../office/project-policy';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { conflictRefreshesUsed } from './conflict-refresh-budget';
import { holdReason } from '../../office/project-holds';
import { harnessDelivers } from '../harness/scope';
import { teamReviewedHead } from '../readiness/team-review';
import { findingsBlock } from '../findings/advisory';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

/** Same bound as conflict repair: repeated base changes need Morgan. */
export const MAX_BASE_UPDATES = 3;

/** The team's exact-head verdict, or Sam's accepted exact-head readiness review after an earlier refresh. */
function reviewedHead(store: Store, job: TicketJob): boolean {
    if (teamReviewedHead(store, job)) return true;
    const lead = job.steps.filter(step => step.stage === 'lead-pr').at(-1)?.result;
    return lead?.outcome === 'passed' && lead.commit === job.head && job.reviewContext?.head === job.head
        && !findingsBlock(store, lead.findings, finding => finding.status === 'open');
}

/** An accepted refresh at this head: Joe's recorded rule needs no repeated source review after a conflict repair. */
function refreshedHead(job: TicketJob): boolean {
    const refresh = job.steps.filter(step => step.stage === 'update-base').at(-1)?.result;
    return job.repairReason === 'conflicts' && refresh?.outcome === 'passed' && refresh.commit === job.head
        && refresh.evidence.some(evidence => evidence.kind === 'checks' && evidence.commit === job.head);
}

/** No other owner, worker, unconfirmed board move or effect may be in flight for this job; `ownClaimId` is the caller's own claim. */
export function refreshSettled(store: Store, job: TicketJob, ownClaimId?: string): boolean {
    const intent = store.getEffect(job.mergeIntentId || `merge:${job.id}:${job.head}`);
    return !store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id && claim.id !== ownClaimId)
        && !store.state.workLog?.some(work => work.requestId === job.id && ['running', 'stopping'].includes(work.status) && (!ownClaimId || work.claimId !== ownClaimId))
        && !job.boardUpdates?.some(update => update.status !== 'verified')
        && !job.steps.some(step => hasUncertainEffects(step.stage, step.result))
        && !(intent && (intent.dispatchedAt || !['prepared', 'rejected'].includes(intent.status)));
}

export function stoppedPublisher(store: Store, job: TicketJob) {
    const mismatch = 'Error: ' + TEST_MERGE_MISMATCH;
    const stageStop = job.stop?.kind === 'unclassified' && job.detail === mismatch;
    const observationStop = job.stage === 'merge' && (!job.stop || job.stop.kind === 'unclassified') &&
        job.detail === 'PR observation unavailable: ' + mismatch;
    return job.existingPR === false && (job.stage === 'lead-pr' || job.stage === 'merge') && job.status === 'blocked' &&
        (stageStop || observationStop) &&
        !job.mergeCommit && !job.baseRefreshResume && !job.baseBoardPreflight && !job.mergeAuthorization &&
        !holdReason(store.project, `GH-${job.pr}`) && !!projectPolicy(store.project).npmPublisher;
}

/**
 * Whether a refresh may replace conflict repair for this job, apart from in-flight work settling.
 * At merge the head was reviewed. At Sam's readiness review the head must be team-reviewed or an
 * accepted refresh head; `claimed` also admits the job while its own review step holds the claim, and
 * `stopped` a stopped review or stale publisher merge (`refresh-stopped-conflicts.ts`).
 */
export function refreshEligible(store: Store, job: TicketJob, p: any, claimed = false, stopped = false, stale = false): boolean {
    return conflictRefreshesUsed(job) < MAX_BASE_UPDATES && refreshCandidate(store, job, p, claimed, stopped, stale);
}

/** Eligibility only. A separate operator request owns the one additional publisher decision. */
export function exhaustedPublisher(store: Store, job: TicketJob, p: any) {
    return conflictRefreshesUsed(job) === MAX_BASE_UPDATES && refreshCandidate(store, job, p, false, true, true);
}

function refreshCandidate(store: Store, job: TicketJob, p: any, claimed: boolean, stopped: boolean, stale: boolean) {
    if (stale && (!stopped || !stoppedPublisher(store, job))) return false;
    if (currentAttestedRecheck(job) || !harnessDelivers(store, job) || !(job.stage === 'merge' ? ['blocked', 'interrupted', 'watching'].includes(job.status)
        : job.stage === 'lead-pr' && (job.status === 'watching' || claimed && job.status === 'working' || stopped && ['blocked', 'interrupted'].includes(job.status))))
        return false;
    // A source-repair cycle with findings still pending keeps its own reconciliation contract. A finished one is only
    // the record of an earlier repair: it is never removed, and must not send a later conflict down the older route.
    if (store.state.paused || store.state.draining || holdReason(store.project, job.key) || job.mergeAttempt || job.mergeApprovalRequired || job.repairCycle?.pendingFindingIds?.length || !job.worktree || !job.branch || !job.pr)
        return false;
    if (!store.state.coordination?.merges?.enabled && job.mergeAuthorization?.head !== job.head)
        return false;
    if (p.state !== 'open' || p.draft || p.merged_at || p.mergeable !== stale || p.head?.sha !== job.head || p.head?.ref !== job.branch || p.base?.ref !== store.project.target)
        return false;
    if (job.stage === 'merge')
        return reviewedHead(store, job);
    // GitHub's own conflict report on a reviewed head is enough; Sam's assessment is not required.
    return !!teamReviewedHead(store, job) || refreshedHead(job);
}

/**
 * A hands-off, reviewed PR that became conflicting after another merge (at the guarded merge, during
 * Sam's readiness review, or after that review stopped) goes back to Alex in its own worktree: he
 * forward-merges current main and runs required checks, the harness updates the same PR, and Sam
 * reviews the merged head before the guarded merge. Returns true when the job was requeued.
 */
export function refreshConflicted(store: Store, job: TicketJob, p: any, stopped = false, stale = false): boolean {
    if (!refreshEligible(store, job, p, false, stopped, stale) || !refreshSettled(store, job))
        return false;
    const target = store.project.target, supersedes = stopped && job.stage === 'lead-pr';
    const detail = stale
        ? `PR #${job.pr} has a stale GitHub test merge. Alex merges current ${target} into the same branch and runs required checks. Sam reviews the refreshed head before any merge.`
        : supersedes
        ? `PR #${job.pr} conflicts with ${target} after its readiness review stopped. This refresh supersedes the stopped review, whose verdict stays in the saved steps. Alex merges current ${target} into the same branch and runs required checks; the harness updates the same PR and Sam reviews the merged head.`
        : `PR #${job.pr} conflicts with ${target} after another merge. Alex merges current ${target} into the same branch and runs required checks; the harness updates the same PR and Sam reviews the merged head before the guarded merge.`;
    store.transition('pr-conflict-refresh-queued', `${job.key}: ${detail}`, () => {
        job.repairReason = 'conflicts';
        job.stage = 'update-base';
        job.status = 'queued';
        job.detail = detail;
        if (supersedes || stale) delete job.stop;
        if (stale) { delete job.reviewContext; delete job.reviewInputSha256; }
    }, 'developer', job.key);
    return true;
}
