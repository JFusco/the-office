import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { artifact, digest } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { officeQAEvidenceGap, comparativeQAEvidenceGap } from '../../../qa/report-evidence';
import { officeQADirectory } from '../../../qa/assignment';
import { withoutReviewAdvisories } from '../../findings/review-advisories';
import type { Store } from '../../../store/store';
import type { TicketJob, HarnessRequest } from '../../../../src/shared';

export const refusal = 'Each QA case needs saved current-head evidence';

/** The original execution authenticates the reported identities. The operator and reader separately bind the saved bytes. */
export function originalCase(store: Store, job: TicketJob, request: HarnessRequest) {
    const selection = request.qaCaseSelection!;
    const index = job.steps.length - 1, step = job.steps[index], result = step?.result;
    const workers = (store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-validate');
    const worker = workers.at(-1);
    if (!worker || worker.id !== request.head || workers.filter(w => w.id === worker.id).length !== 1 ||
        worker.role !== 'qa' || worker.status !== 'completed' || !completedExecution(store, worker) ||
        step?.stage !== 'validate' || !result?.qa || result.qa.version !== 2 || result.qa.validation !== 'independent-checks' ||
        result.outcome !== 'passed' || result.commit !== selection.head || result.commit !== job.head || result.branch !== job.branch ||
        result.worktree !== job.worktree || result.paidRuns !== 0 || result.prId !== 0 || result.prerequisites?.length ||
        result.resolution || result.blocker || result.approach && !isDeepStrictEqual(result.approach, job.approach) ||
        step.workerId && step.workerId !== worker.id || step.nativeResultSha256 && step.nativeResultSha256 !== digest(result))
        throw new Error('The original completed passing QA execution is unverified');
    const proof = continuationWorkerProof(store, job, worker, false, job.worktree);
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status='completed'").get(worker.claimId!) as {body:string} | undefined;
    const claim = row && JSON.parse(row.body);
    if (!claim || claim.id !== worker.claimId || claim.stage !== 'validate' || claim.lane !== 'delivery' ||
        claim.status !== 'completed' || !claim.endedAt || !isDeepStrictEqual(claim.work, proof.assignment.work) ||
        !isDeepStrictEqual(proof.result, result)) throw new Error('The original validation assignment or result changed');
    const dir = resolve(store.dataRoot, 'sessions', worker.id), completion = artifact(store, resolve(dir,'execution-completion.json'));
    if (proof.files.find(file => file.path === resolve(dir,'result.json'))?.sha256 !== selection.resultSha256)
        throw new Error('The original result digest differs from the selected completion');
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (result.qaRunDir !== officeQADirectory(root, 'validate', job.steps.slice(0, index).filter(s => s.stage === 'validate').length))
        throw new Error('The original QA report is outside its assigned directory');
    const report = artifact(store, resolve(result.qaRunDir,'report.json'));
    if (report.sha256 !== selection.reportSha256) throw new Error('The selected report bytes changed');
    const files = result.evidence.map(e => {
        if (!e.path.startsWith(result.qaRunDir + '/')) throw new Error('The evidence must belong to the original validation directory');
        return artifact(store, e.path);
    });
    if (new Set(result.evidence.map(e => e.id)).size !== files.length ||
        new Set(files.map(f => JSON.stringify(f.ownership.at(-1) && [f.ownership.at(-1)!.dev, f.ownership.at(-1)!.ino]))).size !== files.length)
        throw new Error('Original QA evidence must have distinct IDs and files');
    const qaCase = result.qa.cases.find(c => c.id === selection.caseId);
    const ids = [selection.control, ...selection.checks].map(e => e.id);
    if (!qaCase || qaCase.kind !== 'acceptance' || qaCase.status !== 'passed' || !('criterionId' in qaCase) ||
        !isDeepStrictEqual([...qaCase.evidenceIds].sort(), [...ids].sort()) ||
        result.qa.cases.some(c => c !== qaCase && c.evidenceIds.includes(selection.control.id)))
        throw new Error('Exactly one acceptance case may cite the selected parent control');
    for (const [i, ref] of [selection.control, ...selection.checks].entries()) {
        const n = result.evidence.findIndex(e => e.id === ref.id), item = result.evidence[n];
        if (!item || item.kind !== 'checks' || item.commit !== (i ? job.head : selection.parent) || files[n].sha256 !== ref.sha256)
            throw new Error('Selected control or independent current-head check identity changed');
    }
    const expected = { key:job.key, head:job.head, stage:'github-validate', approach:job.approach };
    const evaluated = withoutReviewAdvisories(store, job, result);
    if (officeQAEvidenceGap(evaluated, expected, root) !== refusal ||
        comparativeQAEvidenceGap(evaluated, expected, root, {caseId:qaCase.id, controlId:selection.control.id}))
        throw new Error('The parent comparison is not the only QA refusal');
    return { worker: proof.worker, claim, originalFiles:[...proof.files, completion], report, files, qaCase, index, result };
}
