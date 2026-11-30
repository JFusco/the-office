import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import type { MaintenanceResult, MaintenanceRun } from '../../src/shared';
import { humanDefaultAssignee } from '../github/identity/human-default-assignee';
import { assignProducedIssue } from './assign-produced-issue';

export function pinProposalAssignment(store: Store, run: MaintenanceRun, step: number, sourceIssue: number) {
    (run.proposalAssignments ??= []).push({ step, human: humanDefaultAssignee(store), sourceIssue });
}

/** A previously saved proposal without an assignment grant is historical evidence. */
export async function assignProposalIssue(store: Store, execute: Execute, run: MaintenanceRun, proposal: MaintenanceResult) {
    const binding = run.proposalAssignments?.find(entry => run.steps[entry.step]?.result === proposal);
    if (!binding || binding.owners) return;
    if (proposal.outcome !== 'passed' || proposal.candidates.length !== 1) throw new Error('A verified maintenance proposal is required');
    binding.owners = await assignProducedIssue(store, execute, {
        number: proposal.candidates[0].issue, human: binding.human, sourceIssue: binding.sourceIssue,
        marker: `Office maintenance proposal ${run.id} step ${binding.step}`, receipts: proposal.receipts,
        bind: () => { if (!binding.verifiedIssue) { binding.verifiedIssue = proposal.candidates[0].issue; store.save(); } },
        current: () => run.status === 'working' && run.steps[binding.step]?.result === proposal && !binding.owners,
    });
    store.save();
}

export function handoffProposalIssue(run: MaintenanceRun, proposal: MaintenanceResult) {
    const binding = run.proposalAssignments?.find(entry => run.steps[entry.step]?.result === proposal);
    if (binding?.owners) binding.handedOff = true;
}
