import { handsOff } from '../harness/scope';
import { conflictFindingClassification } from '../repairs/conflict-repair';
import type { Store } from '../../store/store';
import type { Finding, StageResult, TicketJob } from '../../../src/shared';

type Job = Pick<TicketJob, 'stage' | 'head' | 'steps' | 'repairCycle' | 'repairReason'>;

/**
 * Whether an open finding on a stage's passed result is another stage's to settle, so it does not veto that
 * result. On a project that is not hands-off the finding gates otherwise hold; on a hands-off project this is
 * always false and that project's own rules apply (`findingsBlock`). A finding the stage raised itself is its own.
 * - draft: a note the draft worker marked `advisory: true`, unless the result classifies its open findings as an
 *   integration conflict, which keeps the published-draft conflict route. The readiness review that follows
 *   sees the note and judges it; an open finding in that review's own result keeps the pull request from merging.
 * - prepare-pr: that draft note, still open and advisory, on the head the draft published. The reserved `checks`
 *   finding stays with the provider read that decides it (`preparationChecksPending`).
 * - update-base: a finding the readiness review before this result left open on the head the base update started
 *   from, such as required checks still running. While a repair still has findings pending, and in a conflict
 *   repair, every finding is the base update's own.
 */
export function unownedFinding(store: Pick<Store, 'project'>, job: Job, result: StageResult, finding: Finding): boolean {
    if (handsOff(store) || finding.status !== 'open') return false;
    if (job.stage === 'draft') return finding.advisory === true && !conflictFindingClassification(result);
    if (job.stage === 'prepare-pr') return finding.advisory === true && finding.id !== 'checks' && draftNoteIds(job, result).has(finding.id);
    if (job.stage === 'update-base') return job.repairReason !== 'conflicts' && !job.repairCycle?.pendingFindingIds?.length && leadOpenIds(job, result).has(finding.id);
    return false;
}

/** The last result of a stage saved before this one, or before every saved step when this one is not saved. */
function lastBefore(job: Job, result: StageResult, stage: string): StageResult | undefined {
    const at = job.steps.map(step => step.result).lastIndexOf(result);
    return job.steps.slice(0, at < 0 ? job.steps.length : at).filter(step => step.stage === stage).at(-1)?.result;
}

/** The advisory notes the job's last passed draft left open on the current head. */
function draftNoteIds(job: Job, result: StageResult): Set<string> {
    const draft = lastBefore(job, result, 'draft');
    if (draft?.outcome !== 'passed' || !job.head || draft.commit !== job.head) return new Set();
    return new Set(draft.findings.filter(f => f.status === 'open' && f.advisory === true).map(f => f.id));
}

/** The findings the job's last readiness review left open on the current head. */
function leadOpenIds(job: Job, result: StageResult): Set<string> {
    const lead = lastBefore(job, result, 'lead-pr');
    if (!lead || !job.head || lead.commit !== job.head) return new Set();
    return new Set(lead.findings.filter(f => f.status === 'open').map(f => f.id));
}
