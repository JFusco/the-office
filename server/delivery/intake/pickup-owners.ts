import { dashboardBlock } from './dependency-bots/dashboard-identity';
import type { AssignedIssue, Prerequisite, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { assignUnownedIssue, assignmentIntent } from '../../github/assign-unowned-issue';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { automaticLane } from './automatic-lane';
import { admissionBlocker } from './admission-blocker';
import type { IntakeContext } from './admission';
import { handsOff } from '../harness/scope';
import { holdReason } from '../../office/project-holds';

export interface PickupOwners { owners: string[]; prerequisites: Prerequisite[]; lane: string }
const stoppedReview = new Set(['blocked','interrupted','working','queued']);

/** A passed check here authorizes one poll decision only. No scheduler claim or external action is acquired. */
export function pickupBlocker(context: IntakeContext, issue: AssignedIssue, pr = 0, relinkedProgress = false): string | undefined {
    const { store, state, pickup } = context;
    const dashboard = dashboardBlock(store.project.repository, issue.key, issue.dashboardDisposition);
    if (dashboard) return dashboard;
    if (issue.observationOnly) return 'Reserved for an existing delivery';
    if (!pickup.enabled || !state.enabled || store.state.paused || store.state.draining) return 'Automatic pickup is inactive';
    const latest = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
    const job = state.jobs?.find(item => item.key === issue.key && item.status !== 'cancelled');
    const linked = !!pr && job?.pr === pr && job.existingPR && handsOff(store);
    const specialist = !!pr && state.adoptions?.some(a => a.status === 'adopted' && a.pr === pr && `GH-${a.issue}` === issue.key);
    if (relinkedProgress && state.jobs?.some(row => row.key === issue.key || row.pr === pr)) return 'Prior delivery owns the relinked tracker';
    if (!automaticLane(context, issue) && !(linked && ['Backlog','Ready','In progress','In review'].includes(issue.pickupStatus || '')) &&
        !(specialist && (issue.pickupStatus === 'In review' || relinkedProgress && !job && issue.pickupStatus === 'In progress'))) return 'Issue is outside its pickup lane';
    if (latest?.prerequisiteError || latest && (stoppedReview.has(latest.status) || latest.status === 'owned' && !linked)) return 'Intake is stopped or already owned';
    if (pr && holdReason(store.project, `GH-${pr}`)) return 'The linked pull request is held';
    if (state.requests?.some(r => r.key === issue.key && ['queued','working'].includes(r.status))) return 'A request already owns this issue';
    return admissionBlocker(context, { key: issue.key, workRequested: 'automatic', prerequisites: [...(job?.prerequisites || []), ...(latest?.prerequisites || [])] }, store.clock.now(), pr)?.detail;
}

export async function pickupOwners(context: IntakeContext, delivery: GitHubDelivery, issue: AssignedIssue, pr = 0, relinkedProgress = false): Promise<PickupOwners | undefined> {
    if (pickupBlocker(context, issue, pr, relinkedProgress)) return;
    const { store, state } = context, number = Number(issue.key.slice(3));
    const guard = () => {
        const reason = pickupBlocker(context, issue, pr, relinkedProgress);
        if (reason) throw new Error(reason);
    };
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
        owners = await assignUnownedIssue(store, delivery.execute, number, guard, currentLane);
    }
    guard();
    const latest = state.listener.reviews.slice().reverse().find(row => row.key === issue.key);
    return { owners, prerequisites: latest?.prerequisites || [], lane: issue.pickupStatus || '' };
}

export function linkedOwnershipApplies(job: TicketJob, pr: number) {
    return job.pr === pr && job.existingPR && !job.admittedAssignees && ['queued','watching'].includes(job.status);
}
