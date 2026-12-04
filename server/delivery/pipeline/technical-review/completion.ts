import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult } from '../../../../src/shared';
import { decodeLookupJournal } from '../../../knowledge/lookup/receipts';
import type { Store } from '../../../store/store';
import { completedExecution } from '../../../workers/worker-completion';
import { TechnicalReviewResultSchema } from '../../../workers/stage-result-schema';
import { byteDigest, readReviewBytes, verifyReviewBytes } from './artifacts';
import { technicalReviewAssignmentSchema, type ReviewArtifact, type TechnicalReviewAssignment } from './assignment';
import type { ReviewAttempt } from './receipt-store';

export function readIssuedReview(dataRoot: string, attempt: ReviewAttempt): TechnicalReviewAssignment {
    if (!attempt.manifest) throw new Error('Review manifest is missing');
    const issued = technicalReviewAssignmentSchema.parse(JSON.parse(verifyReviewBytes(dataRoot, attempt.manifest).toString('utf8')));
    if (issued.attempt !== attempt.id || issued.project !== attempt.project || issued.job !== attempt.job || issued.claim !== attempt.claim)
        throw new Error('Review manifest binding changed');
    return issued;
}

export function readReviewResultBytes(dataRoot: string, attemptId: string, resultSha256: string): Buffer {
    const bytes = readReviewBytes(dataRoot, resolve(dataRoot, 'sessions', attemptId, 'result.json'));
    if (byteDigest(bytes) !== resultSha256) throw new Error('Review result digest changed');
    return bytes;
}

export interface CompletionArtifacts {
    'execution-completion': ReviewArtifact;
    'provider-binding': ReviewArtifact;
}

function readCompletionArtifact(root: string, attemptId: string, file: string) {
    const path = resolve(root, 'sessions', attemptId, file);
    const bytes = readReviewBytes(root, path);
    return { reference: { path, bytes: bytes.length, sha256: byteDigest(bytes) }, body: JSON.parse(bytes.toString('utf8')) };
}

export function completedReviewResult(store: Store, attempt: ReviewAttempt, returned?: StageResult) {
    const completion = attempt.completion;
    const worker = store.state.workLog?.find(item => item.id === attempt.id);
    if (!completion || !worker || worker.requestId !== attempt.job || worker.claimId !== attempt.claim ||
        worker.stage !== 'github-review' || worker.role !== 'lead' || worker.provider !== completion.provider ||
        worker.sessionId !== completion.session || !completedExecution(store, worker)) throw new Error('Review execution proof is incomplete');
    const saved = JSON.parse(readReviewResultBytes(store.dataRoot, attempt.id, completion.resultSha256).toString('utf8'));
    if (saved.session !== completion.session ||
        saved.provider !== completion.provider || returned && !isDeepStrictEqual(saved.result, returned))
        throw new Error('Review completion does not match its returned result');
    const execution = readCompletionArtifact(store.dataRoot, attempt.id, 'execution-completion.json');
    if (execution.body.workerId !== attempt.id || execution.body.session !== completion.session ||
        execution.body.provider !== completion.provider || execution.body.resultSha256 !== completion.resultSha256)
        throw new Error('Review execution proof changed');
    const provider = readCompletionArtifact(store.dataRoot, attempt.id, 'provider.json');
    if (provider.body.readOnly !== true || provider.body.project !== attempt.project || provider.body.repository !== store.project.repository ||
        provider.body.role !== 'lead' || provider.body.provider !== completion.provider)
        throw new Error('Review provider binding changed');
    const proof: CompletionArtifacts = { 'execution-completion': execution.reference, 'provider-binding': provider.reference };
    return { result: TechnicalReviewResultSchema.parse(saved.result), proof };
}

function artifactProblem(name: string, error: unknown) {
    return `${name}-${(error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'altered'}`;
}

export function issuedMaterialsProblem(root: string, attempt: ReviewAttempt, assignment: TechnicalReviewAssignment, completionArtifacts: CompletionArtifacts) {
    if (!attempt.manifest) return 'manifest-missing';
    if (!attempt.completion) return 'result-missing';
    try { readReviewResultBytes(root, attempt.id, attempt.completion.resultSha256); }
    catch (error) { return artifactProblem('result', error); }
    for (const [name, ref] of Object.entries({ manifest: attempt.manifest, prompt: assignment.prompt, schema: assignment.schema, instructions: assignment.instructions,
        writer: assignment.writer.savedResult, lessons: assignment.lessons, ...completionArtifacts })) {
        if (!ref) continue;
        try { verifyReviewBytes(root, ref); }
        catch (error) { return artifactProblem(name, error); }
    }
    return null;
}

export function reviewLookupEvidence(store: Store, attempt: string, citations: readonly string[]) {
    const requested = citations.filter(id => id.startsWith('lookup:'));
    const summary = store.state.knowledge?.lookups?.find(item => item.id === attempt);
    if (!summary && !requested.length) return { digest: null, problem: null };
    if (!summary?.endedAt || summary.recordingUnavailable) return { digest: null, problem: 'unverified-knowledge-lookups' };
    try {
        const log = readReviewBytes(store.dataRoot, resolve(store.dataRoot, 'sessions', attempt, 'lookups.jsonl'), 655360).toString('utf8');
        const rows = decodeLookupJournal(log, summary);
        const available = new Set<string>();
        rows.forEach(({ response }, index) => {
            if (response.assignment !== attempt || response.index !== index + 1 ||
                byteDigest(response.text) !== response.textSha256 || !isDeepStrictEqual(summary.records[index]?.selected, response.selected))
                throw new Error('Lookup response binding changed');
            if (response.outcome === 'served') available.add(`lookup:${attempt}:${response.index}`);
        });
        return { digest: summary.digest, problem: requested.some(id => !available.has(id)) ? 'unavailable-lookup-citation' : null };
    } catch {
        return { digest: null, problem: 'unverified-knowledge-lookups' };
    }
}
