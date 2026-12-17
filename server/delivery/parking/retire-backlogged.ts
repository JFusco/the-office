import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { isDeepStrictEqual } from 'node:util';
import { hasUncertainEffects, type GitHubDelivery } from '../pipeline/github-delivery';
import { clearPlanningOwner, protectedPlanning } from '../pipeline/planning-reroute';
import { initialBacklog } from '../board/initial-backlog';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { initialManualStart } from '../board/manual-start';
import { assertMayMutate } from '../harness/guards';
import { handsOff } from '../harness/scope';
import { removeCandidate } from '../candidate/remove-candidate';
import { recordCandidateCleanup } from '../candidate/cleanup-status';
import { workKey, type AssignedIssue, type TicketJob } from '../../../src/shared';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import { likePrefix } from '../../store/like-prefix';
import { draftPushEffectId, readBackRejectedDraftPush, rejectedDraftPushes } from '../publication/rejected-draft-push';
import { revisionTime } from '../recovery/board-block-effects';

const STOPPED = ['blocked', 'interrupted'];
const pickupLane = (issue?: AssignedIssue) => issue?.pickupStatus?.trim().toLowerCase();

/**
 * A move to Backlog retires a stopped job after candidate cleanup. Any retained recovery branch
 * is recorded so a later move to the pickup lane can start fresh.
 */
export async function retireBacklogged(store: Store, execute: typeof command, jobs: TicketJob[], assigned: AssignedIssue[],
    sessions?: GitHubDelivery['sessionBridge']): Promise<string[]> {
    const retired: string[] = [];
    const handsOffProject = handsOff(store);
    const backlogDecision = (job: TicketJob) => {
        const issue = assigned.find(issue => issue.key === job.key);
        if (pickupLane(issue) !== 'backlog') return false;
        // A hands-off project picks up from Ready and takes a Backlog arrival out of that lane with its own first move.
        // Elsewhere a job picked up from Backlog, or started with no recorded lane, may still sit in its first placement.
        return handsOffProject || (job.automaticStatus ?? 'Backlog').trim().toLowerCase() !== 'backlog' || placedSince(job, issue);
    };
    const pickupPark = (job: TicketJob) => {
        const step = job.parked?.refusalStep;
        return job.parked?.published && step !== undefined && job.steps[step]?.implementRefusal?.card?.pickup?.trim().toLowerCase() === 'backlog';
    };
    // A pending retirement cleanup belongs to the Backlog decision; it is withdrawn when the card or job moves on.
    // A pending cleanup recorded at closeout is that stage's own, whatever the job's status while it waits.
    for (const job of jobs.filter(job => !protectedAlertOriginal(store,job) && job.candidateCleanup?.status === 'pending' && !job.candidateCleanup.retired && job.status !== 'completed' && job.stage !== 'closeout' && (!STOPPED.includes(job.status) || !backlogDecision(job))))
        delete job.candidateCleanup;
    for (const job of jobs.filter(job => STOPPED.includes(job.status))) {
        if (protectedAlertOriginal(store,job) || pickupPark(job) || !backlogDecision(job) || initialManualStart(store.project.id, job) || initialBacklog(store.project.id, job))
            continue;
        const { head, branch, worktree } = job;
        const rejected = rejectedDraftPushes(store, job);
        if (rejected.length > 1) continue;
        const current = store.getEffect(draftPushEffectId(job));
        const unsettled = current?.status === 'uncertain' || current?.status === 'dispatching' ? current : undefined;
        const push = rejected[0] ?? unsettled;
        const unpublished = !!push;
        let settlingPushId = !rejected.length && unsettled?.status === 'uncertain' ? unsettled.id : '';
        if (needsReconciliation(store, job, unpublished, settlingPushId)) continue;
        const planning = protectedPlanning(job) ? structuredClone(job) : undefined;
        // Cleanup awaits Git and GitHub; a job requeued meanwhile is no longer this decision's to retire.
        const guard = () => {
            // The caller may pass only the jobs it may act on; identity is checked against the saved list.
            assertMayMutate(store, store.state.coordination?.jobs ?? jobs, job, head);
            if (!!planning !== protectedPlanning(job) || planning && (!isDeepStrictEqual(job, planning) || !backlogDecision(job) ||
                store.state.draining || !clearPlanningOwner(sessions?.forProject(store, planning.key), store.project.id, planning.key)))
                throw new Error('Backlog retirement needs clear ownership of the original planning handoff');
            if (protectedAlertOriginal(store,job) || pickupPark(job) || !STOPPED.includes(job.status) || (unpublished && (job.branch !== branch || job.worktree !== worktree)) ||
                needsReconciliation(store, job, unpublished, settlingPushId))
                throw new Error(`${job.key} changed before Backlog retirement`);
        };
        if (planning) {
            try { guard(); await sessions?.refresh(); guard(); }
            catch { continue; }
        }
        if (push && !await readBackRejectedDraftPush(store, execute, job, push, guard))
            continue;
        settlingPushId = '';
        const removal = await removeCandidate(store, execute, job, guard, unpublished ? head : '', unpublished).catch(error => error instanceof Error ? error : new Error(String(error)));
        if (!STOPPED.includes(job.status) || protectedAlertOriginal(store,job) || pickupPark(job))
            continue; // Requeued while cleanup ran; nothing to record against this decision.
        // An absent checkout needs no Git command, so removal may never have called the guard.
        if (planning || protectedPlanning(job)) {
            try { guard(); } catch { continue; }
        }
        recordCandidateCleanup(store, job, removal);
        if (removal instanceof Error)
            continue; // The job stays visible, with the pending cleanup in the outbox.
        const prior = job.detail;
        job.status = 'cancelled';
        job.backlogRetired = true;
        if (job.stoppedCard) {
            job.stoppedCard.humanMoved = true;
            job.stoppedCard.phase = 'released';
        }
        job.detail = `Card moved to Backlog; retired at ${job.stage} with no PR. ${job.candidateCleanup!.detail} Moving it to the pickup lane starts fresh. Earlier: ${prior}`;
        store.emit('delivery-retired', `${job.key}: ${job.detail}`, 'pm', job.key);
        retired.push(job.key);
    }
    return retired;
}

