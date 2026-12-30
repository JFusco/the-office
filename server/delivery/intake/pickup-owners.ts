import { assertCheckoutOwner, currentCheckoutOwner } from '../candidate/checkout-ownership';
import { readTriageReady } from '../../triage/ready-readback';
import { hasTriagePromotion } from './backlog-promotion-ledger';
import { adoptedTrackerHandoff } from './dependency-bots/adopted-tracker';
import { dashboardBlock } from './dependency-bots/dashboard-identity';
import type { AssignedIssue, Prerequisite, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { assignUnownedIssue, assignmentIntent } from '../../github/assign-unowned-issue';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { automaticLane, firstBacklog } from './automatic-lane';
import { admissionBlocker, intakeControls } from './admission-blocker';
import type { IntakeContext } from './admission';
import { handsOff } from '../harness/scope';
import { holdReason } from '../../office/project-holds';

export interface PickupOwners { owners: string[]; prerequisites: Prerequisite[]; lane: string }
const stoppedReview = new Set(['blocked','interrupted','working','queued']);

/** A passed check here authorizes one poll decision only. No scheduler claim or external action is acquired. */
export function pickupBlocker(context: IntakeContext, issue: AssignedIssue, pr = 0, relinkedProgress = false, promoting = false): string | undefined {
    const { store, state, pickup } = context;
    const dashboard = dashboardBlock(store.project.repository, issue.key, issue.dashboardDisposition);
    if (dashboard) return dashboard;
    if (issue.observationOnly) return 'Reserved for an existing delivery';
    if (!(state.triage?.enabled ?? pickup.enabled) || !state.enabled || store.state.paused || store.state.draining) return 'Automatic pickup is inactive';
    const latest = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
    const job = state.jobs?.find(item => item.key === issue.key && item.status !== 'cancelled');
    const linked = !!pr && job?.pr === pr && job.existingPR && handsOff(store);
    const specialist = !!pr && state.adoptions?.some(a => a.status === 'adopted' && a.pr === pr && `GH-${a.issue}` === issue.key);
    if (relinkedProgress && state.jobs?.some(row => row.key === issue.key || row.pr === pr)) return 'Prior delivery owns the relinked tracker';
    const initial = firstBacklog(context, issue);
    const adoptedHandoff = !promoting && !job && adoptedTrackerHandoff(store, issue, pr);
    if (state.triage && !promoting && !job && !hasTriagePromotion(store, issue) && !adoptedHandoff) return 'Issue has no current triage handoff';
    if (promoting ? !initial || !store.project.githubProject : !automaticLane(context, issue) && !(pr && initial) &&
        !(linked && ['Backlog','Ready','In progress','In review'].includes(issue.pickupStatus || '')) &&
        !(specialist && (issue.pickupStatus === 'In review' || (relinkedProgress || adoptedHandoff) && !job && issue.pickupStatus === 'In progress'))) return 'Issue is outside its pickup lane';
    if (latest?.prerequisiteError || latest && (stoppedReview.has(latest.status) || latest.status === 'owned' && !linked)) return 'Intake is stopped or already owned';
    if (promoting && latest?.status === 'held' && !latest.workRequested &&
        latest.detail.endsWith('or an explicit Start; no team work is queued. Earlier intake is retained in session and retry history.'))
        return 'The operator deferred automatic pickup';
    if (pr && holdReason(store.project, `GH-${pr}`)) return 'The linked pull request is held';
    if (state.requests?.some(r => r.key === issue.key && ['queued','working'].includes(r.status))) return 'A request already owns this issue';
    const input = { key: issue.key, workRequested: 'automatic' as const, issue,
        prerequisites: [...(job?.prerequisites || []), ...(latest?.prerequisites || [])] };
    return (promoting ? intakeControls(context, input, store.clock.now(), undefined, true)
        : admissionBlocker(context, input, store.clock.now(), pr))?.detail;
}

export async function pickupOwners(context: IntakeContext, delivery: GitHubDelivery, issue: AssignedIssue, pr = 0, relinkedProgress = false,
    promotion?: { preflight: () => Promise<void>; assertCurrent: () => void; assignee?: string; placement?: string }): Promise<PickupOwners | undefined> {
    if (pickupBlocker(context, issue, pr, relinkedProgress, !!promotion)) return;
    const { store, state } = context, number = Number(issue.key.slice(3));
    const guard = () => {
        const reason = pickupBlocker(context, issue, pr, relinkedProgress, !!promotion);
        if (reason) throw new Error(reason);
        promotion?.assertCurrent();
    };
    if (promotion?.placement && promotion.assignee) {
        const owners = await assignUnownedIssue(store, delivery.execute, number, guard, undefined,
            promotion.assignee, undefined, promotion.preflight, promotion.placement);
        return { owners, prerequisites: [], lane: issue.pickupStatus || '' };
    }
    if (state.triage && !hasTriagePromotion(store, issue) && adoptedTrackerHandoff(store, issue, pr)) {
        // The adoption is the handoff: its current human owners are admitted as they stand, with no assignment write.
        guard();
        const review = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
        return { owners: issue.assignees!.filter(Boolean), prerequisites: review?.prerequisites || [], lane: 'In progress' };
    }
    if (state.triage && (!pr || !state.jobs?.some(job => job.key === issue.key && job.status !== 'cancelled'))) {
        const owners = await readTriageReady(delivery, issue);
        if (!owners) return;
        guard();
        const review = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
        return { owners, prerequisites: review?.prerequisites || [], lane: 'Ready' };
    }
    const id = assignmentIntent(store, number);
    if (pendingIssueAssignment(store, number, id)) return;
    let owners = issue.assignees ?? (issue.assignee ? [issue.assignee] : []);
    const previous = store.getEffect(id);
    if (!owners.length || previous && previous.status !== 'verified') {
        if (!handsOff(store) || !Array.isArray(issue.assignees)) return;
        const currentLane = async () => {
            const board = await delivery.engine.github.board();
            const cards = board?.items.filter(card => card.number === number && card.repository === store.project.repository && card.url === issue.url);
            if (!board || board.error || cards?.length !== 1 || cards[0].status !== issue.pickupStatus) throw new Error('Pickup board card changed');
            guard();
        };
        owners = promotion
            ? await assignUnownedIssue(store, delivery.execute, number, guard, undefined, undefined, undefined, promotion.preflight)
            : await assignUnownedIssue(store, delivery.execute, number, guard, currentLane, undefined, undefined,
                pr ? undefined : () => assertCheckoutOwner(store, delivery.execute, issue, currentCheckoutOwner(delivery, issue.key)));
    }
    guard();
    const latest = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
    return { owners, prerequisites: latest?.prerequisites || [], lane: issue.pickupStatus || '' };
}

export function linkedOwnershipApplies(job: TicketJob, pr: number) {
    return job.pr === pr && job.existingPR && !job.admittedAssignees && ['queued','watching'].includes(job.status);
}
