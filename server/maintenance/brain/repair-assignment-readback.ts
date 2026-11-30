import type { AssignedIssue, EffectIntent } from '../../../src/shared';
import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../store/store';
import type { Engine } from '../../scheduling/engine';
import type { Execute } from '../../delivery/board/project-graphql';
import { heldBy } from '../../github/quota-hold';
import { assignmentIntent } from '../../github/assign-unowned-issue';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import { holdsFor } from '../../office/project-holds';
import { candidateOwner } from '../candidate-ownership';
import { hasHuman, readRepairIssue } from './repair-ownership';

export async function repairInPickupLane(store: Store, engine: Engine, number: number, lane: string) {
    const repository = store.project.repository, url = `https://github.com/${repository}/issues/${number}`;
    const board = await engine.github.board();
    const cards = board?.items.filter(item => item.repository === repository && item.number === number);
    return board && !board.error && cards?.length === 1 && cards[0].url === url && cards[0].status === lane;
}

/** #861's original issue-kind Effect belongs to the one saved worker handoff for this issue. */
export function legacyIssueAssignmentMatches(store: Store, number: number, id: string, human: string,
    effect: EffectIntent<{ assignees: string[] }> | undefined): boolean {
    return id === assignmentIntent(store, number) && effect?.id === id && effect.operation === 'github-issue-assign' &&
        effect.work.projectId === store.project.id && effect.work.kind === 'issue' && effect.work.id === String(number) &&
        effect.target === `https://github.com/${store.project.repository}/issues/${number}` && effect.attemptId === id &&
        effect.authorization === 'office-harness' && isDeepStrictEqual(effect.payload, { assignees: [human] }) &&
        isDeepStrictEqual(effect.expectedState, { assignees: [] });
}

/** Finish the worker's verified handoff after its own assignment response was lost. This route can only read. */
export async function readBackRepairAssignments(store: Store, engine: Engine, execute: Execute, issues: AssignedIssue[]) {
    if (store.project.id !== 'brain') return;
    for (const run of store.state.maintenance?.runs ?? []) {
        const followup = run.blockerFollowup, binding = followup?.assignment, number = followup?.verifiedIssue, human = followup?.human;
        if (followup?.publicationVersion || !binding || !human || !number) continue;
        const nodeId = followup.verifiedIssueNode;
        const url = `https://github.com/${store.project.repository}/issues/${number}`, key = `GH-${number}`;
        const current = () => {
            const pickup = store.state.coordination?.pickup ?? { enabled:true, status:'Ready' };
            return !store.state.paused && !store.state.draining && store.state.coordination?.enabled === true && pickup.enabled && pickup.status === binding.lane &&
                run.status === 'reconciled' && !run.retirement && run.blockerFollowup === followup && followup.assignment === binding &&
                followup.issue === number && followup.verifiedIssue === number && followup.human === human && followup.verifiedIssueNode === nodeId &&
                ['blocked', 'interrupted'].includes(followup.status) && !candidateOwner(store.state, holdsFor(store.project), number) &&
                binding.id === assignmentIntent(store, number) && !pendingIssueAssignment(store, number, binding.id);
        };
        const observed = issues.find(issue => issue.key === key && issue.url === url && !issue.observationOnly && issue.pickupStatus === binding.lane);
        if (!current() || !observed?.assignees?.some(login => login.toLowerCase() === human.toLowerCase())) continue;
        const effect = store.getEffect<{assignees: string[]}>(binding.id);
        if (!effect?.dispatchedAt || !['dispatching','uncertain','verified'].includes(effect.status) ||
            !legacyIssueAssignmentMatches(store, number, binding.id, human, effect)) continue;
        try {
            let observation: { verified: boolean; receipt: { assignees: string[] } } | undefined;
            const read = async () => {
                const { humans } = await readRepairIssue(store, execute, { number, url, nodeId });
                observation = { verified: current() && hasHuman(humans, human), receipt: {assignees: humans} };
                return observation;
            };
            if (!await reconcileGitHubWrite(store, binding.id, read)) continue;
            // A competing reader can settle the Effect while our own live observation disagrees.
            const live = observation ?? await read();
            if (!live.verified || !await repairInPickupLane(store, engine, number, binding.lane)) continue;
            const final = await read();
            if (!final.verified) continue;
            observed.assignees = final.receipt.assignees;
            observed.assignee = final.receipt.assignees[0];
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
