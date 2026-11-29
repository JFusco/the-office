import { isDeepStrictEqual } from 'node:util';
import type { LearningSubject } from '../../../src/contracts/knowledge';
import type { KnowledgeCitation } from '../../../src/contracts/knowledge-outcomes';
import type { Role, StageResult } from '../../../src/shared';
import { readOwnedSessionArtifact } from '../../store/owned-artifact';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { completedExecution } from '../../workers/worker-completion';
import { digest } from '../digest';
import { KnowledgeCitationsSchema } from './worker-citations';

export interface WorkerKnowledgeResult {
    assignmentId: string;
    subject: LearningSubject;
    stage: string;
    resultSha256: string;
    citations: KnowledgeCitation[];
}

/** Bind this invocation's passing worker output before the delivery harness enriches it. */
export function captureWorkerKnowledge(store: Store, subject: LearningSubject, key: string, stage: string,
    role: Role, beforeWorkers: ReadonlySet<string>, result: StageResult): WorkerKnowledgeResult | undefined {
    if (result.outcome !== 'passed' || !result.knowledgeCitations?.length) return;
    const workerStage = subject.kind === 'job' ? `github-${stage}` : stage;
    const workers = (store.state.workLog || []).filter(work =>
        !beforeWorkers.has(work.id) && work.stage === workerStage && work.role === role && work.ticket === key
        && (subject.kind !== 'job' || work.requestId === subject.id)
        && work.status === 'completed' && work.executionStatus === 'completed');
    if (workers.length !== 1) return;
    const [worker] = workers, claim = currentAssignment()?.claim;
    if (claim && worker.claimId !== claim.id) return;
    if (!completedExecution(store, worker)) return;

    const saved = readOwnedSessionArtifact(store.dataRoot, worker.id, 'result.json', 1048576);
    const assignment = readOwnedSessionArtifact(store.dataRoot, worker.id, 'assignment.json', 65536);
    if (!('text' in saved) || !('text' in assignment)) return;
    try {
        const binding = JSON.parse(assignment.text), output = JSON.parse(saved.text);
        if (binding.id !== worker.id || binding.stage !== workerStage || binding.role !== role
            || binding.claimId !== (worker.claimId ?? null) || binding.work?.projectId !== store.project.id
            || binding.scope?.repository !== store.project.repository
            || (claim && !isDeepStrictEqual(binding.work, claim.work))
            || output.session !== worker.sessionId || output.provider !== worker.provider
            || !isDeepStrictEqual(output.result, result)) return;
        const citations = KnowledgeCitationsSchema.parse(output.result.knowledgeCitations);
        return { assignmentId: worker.id, subject, stage, resultSha256: digest(JSON.stringify(output.result)), citations };
    } catch {
        // Missing or mismatched provenance leaves knowledge use unrecorded.
        return;
    }
}
