import { landedRepairs, reviewedBase } from './landed-repair';
import { missingCoverage } from './supplemental-evidence';
import { supplementalEnabled } from './supplemental-assignment';
import { dirname, resolve } from 'node:path';
import { completedExecution } from '../../../workers/worker-completion';
import { ownedPath } from '../../../store/readback-evidence';
import { continuationArtifacts, continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import { stoppedAt } from '../../stopped-card/eligible';
import { pairedSelection, regressionCases } from './paired-selection';
import { pairedStage } from './qa-process';
import type { Store } from '../../../store/store';
import type { StageResult, TicketJob } from '../../../../src/shared';

function selectionError(result: StageResult, job: TicketJob) {
    if (job.stop?.kind !== 'unclassified' || job.stop.botRedo || job.stop.majorCheck ||
        result.outcome !== 'passed' || result.blocker || result.findings.length ||
        result.evidence.some(e => e.id === 'supplemental')) return false;
    try { pairedSelection(result, job.head); }
    catch (error) { return error instanceof Error && job.detail === String(error); }
    return false;
}

/** A fresh assignment may correct a selection once per head and once after a review gap.
 * No worker verdict is edited or counted as QA, even if it included valid cases. */
export function selectionReturn(store: Store, job: TicketJob) {
    const review = job.stage === 'lead-pr', card = job.stoppedCard;
    let stage = review ? 'major-review-gap' : 'major-selection-gap';
    if (job.status !== 'blocked' || !review && job.stage !== 'validate' || !card || card.stop !== stoppedAt(job) ||
        card.stage !== job.stage || job.steps.some(s => s.result.commit === job.head &&
            (s.supplementalQA && (!review || !supplementalEnabled()) || s.supplementalRefusal || s.stage === 'major-review' ||
            s.stage === 'major-checks-refused' && !(review && s.supplementalEnvironment) || s.stage === 'major-review-refused'))) return;
    const workers = store.state.workLog ?? [];
    const worker = workers.filter(w => w.requestId === job.id).at(-1);
    if (!worker || !worker.claimId || worker.role !== (review ? 'lead' : 'qa') ||
        worker.stage !== (review ? 'github-major-review' : 'github-major-checks') ||
        worker.executionStatus !== 'completed' || worker.status !== (job.stop ? 'completed' : 'blocked') ||
        !(Date.parse(worker.endedAt) <= Date.parse(job.updatedAt!)) ||
        workers.some(w => w.claimId === worker.claimId && (w.stage.startsWith(pairedStage) ||
            w !== worker && w.stage === worker.stage))) return;
    try {
        if (!completedExecution(store, worker)) return;
        const root = continuationArtifacts(store, worker.id, ['assignment.json'])[0].value.scope.worktree;
        if (dirname(root) !== resolve(store.dataRoot, 'ticket-work', job.id)) return;
        ownedPath(store, root);
        const result: StageResult = continuationWorkerProof(store, job, worker, true, root).result;
        if (result.commit !== job.head || result.receipts.length || result.paidRuns || result.resolution ||
            result.prerequisites?.length || result.evidence.some(e => e.commit !== job.head)) return;
        if (job.stop) {
            if (review || !selectionError(result, job)) return;
        } else {
            const [finding] = result.findings;
            if (result.outcome !== 'blocked' || !result.blocker || job.detail !== 'Major upgrade needs attention. ' + result.blocker) return;
            if (!review && supplementalEnabled() && missingCoverage(result, job)) {
                // A prior observation while the capability was off has no reservation.
                // Ask QA again on the current candidate before any supplemental work.
                stage = 'major-coverage-return';
            } else if (review) {
                const qa = job.steps.filter(s => s.stage === 'major-checks').at(-1);
                if (!qa?.major || qa.result.commit !== job.head || !finding ||
                    result.findings.some(f => f.status !== 'open' || !f.expected.trim()) ||
                    !workers.some(w => w.id === qa.workerId && w.claimId !== worker.claimId &&
                        Date.parse(w.endedAt) <= Date.parse(worker.startedAt))) return;
                if (result.findings.some(f => !/^(?:[a-z0-9-]+-)?regression-coverage$/.test(f.id))) {
                    if (!landedRepairs(store, job).length || !reviewedBase(store, job)) return;
                    stage = 'major-repair-return';
                } else if (result.findings.length !== 1) return;
            } else {
                if (result.findings.length !== 1 || finding.status !== 'open' || finding.id !== 'independent-review') return;
                regressionCases(result);
            }
        }
        if (job.steps.some(s => s.stage === stage && s.result.commit === job.head)) return;
        return { stage, result, workerId: worker.id };
    } catch { return; }
}
