import { basename, dirname, isAbsolute, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob } from '../../../../src/shared';
import { containedFile } from '../../../jira-azure/workflow';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { completedExecution } from '../../../workers/worker-completion';
import { pathWithin, verifyReviewBytes } from './artifacts';
import type { TechnicalReviewAssignment } from './assignment';
import type { ReviewAttempt } from './receipt-store';

export class ReviewRepairEvidenceError extends Error {}

/** Verify the named repair evidence and retain only attributable locators for the writer. */
export function reviewRepairEvidence(store: Store, job: TicketJob, attempt: ReviewAttempt,
    issued: TechnicalReviewAssignment, result: StageResult) {
    const resolution = result.resolution?.kind === 'source-repair' ? result.resolution : undefined;
    const ids = resolution?.evidenceIds ?? [];
    const fail = (reason: string): never => { throw new ReviewRepairEvidenceError(reason); };
    if (!resolution?.findingIds.length || resolution.findingIds.some(id => result.findings.filter(finding => finding.id === id).length !== 1))
        fail('source-repair-finding-ambiguous');
    if (!ids.length || new Set(ids).size !== ids.length) fail('source-repair-evidence-ambiguous');
    const evidence = ids.map(id => {
        const matches = result.evidence.filter(item => item.id === id);
        if (matches.length !== 1 || matches[0].commit !== job.head || !matches[0].path)
            return fail('source-repair-evidence-ambiguous');
        return matches[0];
    });
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const owned = (path: string, directory: string) => isAbsolute(path) && pathWithin(directory, resolve(path)) && containedFile(path, directory);
    const local = (path: string) => owned(path, root) || owned(path, job.worktree);
    const outside = evidence.filter(item => !local(item.path));
    const retained = result.evidence.filter(item => item.commit === job.head && (local(item.path) || outside.includes(item)));
    if (!outside.length) return { evidence: retained, assigned: false };

    const { writer } = issued, candidate = writer.candidate;
    const step = job.steps[writer.step];
    const workers = store.state.workLog?.filter(work => work.id === writer.attempt) ?? [];
    if (attempt.project !== store.project.id || issued.project !== attempt.project || issued.repository !== store.project.repository ||
        attempt.job !== job.id || issued.job !== attempt.job || issued.ticket !== job.key ||
        issued.attempt !== attempt.id || issued.claim !== attempt.claim || writer.claim === attempt.claim ||
        writer.attempt === attempt.id || !isDeepStrictEqual(writer, job.technicalReviewWriter) ||
        result.commit !== candidate.head || result.branch !== candidate.branch || result.worktree !== candidate.worktree ||
        job.head !== candidate.head || job.branch !== candidate.branch || job.worktree !== candidate.worktree ||
        writer.savedResult.sha256 !== writer.resultSha256 || step?.stage !== 'implement' || (step.workerId && step.workerId !== writer.attempt) || digest(step.result) !== writer.resultSha256 ||
        workers.length !== 1 || workers[0].requestId !== job.id || workers[0].ticket !== job.key ||
        workers[0].claimId !== writer.claim || workers[0].role !== 'developer' || workers[0].stage !== 'github-implement' ||
        !completedExecution(store, workers[0])) fail('source-repair-writer-unverified');

    const dir = resolve(store.dataRoot, 'sessions', writer.attempt);
    if (writer.savedResult.path !== resolve(dir, 'review-accepted-writer.json')) fail('source-repair-writer-unverified');
    try { verifyReviewBytes(store.dataRoot, writer.savedResult); }
    catch { fail('source-repair-writer-unverified'); }
    const citations = result.citedInputIds ?? [];
    for (const { path } of outside) {
        const matches = writer.inputs.flatMap(input => {
            const evidence = [input.artifact, ...(input.directoryCapture?.files.map(file => file.artifact) ?? [])];
            return evidence.flatMap(artifact => artifact?.path === path ? [{ input, artifact }] : []);
        });
        if (matches.length !== 1) fail('source-repair-input-unissued');
        const { input, artifact } = matches[0];
        const file = basename(path), directory = dirname(path);
        const canonical = input.directoryCapture
            ? dirname(directory) === dir && /^directory-review-[\da-f-]{36}-\d+$/.test(basename(directory)) &&
                input.artifact?.path === resolve(directory, 'manifest.json') &&
                (path === input.artifact.path || input.directoryCapture.files.some(({ artifact }, index) =>
                    artifact.path === path && path === resolve(directory, 'file-' + index)))
            : /^input-\d+$/.test(file) && path === resolve(dir, file);
        if (input.gap ||
            input.suppliedBy !== writer.attempt || input.producer !== writer.attempt ||
            writer.inputs.filter(item => item.id === input.id).length !== 1 ||
            citations.filter(id => id === input.id).length !== 1 ||
            !/^[\w-]+$/.test(writer.attempt) || !canonical ||
            input.expectedSha256 && input.expectedSha256 !== artifact.sha256)
            fail('source-repair-input-unissued');
        try { verifyReviewBytes(store.dataRoot, artifact); }
        catch (error) {
            fail((error as NodeJS.ErrnoException).code === 'ENOENT'
                ? 'source-repair-input-missing' : 'source-repair-input-altered');
        }
    }
    return { evidence: retained, assigned: true };
}
