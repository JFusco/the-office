import type { AssignedIssue } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { Engine } from '../../scheduling/engine';
import type { Execute } from '../../delivery/board/project-graphql';
import { heldBy } from '../../github/quota-hold';
import { assignmentIntent } from '../../github/assign-unowned-issue';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { holdsFor } from '../../office/project-holds';
import { candidateOwner } from '../candidate-ownership';

export async function repairInPickupLane(store: Store, engine: Engine, number: number, lane: string) {
    const repository = store.project.repository, url = `https://github.com/${repository}/issues/${number}`;
    const board = await engine.github.board();
    const cards = board?.items.filter(item => item.repository === repository && item.number === number);
    return board && !board.error && cards?.length === 1 && cards[0].url === url && cards[0].status === lane;
}

/** Finish the worker's verified handoff after its own assignment response was lost. This route can only read. */
export async function readBackRepairAssignments(store: Store, engine: Engine, execute: Execute, issues: AssignedIssue[]) {
    if (store.project.id !== 'brain') return;
    for (const run of store.state.maintenance?.runs ?? []) {
        const followup = run.blockerFollowup, binding = followup?.assignment, number = followup?.verifiedIssue, human = followup?.human;
        if (!binding || !human || !number) continue;
        const url = `https://github.com/${store.project.repository}/issues/${number}`, key = `GH-${number}`;
        const current = () => {
            const pickup = store.state.coordination?.pickup ?? { enabled:true, status:'Ready' };
            return !store.state.paused && !store.state.draining && store.state.coordination?.enabled && pickup.enabled && pickup.status === binding.lane &&
                run.status === 'reconciled' && !run.retirement && run.blockerFollowup === followup && followup.assignment === binding &&
                followup.issue === number && followup.verifiedIssue === number && followup.human === human &&
                ['blocked', 'interrupted'].includes(followup.status) && !candidateOwner(store.state, holdsFor(store.project), number) &&
                binding.id === assignmentIntent(store, number) && !pendingIssueAssignment(store, number, binding.id);
        };
        const observed = issues.find(issue => issue.key === key && issue.url === url && !issue.observationOnly && issue.pickupStatus === binding.lane);
        if (!current() || !observed?.assignees?.some(login => login.toLowerCase() === human.toLowerCase())) continue;
        const effect = store.getEffect<{assignees: string[]}>(binding.id);
        if (!effect?.dispatchedAt || !['dispatching','uncertain','verified'].includes(effect.status) || effect.operation !== 'github-issue-assign' ||
            effect.work.projectId !== store.project.id || effect.work.kind !== 'issue' || effect.work.id !== String(number) || effect.target !== url ||
            effect.attemptId !== binding.id || effect.authorization !== 'office-harness' ||
            effect.payload.assignees?.length !== 1 || effect.payload.assignees[0] !== human) continue;
        try {
            let observation: { verified: boolean; receipt: { assignees: string[] } } | undefined;
            const read = async () => {
                const issue = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/issues/${number}`], {cwd:store.project.repo,readOnly:true}));
                const owners = issueAssignees(issue.assignees);
                observation = { verified: !!owners?.some(login => login.toLowerCase() === human.toLowerCase()) && issue.number === number &&
                    issue.html_url === url && !issue.pull_request && issue.state === 'open', receipt: {assignees:owners ?? []} };
                return observation;
            };
            if (!await reconcileGitHubWrite(store, binding.id, read)) continue;
            // A competing reader can settle the Effect while our own live observation disagrees.
            const live = observation ?? await read();
            if (!live.verified || !await repairInPickupLane(store, engine, number, binding.lane) || !current()) continue;
            observed.assignees = live.receipt.assignees;
            observed.assignee = live.receipt.assignees[0];
        } catch (error) {
            if (heldBy(error)) throw error;
            const detail = `Assignment read-back for ${key} could not finish: ${String(error)}`;
            if (followup.detail !== detail) {
                followup.detail = detail;
                store.emit('maintenance-blocker-followup', detail, 'pm');
            }
            continue;
        }
        followup.status = 'completed';
        followup.detail = `Source blocker routed to ${key}. The original assignment and pickup lane were read back after interruption.`;
        store.emit('maintenance-blocker-routed', followup.detail, 'pm');
    }
}
