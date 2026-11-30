import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { TicketJob, StageResult } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { artifact, digest } from '../../../store/readback-evidence';
import { containedFile } from '../../../cec/workflow';
import { assertContinuationWorker, continuationWorkerProof } from '../implementation/continuation-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { checkRefreshClaim, verifyRefreshStage } from './claim';
import { candidatePushes } from '../unsent-draft/admission';
import { findingsBlock } from '../../findings/advisory';

export function refreshInstructions(job: TicketJob, root: string) {
    const { input, integrated } = job.staleDraftRefresh!;
    const checks = JSON.stringify(job.approach?.checks || []);
    const scope = 'Check the packaged README and operating runbook, explicit source-observation acceptance, release eligibility and the generated wiki graph and connections. Preserve each prior finding and its acceptance status.';
    return job.stage === 'update-base'
        ? `In the existing worktree ${job.worktree}, integrate exactly ${input.target} into ${input.head} with one forward merge. Published PR #${input.pr} must still be at ${input.published}. The first parent is the retained candidate and the second is the authorized target. Preserve history and the package release decision. You alone own source work. Run all required checks ${checks} on the integrated result. Save exact-head checks under ${root}. ${scope} Leave all provider writes and board moves to the harness.`
        : `Independently review integrated head ${integrated} against retained candidate ${input.head} and target ${input.target}. ${scope} Verify the actual exact-head check receipts for ${checks} and cite the files. Record a focused verdict and exact-head evidence under ${root}. Preserve the later PR readiness gate. Leave the worktree and providers read-only.`;
}

export async function acceptRefreshStage(delivery: GitHubDelivery, job: TicketJob, result: StageResult, before: Set<string>) {
    const { store } = delivery, saved = job.staleDraftRefresh!, review = job.stage === 'review';
    const workers = (store.state.workLog || []).filter(w => !before.has(w.id) && w.requestId === job.id && w.stage === 'github-' + job.stage);
    const work = workers[0], claim = currentAssignment()?.claim;
    if (workers.length !== 1 || !claim || work.claimId !== claim.id || work.role !== (review ? 'lead' : 'developer') ||
        work.executionStatus !== 'completed' || work.status !== 'completed') throw new Error('One completed worker bound to this claim is required');
    const proof = continuationWorkerProof(store, job, work, review, job.worktree);
    if (!isDeepStrictEqual(proof.result, result) || result.outcome !== 'passed' || result.prId !== job.pr ||
        result.branch !== job.branch || result.worktree !== job.worktree || !/^[0-9a-f]{40}$/.test(result.commit) ||
        review && result.commit !== saved.integrated || result.receipts.some(r => !r.verified || r.uncertain) ||
        findingsBlock(store, result.findings, f => f.status === 'open'))
        throw new Error('The native exact-head check or focused review did not pass');
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const evidence = result.evidence.filter(e => e.commit === result.commit && e.kind === (review ? 'review' : 'checks') && containedFile(e.path,root));
    if (!evidence.length) throw new Error('A saved exact-head evidence file is required');
    const files = evidence.map(e => artifact(store,e.path));
    await verifyRefreshStage(delivery, job, result.commit);
    store.transaction(() => {
        checkRefreshClaim(delivery, job);
        assertContinuationWorker(store, proof, job);
        if (candidatePushes(store, job, result.commit).length || files.some(f => !isDeepStrictEqual(f,artifact(store,f.path))))
            throw new Error('The refreshed candidate already has an intent or its check evidence changed');
        const step = { stage: job.stage, result: structuredClone(result), workerId: work.id, nativeResultSha256: digest(result) };
        job.steps.push(step);
        job.head = result.commit;
        if (!review) {
            saved.integrated = result.commit;
            saved.writerStep = digest(step);
            job.stage = 'review';
            job.detail = 'The retained candidate was integrated. Sam owns the focused review before publication.';
        } else {
            saved.reviewStep = digest(step);
            saved.completedAt = store.clock.now().toISOString();
            // The existing guarded draft owns the push, read-back and return-card revision. Its original
            // binary refuses the new first parent even if it reads this pending phase after a rollback.
            job.unsentDraftRecovery = { input: { ...saved.input, head: result.commit }, project: saved.project,
                repository: saved.repository, branch: saved.branch, worktree: saved.worktree, targetBranch: saved.targetBranch,
                loadedHash: saved.loadedHash, originalStop: saved.originalStop, card: saved.card, accepted: saved.reviewStep,
                admittedAt: saved.completedAt };
            job.stage = 'draft';
            job.detail = 'Sam passed the integrated head. The original guarded draft owns its publication.';
        }
        job.status = 'resuming-draft';
        store.emit('stale-draft-stage-accepted',job.detail,'pm',job.key);
    });
}
