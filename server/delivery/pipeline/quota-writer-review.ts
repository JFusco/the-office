import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob } from '../../../src/shared';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { completedExecution } from '../../workers/worker-completion';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';

/** A review selected by the ordinary team route belongs to its own lead session and scheduler claim. */
export function quotaWriterReview(store: Store, job: TicketJob, result: StageResult, previous: Set<string>, boundWriter?: TicketJob['steps'][number]) {
    if (!['review','lead-pr'].includes(job.stage)) return;
    const accepted = boundWriter ?? job.steps.filter(s => ['implement','update-base'].includes(s.stage) &&
        s.result.outcome === 'passed' && s.result.commit === job.head).at(-1);
    if (!accepted?.quotaWriter) return;
    const log = store.state.workLog ?? [];
    const writer = log.find(w => w.id === accepted.workerId);
    const reviews = log.filter(w => !previous.has(w.id) && w.requestId === job.id && w.stage === 'github-' + job.stage);
    const review = reviews[0], claim = currentAssignment()?.claim;
    if (!writer?.quotaWriter || !writer.sessionId || !writer.claimId || !writer.writerRouteSha256 ||
        writer.writerRouteSha256 !== accepted.boundWriterSha256 || accepted.nativeResultSha256 !== digest(accepted.result) ||
        reviews.length !== 1 || review.role !== 'lead' || review.provider !== 'codex' || review.sessionId === writer.sessionId ||
        !claim || claim.id === writer.claimId || claim.id !== review.claimId || !completedExecution(store,review))
        throw new Error('A fresh independent lead review of the quota writer is required');
    const proof = continuationWorkerProof(store,job,review,true,job.worktree);
    if (!isDeepStrictEqual(proof.result,result)) throw new Error('The independent lead review result changed');
    return {workerId:review.id,nativeResultSha256:digest(result)};
}
