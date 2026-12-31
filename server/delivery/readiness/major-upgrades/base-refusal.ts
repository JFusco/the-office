import { qaProof } from './supplemental-evidence';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { continuationArtifacts } from '../../recovery/implementation/continuation-evidence';
import { stoppedAt } from '../../stopped-card/eligible';
import { regressionCases } from './paired-selection';

/** Only a terminated, read-only case selection whose sole finding was stale integration.
 * The result can request another observation. It never supplies the candidate or QA credit. */
export function baseRefusal(store: Store, job: TicketJob) {
    const card = job.stoppedCard;
    if (job.status !== 'blocked' || job.stage !== 'validate' || job.stop || !card || card.stop !== stoppedAt(job) ||
        job.steps.some(step => step.major || step.supplementalQA || step.supplementalRefusal ||
            ['validate', 'major-checks-refused', 'major-review-refused'].includes(step.stage))) return false;
    const workers = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-major-checks') ?? [];
    const worker = workers.at(-1);
    const proof = (w: typeof workers[number]) => {
        const root = continuationArtifacts(store, w.id, ['assignment.json'])[0].value.scope.worktree;
        return qaProof(store, job, w, root).result;
    };
    // A second refusal for this head is a decision, even if the model repeats the same finding.
    if (workers.slice(0, -1).some(w => {
        try { return proof(w).commit === job.head; }
        catch { return true; }
    })) return false;
    if (!worker || worker.role !== 'qa' || worker.status !== 'blocked' || worker.executionStatus !== 'completed' ||
        !(Date.parse(worker.endedAt) <= Date.parse(job.updatedAt!))) return false;
    try {
        const result = proof(worker);
        if (result.outcome !== 'blocked' || result.commit !== job.head || result.receipts.length ||
            result.resolution || result.prerequisites?.length || result.paidRuns ||
            result.findings.length !== 1 || result.findings[0].id !== 'current-base-validation' ||
            result.findings[0].status !== 'open' || !result.blocker || job.detail !== 'Major upgrade needs attention. ' + result.blocker) return false;
        regressionCases(result);
        return true;
    } catch { return false; }
}
