import { retiredStageClaim } from '../published-target/retired-claim';
import { isDeepStrictEqual } from 'node:util';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { TicketJob, StageResult } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { artifact, digest } from '../../../store/readback-evidence';
import { containedFile } from '../../../cec/workflow';
import { assertContinuationWorker, continuationWorkerProof } from '../implementation/continuation-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { PublishedTargetMoved } from '../published-target/refs';
import { refreshStatus } from './stage';
import { snapshotArtifacts } from './evidence';
import { checkRefreshClaim, verifyRefreshStage } from './claim';
import { candidatePushes } from '../unsent-draft/admission';
import { findingsBlock } from '../../findings/advisory';

export function refreshInstructions(job: TicketJob, root: string) {
    const { input, integrated } = job.staleDraftRefresh!;
    const episode = job.publishedTargets?.at(-1);
    const retained = episode ? job.steps.slice(0,episode.historyLength).filter(s => s.stage === 'review').at(-1)?.result.findings || [] : [];
    if (episode) {
        root = resolve(root, 'published-target-' + episode.id);
        mkdirSync(root, {recursive:true});
    }
    const checks = JSON.stringify(job.approach?.checks || []);
    const scope = (episode ? 'Retain the following prior review finding IDs and their pending status for independent readiness: ' +
        JSON.stringify(retained.filter(f=>f.status==='open').map(f=>f.id)) + '. ' : '') + 'Check the packaged README and operating runbook, explicit source-observation acceptance, release eligibility and the generated wiki graph and connections. Preserve each prior finding and its acceptance status.';
    return job.stage === 'update-base'
        ? `In the existing worktree ${job.worktree}, integrate exactly ${input.target} into ${input.head} with one forward merge. Published PR #${input.pr} must still be at ${input.published}. The first parent is the retained candidate and the second is the authorized target. Preserve history and the package release decision. You alone own source work. Run all required checks ${checks} on the integrated result. For every required check return a checks evidence record whose summary is the exact configured command, with a distinct full output file under ${root}, on the new SHA. ${scope} Leave all provider writes and board moves to the harness.`
        : `Independently review integrated head ${integrated} against retained candidate ${input.head} and target ${input.target}. ${scope} Verify the actual exact-head check receipts for ${checks} and include a checks evidence record with the identical output path, configured command and SHA for each. State your focused verdict in the native result summary and cite Alex’s retained outputs. The harness records your read-only verdict. Preserve the later PR readiness gate. Leave the worktree and providers read-only.`;
}

export async function acceptRefreshStage(delivery: GitHubDelivery, job: TicketJob, result: StageResult, before: Set<string>, retired?: string) {
    const { store } = delivery, saved = job.staleDraftRefresh!, review = job.stage === 'review';
    const workers = (store.state.workLog || []).filter(w => !before.has(w.id) && w.requestId === job.id && w.stage === 'github-' + job.stage);
    const work = workers[0], claim = currentAssignment()?.claim;
    if (workers.length !== 1 || !claim || work.claimId !== (retired || claim.id) || work.role !== (review ? 'lead' : 'developer') ||
        work.executionStatus !== 'completed' || work.status !== 'completed') throw new Error('One completed worker bound to this claim is required');
    const proof = continuationWorkerProof(store, job, work, review, job.worktree);
    if (!isDeepStrictEqual(proof.result, result) || result.outcome !== 'passed' || result.prId !== job.pr ||
        result.branch !== job.branch || result.worktree !== job.worktree || !/^[0-9a-f]{40}$/.test(result.commit) ||
        review && result.commit !== saved.integrated || result.receipts.some(r => !r.verified || r.uncertain) ||
        findingsBlock(store, result.findings, f => f.status === 'open'))
        throw new Error('The native exact-head check or focused review did not pass');
    const episode = job.publishedTargets?.at(-1);
    const root = resolve(store.dataRoot, 'ticket-work', job.id, ...(episode ? ['published-target-' + episode.id] : []));
    const previousReview = episode && job.steps.slice(0,episode.historyLength).filter(s=>s.stage==='review').at(-1);
    if (previousReview?.result.findings.some(f=>f.status==='open' && !result.findings.some(v=>v.id===f.id && v.status==='open')))
        throw new Error('A pending finding from the published review lost its disposition');
    const commands = [...new Set(job.approach?.checks || [])];
    if (episode && review) {
        const writer = job.steps.at(-1)!.result;
        const cited = (command: string) => {
            const receipt = writer.evidence.find(e => e.kind === 'checks' && e.commit === result.commit && e.summary === command);
            return receipt && result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit && e.summary === command && e.path === receipt.path);
        };
        if (!commands.every(cited)) throw new Error('The focused review must cite each original exact-head check output');
    }
    const files = review ? [] : commands.map(command => {
        const matches = result.evidence.filter(e => e.commit === result.commit && e.kind === 'checks' &&
            e.summary === command && containedFile(e.path, root));
        if (matches.length !== 1) throw new Error('A unique exact-head check receipt is required for ' + command);
        return artifact(store, matches[0].path);
    });
    if (!commands.length || new Set(files.map(f => f.path)).size !== files.length || !result.summary.trim())
        throw new Error('Complete check receipts and a native verdict are required');
    let drift: PublishedTargetMoved | undefined;
    try { await verifyRefreshStage(delivery, job, result.commit); }
    catch (error) {
        if (!(error instanceof PublishedTargetMoved)) throw error;
        drift = error;
    }
    store.transaction(() => {
        checkRefreshClaim(delivery, job);
        if (retired) retiredStageClaim(store,job,job.stage,retired);
        assertContinuationWorker(store, proof, job);
        if (candidatePushes(store, job, result.commit).length || files.some(f => !isDeepStrictEqual(f,artifact(store,f.path))))
            throw new Error('The refreshed candidate already has an intent or its check evidence changed');
        const step = { stage: job.stage, result: structuredClone(result), workerId: work.id, nativeResultSha256: digest(result) };
        job.steps.push(step);
        job.head = result.commit;
        if (!review) {
            saved.integrated = result.commit;
            saved.writerStep = digest(step);
            saved.writerFiles = snapshotArtifacts([...proof.files,...files]);
            job.stage = 'review';
            job.detail = 'The retained candidate was integrated. Sam owns the focused review before publication.';
        } else {
            saved.reviewStep = digest(step);
            saved.reviewFiles = snapshotArtifacts([...proof.files,...files]);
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
        job.status = refreshStatus(job);
        if (drift) {
            const at = store.clock.now().toISOString();
            saved.failure = { at, detail: String(drift) };
            job.publishedTargets!.at(-1)!.supersededAt = at;
            job.stage = 'draft'; job.status = 'interrupted'; job.stop = structuredClone(saved.originalStop);
            job.detail = 'The target advanced. The completed local merge and evidence remain on this job for Morgan.';
        }
        store.emit('stale-draft-stage-accepted',job.detail,'pm',job.key);
    });
}
