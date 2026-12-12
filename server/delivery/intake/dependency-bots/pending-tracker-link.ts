import type { AssignedIssue, DependabotAdoption } from '../../../../src/shared';
import { pendingIssueAssignment } from '../../../github/pending-issue-assignment';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { IntakeContext } from '../admission';
import { relinkedTrackerLane } from './relinked-tracker-lane';
import { pickupBlocker } from '../pickup-owners';
import { adoptedTrackerHandoff } from './adopted-tracker';

/** Only the ordinary assignment poll supplies current pickup evidence for a tracker that has never had a job. */
export async function pendingTrackerLink(context: IntakeContext, delivery: GitHubDelivery, assigned: AssignedIssue[], record: DependabotAdoption) {
    const { store, state } = context;
    const key = `GH-${record.issue}`, url = `https://github.com/${store.project.repository}/issues/${record.issue}`;
    const rows = assigned.filter(row => row.key === key && row.url === url);
    if (rows.length !== 1) return;
    const issue = rows[0];
    const lane = issue.pickupStatus, progress = lane === 'In progress';
    const eligible = () => issue.pickupStatus === lane && (lane === 'In review' || progress) && (issue.assignees ?? [issue.assignee]).some(Boolean) &&
        record.bot === 'pin-courier' && record.status === 'adopted' && record.url === `https://github.com/${store.project.repository}/pull/${record.pr}` &&
        state.adoptions?.filter(a => a.pr === record.pr || a.issue === record.issue).length === 1 &&
        !state.jobs?.some(job => job.key === key || job.pr === record.pr) && !pendingIssueAssignment(store, record.issue) &&
        !pickupBlocker(context, issue, record.pr, progress);
    // Under triage the adoption is the tracker's handoff in In progress; the In review history proof is for the legacy lane.
    const laneVerified = () => !progress || adoptedTrackerHandoff(store, issue, record.pr) || relinkedTrackerLane(store, delivery.execute, record);
    if (!eligible() || !await laneVerified() || !eligible()) return;
    return {
        eligible,
        async verifyCard() {
            const board = await delivery.engine.github.board();
            const cards = board?.items.filter(card => card.repository === store.project.repository && card.number === record.issue && card.url === url);
            if (!board || board.error || cards?.length !== 1 || cards[0].status !== lane || !await laneVerified() || !eligible())
                throw new Error('The pending Pin Courier tracker no longer has its verified pickup lane');
        },
    };
}

export type PendingTrackerLink = Awaited<ReturnType<typeof pendingTrackerLink>>;
