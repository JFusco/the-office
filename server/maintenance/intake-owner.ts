import type { Store } from '../store/store';
import type { MaintenanceResult, MaintenanceRun } from '../../src/shared';
import { latestProposalGroup } from './proposal-group';
import { maintenanceSuperseded } from './superseded';

/** The writer validates this evidence after saving its returned proposal. */
function reroutedBeforeEffects(result: MaintenanceResult | undefined): boolean {
    return result?.outcome === 'reroute' && !!result.approach && result.receipts?.length === 0 && !result.checks?.length;
}

/** A pending writer may expose its issue on the board before it returns the number to the Office. */
function cmsOwns(run: MaintenanceRun, issue: number): boolean {
    const versioned = run.publication?.candidates.filter(candidate => candidate.issueDecision);
    for (const candidate of versioned ?? []) {
        if (candidate.link || run.skippedCandidates?.some(skip => skip.index === candidate.index)) continue;
        if (!candidate.issue || candidate.issue.number === issue) return true;
    }
    if (run.stage === 'proposal' && !versioned?.length) {
        const binding = run.proposalAssignments?.at(-1);
        if (binding) {
            const result = run.steps[binding.step]?.result;
            if (!binding.handedOff && !reroutedBeforeEffects(result)) {
                const conflicts = result?.candidates.some(candidate => candidate.issue && candidate.issue !== binding.sourceIssue);
                const bound = binding.verifiedIssue || (!conflicts && binding.sourceIssue);
                if (!bound || bound === issue) return true;
            }
        } else {
            // Older workers had no pre-dispatch binding. A returned number alone did not verify a creation.
            const result = run.steps.at(-1);
            if (result?.stage !== 'proposal' || !reroutedBeforeEffects(result.result)) return true;
        }
    }
    if (run.skippedCandidates?.some(skip => skip.issue === issue)) return false;
    const group = latestProposalGroup(run, issue);
    if (!group) return false;
    const published = versioned?.find(candidate => candidate.proposalStep === group.proposal);
    if (published) return !published.link;
    const binding = run.proposalAssignments?.find(entry => entry.step === group.proposal);
    // Older runs verified the prior draft before recording a subsequent proposal.
    return binding ? !binding.handedOff : group.end === run.steps.length;
}

export function maintenanceIntakeOwner(store: Store, key: string): string | undefined {
    const project = store.project.id, issue = Number(key.slice(3));
    if (project !== 'brain' && project !== 'cms-field-vocabulary') return;
    for (const run of store.state.maintenance?.runs ?? []) {
        const followup = run.blockerFollowup;
        if (project === 'brain' && followup && ['working', 'blocked', 'interrupted'].includes(followup.status)) {
            const result = run.steps.filter(step => step.stage === 'maintenance-blocker').at(-1)?.result;
            const declined = followup.status === 'blocked' && !followup.issue && result?.outcome === 'blocked' && result.receipts.length === 0;
            const owned = followup.publicationVersion === 1 ? followup.routing?.issue?.number : followup.verifiedIssue;
            if (!declined && (!owned || owned === issue)) return run.id;
        }
        if (run.retirement) continue;
        if (run.status !== 'working' && maintenanceSuperseded(store.state, run) &&
            !run.steps.some(step => step.result.receipts?.some(receipt => receipt.uncertain || !receipt.verified))) continue;
        if (run.status === 'completed' || run.status === 'reconciled') continue;
        if (project === 'brain' && run.stage === 'brain-maintenance' && run.startedAt) return run.id;
        if (project === 'cms-field-vocabulary' && cmsOwns(run, issue)) return run.id;
    }
}
