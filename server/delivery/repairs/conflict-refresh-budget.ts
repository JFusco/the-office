import { digest } from '../../store/readback-evidence';
import type { StageResult, TicketJob } from '../../../src/shared';
import { namedRepairIds } from '../findings/repair-scope';
import { publishedStep } from '../publication/published-step';

type Step = TicketJob['steps'][number];
const writerStages = new Set(['implement', 'scope-repair', 'update-base']);
const publicationStages = new Set(['draft', 'prepare-pr', 'lead-pr', 'merge', 'conflict-readback']);

function unpublished(job: TicketJob, result: StageResult): boolean {
    return result.prId === 0 && result.branch === job.branch && result.worktree === job.worktree && /^[a-f0-9]{40}$/.test(result.commit);
}

/** A review or validation reads the last writer's head. Every intervening read must still be on that candidate. */
function requestedOnCandidate(job: TicketJob, index: number): boolean {
    const request = job.steps[index];
    if (writerStages.has(request.stage)) return true;
    if (request.stage !== 'review' && request.stage !== 'validate') return false;
    for (let i = index - 1; i >= 0; i--) {
        const { stage, result } = job.steps[i];
        if (!unpublished(job, result) || result.commit !== request.result.commit) return false;
        if (writerStages.has(stage)) return result.outcome === 'passed';
        if (stage !== 'review' && stage !== 'validate' && stage !== 'preview') return false;
    }
    return false;
}

function sourceRequest(job: TicketJob, step: Step | undefined): string[] | null {
    if (!step || !unpublished(job, step.result) || step.result.paidRuns !== 0) return null;
    const resolution = step.result.resolution;
    if (!Array.isArray(resolution?.findingIds) || !Array.isArray(resolution.evidenceIds)) return null;
    return namedRepairIds(step.result);
}

/** A source repair was requested, written and independently reviewed on this unpublished candidate. */
function sourceRepair(job: TicketJob, i: number): boolean {
    const writer = job.steps[i].result, next = job.steps[i + 1];
    if (!unpublished(job, writer) || writer.outcome !== 'passed' ||
        next?.stage !== 'review' || !['passed', 'blocked', 'failed'].includes(next.result.outcome) ||
        !unpublished(job, next.result) || next.result.commit !== writer.commit) return false;

    const request = job.steps[i - 1];
    const ids = sourceRequest(job, request);
    if (!ids || writer.commit === request.result.commit) return false;
    if (request.stage === 'repair-diagnosis') {
        const prior = job.steps[i - 2];
        const original = sourceRequest(job, prior);
        if (!original || !request.result.approach || !requestedOnCandidate(job, i - 2) || prior.result.commit !== request.result.commit ||
            !original.every(id => ids.includes(id))) return false;
    } else if (!requestedOnCandidate(job, i - 1)) return false;
    return ids.every(id => {
        const dispositions = writer.findings.filter(finding => finding.id === id);
        return dispositions.length === 1 && ['fixed', 'verified'].includes(dispositions[0].status);
    });
}

/** Charge all update-base steps unless the original publication and adjacent source-repair steps prove the exemption. */
export function conflictRefreshesUsed(job: TicketJob): number {
    const boundary = job.steps.findIndex(step => step.result.prId !== 0 || publicationStages.has(step.stage));
    const draft = job.steps[boundary];
    const published = job.existingPR === false && draft && /^[a-f0-9]{40}$/.test(draft.result.commit) && publishedStep(job, draft, draft.result.commit);
    const episode = job.freshTarget, linked = episode?.writer;
    const step = linked && job.steps[linked.index];
    const chargedByStep = step?.stage === 'update-base' && step.workerId === linked?.worker &&
        step.nativeResultSha256 === linked?.digest && digest(step.result) === linked?.digest && step.result.commit === episode?.integrated;
    const reserved = episode && !chargedByStep ? 1 : 0;
    return reserved + job.steps.filter((step, i) => step.stage === 'update-base' && !(published && i < boundary && sourceRepair(job, i))).length;
}
