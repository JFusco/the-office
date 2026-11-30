import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { readArtifact, rootArtifact } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob, WorkTime } from '../../../../src/shared';

/** Bind the precise saved stage to its independent worker, including the harness's own added evidence. */
export function originalReview(store: Store, job: TicketJob, worker: WorkTime, index: number) {
    const step = job.steps[index], result = step.result;
    if (worker.role !== 'lead' || worker.stage !== 'github-review' || !completedExecution(store, worker))
        throw new Error('A completed independent diagnosis or review execution is required');
    const proof = continuationWorkerProof(store, job, worker, true, job.worktree);
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status='completed'").get(worker.claimId!) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (!claim || claim.id !== worker.claimId || claim.stage !== 'review' || claim.lane !== 'delivery' ||
        claim.status !== 'completed' || !claim.endedAt || !isDeepStrictEqual(claim.work, proof.assignment.work))
        throw new Error('The original review claim is unverified');

    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const snapshot = readArtifact(store, resolve(root, `code-review-${index}.json`));
    const saved = JSON.parse(snapshot.bytes.toString('utf8'));
    if (saved.head !== job.head || !isDeepStrictEqual(saved.review, proof.result))
        throw new Error('Original review snapshot differs from the completed worker result');
    const copy = structuredClone(proof.result);
    const extra = result.evidence.slice(copy.evidence.length);
    const review = extra[0];
    if (!review || review.path !== snapshot.file.path || review.commit !== job.head || review.kind !== 'review' ||
        review.environment !== 'Office code review' || review.summary !== 'Saved independent candidate review')
        throw new Error('The harness review evidence is missing');
    copy.evidence.push(review);
    const files = [...proof.files, snapshot.file];
    if (extra.length === 2 && step.stage === 'review') {
        const assessment = extra[1];
        const match = /^repair-assessment:([a-f0-9-]{36})$/.exec(assessment.id);
        if (!match || assessment.path !== resolve(root, `repair-assessment-${match[1]}.json`) || assessment.kind !== 'review' ||
            assessment.commit !== job.head || assessment.environment !== 'Office read-only assessment')
            throw new Error('Invalid retained review assessment');
        const file = readArtifact(store, assessment.path);
        const report = JSON.parse(file.bytes.toString('utf8'));
        if (report.stage !== 'review' || report.head !== job.head) throw new Error('Repair assessment identity changed');
        // The original review may inherit the recorded approach before it enters source repair.
        if (!copy.approach) {
            const decision = job.decisions?.filter(d => d.at <= worker.startedAt).at(-1);
            if (!decision || !isDeepStrictEqual(decision.approach, report.reportedAssessment.approach))
                throw new Error('Original inherited review approach is unverified');
            copy.approach = decision.approach;
        }
        if (!isDeepStrictEqual(copy, report.reportedAssessment)) throw new Error('Original repair assessment changed');
        copy.evidence.push(assessment);
        files.push(file.file);
    }
    if (!isDeepStrictEqual(copy, result) || result.commit !== job.head || result.branch !== job.branch ||
        result.worktree !== job.worktree || result.prId !== 0 || result.paidRuns !== 0)
        throw new Error('Saved stage differs from the bound worker result');
    for (const id of result.resolution?.evidenceIds || []) {
        const matches = result.evidence.filter(e => e.id === id && e.commit === job.head);
        if (matches.length !== 1) throw new Error('A unique exact-head diagnostic artifact is required');
        const path = matches[0].path;
        try { files.push(rootArtifact(root, path)); }
        catch { files.push(rootArtifact(job.worktree, path)); }
    }
    return { worker: worker.id, session: worker.sessionId, claim, files };
}
