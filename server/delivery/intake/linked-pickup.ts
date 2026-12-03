import { relinkedTrackerLane } from './dependency-bots/relinked-tracker-lane';
import { dashboardBlock, dashboardDisposition } from './dependency-bots/dashboard-identity';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import type { AssignedIssue } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { IntakeContext } from './admission';
import { linkedOwnershipApplies, pickupBlocker, pickupOwners } from './pickup-owners';
import { holdReason } from '../../office/project-holds';
import { handsOff } from '../harness/scope';
import { issueAssignees } from '../../github/identity/issue-assignees';

/** Resolve the already discovered PR against this pass's issue evidence. A missing verification suppresses ordinary admission too. */
export function linkedPickup(context: IntakeContext, delivery: GitHubDelivery, issues: AssignedIssue[], linked: Set<string>) {
    return async (key: string, pr: number, native: boolean) => {
        linked.add(key);
        const { state, store } = context;
        const job = state.jobs?.find(row => row.key === key && row.status !== 'cancelled');
        if (dashboardBlock(store.project.repository, key, issues.find(row => row.key === key)?.dashboardDisposition)) return false;
        if (job && (job.pr !== pr || !job.existingPR)) return false;
        if (!context.pickup.enabled || !state.enabled || store.state.paused || store.state.draining) return false;
        if (job && !linkedOwnershipApplies(job, pr)) {
            const live = issues.find(row => row.key === key);
            if (!live || !native || holdReason(store.project, key) || holdReason(store.project, `GH-${pr}`) || pendingIssueAssignment(store, Number(key.slice(3)))) return false;
            if (job.status === 'blocked') {
                return job.stage === 'lead-pr' && job.detail === 'Error: PR repository or target does not match this project' &&
                    !job.prerequisites?.length && !state.listener.reviews.some(review => review.key === key && (review.prerequisiteError || review.status === 'interrupted')) &&
                    ['Ready', 'In progress', 'In review'].includes(live.pickupStatus || '');
            }
            return job.status === 'queued' || job.status === 'watching';
        }
        if (job && !handsOff(store)) return false;
        const adopted = state.adoptions?.find(a => a.status === 'adopted' && a.pr === pr && `GH-${a.issue}` === key);
        if (!context.pickup.enabled || !native && (job || !adopted)) return false;
        let issue = issues.find(row => row.key === key);
        if (adopted) {
            // A specialist may have created and assigned its issue after the inventory was read.
            const number = Number(key.slice(3)), current = await delivery.api(`issues/${number}`);
            const owners = issueAssignees(current?.assignees), url = `https://github.com/${store.project.repository}/issues/${number}`;
            if (!owners?.length || current.pull_request || current.state !== 'open' || current.number !== number || current.html_url !== url) return false;
            const board = await delivery.engine.github.board();
            const cards = board?.items.filter(card => card.repository === store.project.repository && card.number === number && card.url === url);
            if (!board || board.error || cards?.length !== 1) return false;
            const lane = cards[0].status;
            if (lane !== 'In review' && !(lane === 'In progress' && native && !job && adopted.bot === 'pin-courier')) return false;
            issue = { dashboardDisposition: dashboardDisposition(store.project.repository, current), key, url, assignees: owners, assignee: owners[0], summary: current.title, status: 'open', statusId: '',
                updated: current.updated_at, type: 'GitHub issue', subtask: false, pickupStatus: lane };
        }
        if (!issue) return false;
        const observed = issue;
        try {
            const pull = await delivery.api(`pulls/${pr}`);
            if (pull.number !== pr || pull.html_url !== `https://github.com/${store.project.repository}/pull/${pr}` ||
                pull.base?.repo?.full_name !== store.project.repository || !pull.head?.sha || pull.state !== 'open' || pull.merged_at) return false;
            const progress = !!adopted && observed.pickupStatus === 'In progress' && await relinkedTrackerLane(store, delivery.execute, adopted, pull);
            const verified = await pickupOwners(context, delivery, observed, pr, progress);
            if (!verified?.owners.length) return false;
            return store.transaction(() => {
                if (pickupBlocker(context, observed, pr, progress) || pendingIssueAssignment(store, Number(key.slice(3)))) return false;
                if (job) {
                    if (!linkedOwnershipApplies(job, pr)) return false;
                    job.admittedAssignees = [...verified.owners];
                } else {
                    delivery.enqueue(key, pr, verified.lane, { kind: 'linked-pr', reference: `https://github.com/${store.project.repository}/pull/${pr}` }, verified.owners);
                    const admitted = delivery.jobs.find(row => row.key === key && row.pr === pr && row.status !== 'cancelled')!;
                    if (verified.prerequisites.length) admitted.prerequisites = structuredClone(verified.prerequisites);
                }
                return true;
            });
        } catch (error) {
            const detail = `${key} linked PR #${pr} waits for assignment: ${String(error)}`;
            if (!store.state.events.some(event => event.kind === 'pickup-assignment-held' && event.message === detail))
                store.emit('pickup-assignment-held', detail, 'pm', key);
            return false;
        }
    };
}