/** The card's Status was set after the job began, so its lane is a person's later decision and not where the job found it. */
function placedSince(job: TicketJob, issue: AssignedIssue | undefined): boolean {
    try { return revisionTime(issue?.pickupBoard?.revision ?? '') > Date.parse(job.requestedAt); }
    catch { return false; }
}

// A published PR, a live worker, a pending operator request or any unconfirmed
// effect (stage receipts, harness effects, board moves, source-configuration attempts)
// still needs its own reconciliation, so the job is kept.
function needsReconciliation(store: Store, job: TicketJob, unpublished: boolean, settlingPushId: string): boolean {
    const source = job.implementationContinuation?.sourceConfig;
    const work = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    return pendingIssueAssignment(store, Number(job.key.slice(3))) || !!(job.pr || job.prUrl || source?.attemptOpen || source?.reservation)
        || !!store.state.workLog?.some(w => w.requestId === job.id && ['running', 'stopping'].includes(w.status))
        || !!store.state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status))
        || store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id)
        || !!job.boardUpdates?.some(update => update.status !== 'verified')
        // Only ordinary cleanup can read back an earlier remote-branch delete.
        || !!store.db.prepare("SELECT 1 FROM effects WHERE work_key=? AND status IN ('dispatching','uncertain') AND id != ? AND (? OR id NOT LIKE ? ESCAPE '\\')")
            .get(work, settlingPushId, unpublished ? 1 : 0, likePrefix(`harness:${job.id}:remove-remote:`))
        || job.steps.some(step => hasUncertainEffects(step.stage, step.result));
}
