import { dashboardBlock } from './dependency-bots/dashboard-identity';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { withGitHubSource } from '../../github/call-scope';
import type { Coordinator } from '../../scheduling/coordination';
import { GitHubDelivery } from '../pipeline/github-delivery';
import { admit, type Admission } from './admission';
import { admissionBlocker } from './admission-blocker';
import { automaticLane } from './automatic-lane';
import type { AssignedIssue, AssignmentReview } from '../../../src/shared';

/** Repeated at the end of a queued review, including after every asynchronous PR read. */
export function reviewAdmission(context: Coordinator, review: AssignmentReview, issue: AssignedIssue, pr = 0): Admission | undefined {
    const input = { key: review.key, workRequested: review.workRequested, prerequisites: review.prerequisites ?? [], featureBinding: review.featureBinding, issue };
    const { store, state } = context;
    const reason = dashboardBlock(store.project.repository, issue.key, issue.dashboardDisposition) || review.prerequisiteError || (!state.enabled || store.state.paused || store.state.draining ? 'Project intake is inactive' : '') ||
        (issue.key !== review.key || issue.observationOnly || !issue.assignee ? 'The issue has no current intake assignment' : '') ||
        (review.workRequested === 'automatic' && !automaticLane(context, issue) ? 'The automatic pickup rule changed' : '') ||
        (state.requests?.some(r => r.key === issue.key && ['queued','working'].includes(r.status)) ? 'Another request owns this issue' : '') ||
        (pendingIssueAssignment(store, Number(issue.key.slice(3))) ? 'An issue assignment awaits verification' : '');
    return reason ? { status: 'held', detail: reason, owner: '' } : admissionBlocker(context, input, store.clock.now(), pr);
}

export async function admitQueuedReview(context: Coordinator, review: AssignmentReview, issue: AssignedIssue) {
    const delivery = new GitHubDelivery(context.store, context.engine, context.execute);
    const initial = reviewAdmission(context, review, issue);
    if (initial) { Object.assign(review, initial); return; }
    let linked = false;
    await withGitHubSource('discovery', () => delivery.discover([issue], undefined, async (key, pr, native) => {
        if (key !== issue.key) return false;
        linked = true;
        if (!native || reviewAdmission(context, review, issue, pr)) return false;
        return delivery.routeExisting(key, pr, issue.assignees ?? [issue.assignee], () => !reviewAdmission(context, review, issue, pr), review.id);
    }));
    context.store.transaction(() => {
        const blocker = reviewAdmission(context, review, issue);
        if (blocker) { Object.assign(review, blocker); return; }
        if (linked) {
            Object.assign(review, { status: 'held', detail: 'The linked pull request awaits verified ownership.', owner: '' });
            return;
        }
        Object.assign(review, admit(context, delivery, { key: review.key, workRequested: review.workRequested,
            prerequisites: review.prerequisites ?? [], featureBinding: review.featureBinding, issue }, context.store.clock.now()));
    });
}
