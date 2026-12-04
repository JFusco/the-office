import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { OfficeSnapshot } from '../../../../src/shared';
import { readSaved, savedText } from '../../../store/saved-state';
import { byteDigest, readReviewBytes, verifyReviewBytes } from './artifacts';
import type { ReviewArtifact } from './assignment';
import { readIssuedReview } from './completion';
import { listReviewAttempts } from './receipt-store';

function artifactStatus(dataRoot: string, ref: ReviewArtifact | null) {
    if (!ref) return 'unavailable';
    try { verifyReviewBytes(dataRoot, ref); return 'verified'; }
    catch (error) { return (error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'altered'; }
}

/** Read-only reconstruction from a single durable project store. */
export function inspectTechnicalReviews(dataRoot: string, project: string, jobId: string, attemptId?: string, privateInputs = false) {
    const db = new DatabaseSync(resolve(dataRoot, 'office.sqlite'), { readOnly: true });
    try {
        db.exec('BEGIN');
        const state = JSON.parse(savedText(readSaved(db)) ?? '{}') as Partial<OfficeSnapshot>;
        const job = state.coordination?.jobs?.find(item => item.id === jobId);
        const attempts = listReviewAttempts(db, project, jobId).filter(item => !attemptId || item.id === attemptId);
        if (!attempts.length) return { project, job: jobId, status: attemptId ? 'attempt-unavailable' :
            job?.steps.some(step => step.stage === 'review') ? 'legacy' : 'no-receipt' };
        return { project, job: jobId, attempts: attempts.map(attempt => {
            let assignment;
            try { assignment = readIssuedReview(dataRoot, attempt); } catch { /* Inspect the decision even after artifact loss. */ }
            const worker = state.workLog?.find(item => item.id === attempt.id && item.claimId === attempt.claim);
            const lookup = state.knowledge?.lookups?.find(item => item.id === attempt.id);
            const exposure = state.knowledge?.exposures?.find(item => item.id === attempt.id);
            const visibleLessons = [...(state.knowledge?.lessons ?? []), ...(state.knowledge?.officeLessons ?? [])];
            const visible = (lesson: { id: string; scope: string }) => visibleLessons.some(item => item.id === lesson.id && item.scope === lesson.scope);
            const referencesVisible = !assignment?.lessons || !!exposure && exposure.selected.every(visible) &&
                (exposure.evidence ?? []).every(item => item.reference.kind === 'brain' ? !!item.reference.snapshot :
                    !!item.reference.lesson && visible(item.reference.lesson));
            const lookupVisible = !lookup || (!!lookup.endedAt && !lookup.recordingUnavailable && lookup.records.every(item =>
                item.selected.every(({ reference }) => reference.kind === 'brain' ? !!reference.snapshot : !!reference.lesson && visible(reference.lesson))));
            const dir = resolve(dataRoot, 'sessions', attempt.id);
            const nativePath = resolve(dir, 'result.json');
            let resultBytes: Buffer | undefined;
            let resultIntegrity = 'unavailable';
            if (attempt.completion) {
                try {
                    resultBytes = readReviewBytes(dataRoot, nativePath);
                    resultIntegrity = byteDigest(resultBytes) === attempt.completion.resultSha256 ? 'verified' : 'altered';
                }
                catch (error) { resultIntegrity = (error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'unavailable'; }
            }
            let contents: Record<string, unknown> | undefined;
            if (privateInputs) {
                if (!attemptId || !worker?.endedAt || !referencesVisible || !lookupVisible || !assignment) {
                    contents = { status: 'withheld' };
                } else {
                    const read = (ref: ReviewArtifact) => {
                        try { return verifyReviewBytes(dataRoot, ref); } catch { return null; }
                    };
                    const prompt = read(assignment.prompt)?.toString('utf8');
                    contents = {
                        status: prompt?.includes('X-Office-Knowledge:') && !lookup?.endedAt ? 'withheld' : 'verified-private-material',
                        prompt: prompt?.includes('X-Office-Knowledge:') && !lookup?.endedAt ? undefined : prompt,
                        schema: read(assignment.schema)?.toString('utf8'),
                        instructions: read(assignment.instructions)?.toString('utf8'),
                        writer: read(assignment.writer.savedResult)?.toString('utf8'),
                        evidence: assignment.writer.inputs.map(input => ({ id: input.id, locator: input.locator,
                            bytesBase64: input.artifact ? read(input.artifact)?.toString('base64') : undefined })),
                        verdict: resultIntegrity === 'verified' && resultBytes ? JSON.parse(resultBytes.toString('utf8')).result : undefined,
                        lookups: (() => {
                            if (!lookup || !attempt.decision?.lookupSha256 || lookup.digest !== attempt.decision.lookupSha256) return;
                            try {
                                const log = readReviewBytes(dataRoot, resolve(dir, 'lookups.jsonl'), 655360);
                                return byteDigest(log) === lookup.digest ? log.toString('utf8') : undefined;
                            } catch { return; }
                        })(),
                    };
                }
            }
            return { attempt: attempt.id, claim: attempt.claim, createdAt: attempt.created_at,
                status: attempt.decision ? 'decided' : attempt.completion ? 'completed-undecided' : assignment ? 'issued-undecided' : 'prepared-undecided',
                candidate: assignment?.writer.candidate, writerAttempt: assignment?.writer.attempt,
                instructions: assignment && { humanSha256: assignment.humanSha256, githubSha256: assignment.githubSha256 },
                inventory: assignment?.writer.inputs.map(input => ({ id: input.id, producer: input.producer, suppliedBy: input.suppliedBy,
                    required: input.required, expectedSha256: input.expectedSha256, suppliedSha256: input.artifact?.sha256,
                    gap: input.gap, integrity: artifactStatus(dataRoot, input.artifact) })),
                integrity: { manifest: artifactStatus(dataRoot, attempt.manifest), result: resultIntegrity,
                    prompt: assignment && artifactStatus(dataRoot, assignment.prompt), schema: assignment && artifactStatus(dataRoot, assignment.schema) },
                decision: attempt.decision, recovery: attempt.recovery, privateInputs: contents };
        }) };
    } finally {
        db.close();
    }
}
