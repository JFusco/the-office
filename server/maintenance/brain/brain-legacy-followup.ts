import { assignProducedIssue } from '../assign-produced-issue';
import { assignmentIntent } from '../../github/assign-unowned-issue';
import { ownershipRefusal } from '../publication/maintenance-effect';
import { followupOwner } from './brain-followup-run';
import { blockerProvenance } from './brain-repair-issue';
import { legacyIssueAssignmentMatches, repairInPickupLane } from './repair-assignment-readback';
import { readRepairIssue } from './repair-ownership';
import type { Execute } from '../../delivery/board/project-graphql';
import type { Store } from '../../store/store';
import type { Engine } from '../../scheduling/engine';
import type { MaintenanceRun } from '../../../src/shared';

/** A legacy writable worker is never relaunched. Its already saved handoff can still route. */
export function legacyHandoffRecorded(run: MaintenanceRun): boolean {
    const followup = run.blockerFollowup;
    return !!followup && !followup.publicationVersion &&
        (!!followup.human || !!followup.verifiedIssue || !!followup.assignment ||
            run.steps.some(step => step.stage === 'maintenance-blocker'));
}

/** Resume only the landed #861 issue-kind assignment behind a saved legacy worker result. */
export async function finishLegacyFollowup(store: Store, engine: Engine, execute: Execute, run: MaintenanceRun, lane: string) {
    const followup = run.blockerFollowup!, number = followup.issue, human = followup.human;
    const step = run.steps.filter(item => item.stage === 'maintenance-blocker' && !item.publicationVersion);
    if (!number || !human || step.length !== 1 || step[0].result.outcome !== 'passed' ||
        followup.verifiedIssue !== undefined && followup.verifiedIssue !== number ||
        followup.assignment && followup.assignment.lane !== lane)
        throw new Error('The legacy Brain follow-up needs its original saved worker handoff');
    const id = assignmentIntent(store, number), prior = store.getEffect<{ assignees: string[] }>(id);
    if (followup.assignment && (followup.assignment.id !== id || !prior) ||
        prior && (!legacyIssueAssignmentMatches(store, number, id, human, prior) || prior.dispatchedAt && !followup.assignment))
        throw new Error('The legacy Brain follow-up assignment does not match its saved handoff');
    const identity = { number, url: `https://github.com/${store.project.repository}/issues/${number}`, nodeId: followup.verifiedIssueNode };
    const owner = followupOwner(store, run, lane)(number);
    const current = () => run.blockerFollowup === followup && followup.issue === number && followup.human === human &&
        !owner.current() && !ownershipRefusal(store, owner);
    if (!current()) throw new Error('Maintenance no longer owns this issue handoff');
    const { live } = await readRepairIssue(store, execute, identity);
    identity.nodeId = live.node_id;
    const checkedExecute: Execute = async (program, args, options) => {
        const result = await execute(program, args, options);
        if (program === 'gh' && args[1] === `repos/${store.project.repository}/issues/${number}`) {
            const value = JSON.parse(result);
            if (value.node_id !== identity.nodeId) throw new Error('The recorded repair issue node changed');
        }
        return result;
    };
    const assigned = await assignProducedIssue(store, checkedExecute, {
        number, human, marker: blockerProvenance(run.id), receipts: step[0].result.receipts, current,
        bind: () => {
            followup.verifiedIssue = number;
            followup.verifiedIssueNode = identity.nodeId;
            store.save();
        },
        onClaim: id => { followup.assignment = { id, lane }; },
        verifyLane: async () => {
            if (!await repairInPickupLane(store, engine, number, lane))
                throw new Error('Repair issue pickup lane read-back did not match');
        },
    });
    if (!await repairInPickupLane(store, engine, number, lane))
        throw new Error('Repair issue pickup lane read-back did not match');
    const observed = await readRepairIssue(store, execute, identity);
    if (!assigned.length || !assigned.every(human => observed.humans.some(login => login.toLowerCase() === human.toLowerCase())) || !current())
        throw new Error('Maintenance no longer owns this issue handoff');
    followup.status = 'completed';
    followup.detail = `Source blocker routed to GH-${number} for normal ownership intake. Nightly refresh is still incomplete; its gate and failures are preserved.`;
    store.emit('maintenance-blocker-routed', followup.detail, 'pm');
}
