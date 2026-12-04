import { isDeepStrictEqual } from 'node:util';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';
import { publishedStep } from './published-step';
import type { Store } from '../../store/store';
import type { Finding, StageResult, TicketJob, WorkClaim } from '../../../src/shared';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { onlyMetadataAdvisories } from './metadata-advisories';

const uniquelyAdvisory = (findings: Finding[], id: string) => {
    const matches = findings.filter(finding => finding.id === id);
    return matches.length === 1 && matches[0].advisory === true && matches[0].status === 'open';
};

/** The PM decision must belong to the worker and completed claim that produced the accepted update. */
function acceptedUpdate(store: Store, job: TicketJob, index: number, decisionAt: string): boolean {
    const { result, workerId } = job.steps[index], at = Date.parse(decisionAt);
    const workers = (store.state.workLog ?? []).filter(worker => worker.requestId === job.id && worker.ticket === job.key &&
        worker.role === 'developer' && worker.stage === 'github-update-base' && worker.status === 'completed' &&
        (!workerId || worker.id === workerId) && !!worker.endedAt && Date.parse(worker.endedAt) <= at);
    return workers.filter(worker => {
        try {
            const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(worker.claimId!) as { body: string } | undefined;
            const claim = row && JSON.parse(row.body) as WorkClaim;
            if (!claim || claim.work.projectId !== store.project.id || claim.work.kind !== 'delivery' || claim.work.id !== job.id ||
                claim.stage !== 'update-base' || claim.lane !== 'delivery' || claim.status !== 'completed' ||
                Date.parse(claim.claimedAt) > Date.parse(worker.startedAt) || !(at <= Date.parse(claim.endedAt ?? ''))) return false;
            const native = continuationWorkerProof(store, job, worker, false, job.worktree).result as StageResult;
            return (['outcome', 'commit', 'worktree', 'branch', 'prId', 'findings', 'evidence', 'receipts'] as const)
                .every(key => isDeepStrictEqual(native[key], result[key]));
        } catch { return false; }
    }).length === 1;
}

/** Advisory continuity for metadata only, through the ordinary accepted conflict update and its publication. */
export function conflictMetadataAdvisories(store: Store, job: TicketJob, companions: Finding[], authoredHead?: string): Set<string> {
    const empty = new Set<string>(), steps = job.steps, last = steps.at(-1);
    if (!companions.length || job.repairReason !== 'conflicts' || job.stoppedBaseUpdate ||
        last?.stage !== 'lead-pr' || last.result.commit !== job.head || last.result.prId !== job.pr ||
        !['blocked', 'failed'].includes(last.result.outcome) || last.result.resolution || !onlyMetadataAdvisories(job, companions)) return empty;

    const index = steps.map(step => step.stage).lastIndexOf('update-base');
    const update = steps[index]?.result;
    const decision = job.decisions?.filter(entry => entry.stage === 'update-base').at(-1);
    if (!update || update.outcome !== 'passed' || !/^[a-f0-9]{40}$/.test(job.head) || update.commit !== job.head ||
        update.branch !== job.branch || update.worktree !== job.worktree || update.prId !== job.pr ||
        !update.evidence.some(evidence => evidence.kind === 'checks' && evidence.commit === job.head) ||
        hasUncertainEffects('update-base', update) || decision?.role !== 'pm' ||
        decision.approach.plan !== 'none' || decision.approach.review !== 'none' || decision.approach.validation !== 'developer-checks' ||
        !job.skippedStages?.review || !job.skippedStages.validate ||
        steps.filter(step => step.stage === 'update-base' && step.result.commit === job.head).length !== 1) return empty;

    const reviewIndex = steps.map(step => step.stage).lastIndexOf('review'), review = steps[reviewIndex]?.result;
    if (reviewIndex >= index || !review || review.outcome !== 'passed' || !/^[a-f0-9]{40}$/.test(review.commit) ||
        review.commit === job.head || authoredHead && review.commit !== authoredHead || review.branch !== job.branch || review.worktree !== job.worktree ||
        hasUncertainEffects('review', review) || steps.slice(index + 1).some(step => step.stage === 'validate')) return empty;
    const before = steps.slice(reviewIndex + 1, index);
    if (!before.some(step => publishedStep(job, step, review.commit)) ||
        before.some(step => ['implement', 'scope-repair', 'update-base'].includes(step.stage)) ||
        !acceptedUpdate(store, job, index, decision.at)) return empty;
    const published = steps.slice(index + 1).findIndex(step => publishedStep(job, step, job.head));
    if (published < 0 || !steps.slice(index + 2 + published).some(step => step.stage === 'prepare-pr' &&
        step.result.outcome === 'passed' && step.result.commit === job.head && step.result.prId === job.pr && !hasUncertainEffects(step.stage, step.result))) return empty;

    return new Set(companions.filter(finding =>
        uniquelyAdvisory(last.result.findings, finding.id) && uniquelyAdvisory(review.findings, finding.id) &&
        uniquelyAdvisory(update.findings, finding.id) && steps.slice(reviewIndex + 1).every(step => {
            const matches = step.result.findings.filter(note => note.id === finding.id);
            return !matches.length || matches.length === 1 && matches[0].status === 'open' && matches[0].advisory !== false;
        })).map(finding => finding.id));
}
