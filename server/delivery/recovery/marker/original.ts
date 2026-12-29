import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { readMarkerEvidence } from './receipt';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StopReason, TicketJob } from '../../../../src/shared';
import { deliveryHumanInputs } from '../../../github/delivery-inputs';
import { sanitizeObject } from '../../../office/security';
import { artifact, digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { TechnicalReviewWriterResultSchema } from '../../../workers/stage-result-schema';
import { completedExecution } from '../../../workers/worker-completion';
import { developerPRContent } from '../../publication/pr-body';
import { releaseMarkerApplies } from '../../publication/release-marker-check';
import { isSha } from '../../publication/original-git';
import { continuationJsonArtifact, continuationWorkerProof, continuationWorktree } from '../implementation/continuation-evidence';

/** The typed stop records the remote branch tip even if a later provider read sees it absent. */
export function recordedMarkerPublication(stop: StopReason | undefined, branch: string) {
    const prefix = 'published suffix: ' + branch + ' is already on the remote at ';
    const diagnostic = stop?.kind === 'release-marker' && stop.releaseMarker?.reason === 'indeterminate' && stop.releaseMarker.diagnostic;
    return !!diagnostic && diagnostic.startsWith(prefix) && isSha(diagnostic.slice(prefix.length));
}

/** Only an ordinary first writer whose result was refused before adoption. No replacement worker or legacy path. */
export function markerOriginal(store: Store, job: TicketJob, worker: string) {
    if (recordedMarkerPublication(job.stop, job.branch)) throw Error('Original candidate was previously observed on the remote');
    const stop = job.stop?.releaseMarker;
    const writers = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-implement') ?? [];
    const work = writers[0];
    if (!releaseMarkerApplies(store) || job.stage !== 'implement' || job.status !== 'blocked' ||
        job.stop?.kind !== 'release-marker' || stop?.reason !== 'indeterminate' || stop.disposition !== 'refusal' ||
        stop.correction || job.technicalReviewWriter || job.technicalReviewCredit || job.head || job.pr || job.existingPR || job.prUrl || job.steps.length || job.repairCycle ||
        job.releaseMarkerReturns || job.featureBinding || job.prerequisites?.length || deliveryHumanInputs(store, job.key).length ||
        !isSha(job.candidateBase) || !job.branch || !job.worktree || writers.length !== 1 ||
        work.id !== worker || !/^[\w-]+$/.test(worker) || work.provider !== 'claude' || work.sessionId !== worker ||
        work.role !== 'developer' || work.status !== 'completed' || !work.claimId || !completedExecution(store, work) ||
        !(Date.parse(work.endedAt!) <= Date.parse(job.stop.at)))
        throw Error('Exact completed, unpublished first writer and original release-marker refusal required');

    const proof = continuationWorkerProof(store, job, work, false, job.worktree);
    const claim = retiredStageClaim(store, job, 'implement', work.claimId);
    const claimedAt = Date.parse(claim.claimedAt);
    const startedAt = Date.parse(work.startedAt), endedAt = Date.parse(work.endedAt);
    if (!(claimedAt <= startedAt && startedAt <= endedAt && endedAt <= Date.parse(claim.endedAt)))
        throw Error('Invalid original implementation claim or writer timing');
    // Provider history can have whole-second timestamps, including events in the claim's first second.
    const issueInputSince = new Date(Math.floor(claimedAt / 1000) * 1000).toISOString();
    const dir = resolve(store.dataRoot, 'sessions', worker);
    const { file, value: provider } = continuationJsonArtifact(store, resolve(dir, 'provider-completion.json'));
    const files = [file, artifact(store, resolve(dir, 'execution-completion.json'))];
    if (proof.assignment.parent || proof.assignment.original || proof.assignment.attempt !== 0 || claim?.id !== work.claimId || claim.status !== 'completed' || claim.lane !== 'delivery' || claim.stage !== 'implement' ||
        !isDeepStrictEqual(claim.work, proof.assignment.work) ||
        !isDeepStrictEqual(proof.assignment.candidate, { head: job.candidateBase, branch: job.branch, worktree: job.worktree }) ||
        provider.expectedSession !== worker || provider.result?.session_id !== worker || provider.result.type !== 'result' ||
        provider.result.subtype !== 'success' || provider.result.is_error !== false || provider.result.terminal_reason !== 'completed' ||
        !isDeepStrictEqual(sanitizeObject(provider.result.structured_output), proof.result))
        throw Error('Original claim, checkout or provider completion changed');

    const result = TechnicalReviewWriterResultSchema.parse(proof.result);
    if (result.outcome !== 'passed' || result.branch !== job.branch || result.worktree !== job.worktree ||
        result.resolution || !isSha(result.commit) || result.commit === job.candidateBase || result.prId || result.paidRuns || result.blocker ||
        result.receipts.length || result.prerequisites?.length || result.findings.some(f => f.status === 'open' && !f.advisory) ||
        !result.approach || !result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit))
        throw Error('A passed candidate with exact-head checks and no outstanding work is required');
    const directory = resolve(store.dataRoot, 'ticket-work', job.id);
    const saved = continuationJsonArtifact(store, resolve(dir, 'result.json'));
    const hasReceipt = saved.value.markerEvidence !== undefined;
    const evidence = readMarkerEvidence(store, job.id, worker, result, hasReceipt);
    if (result.evidence.some(e => e.kind === 'pr' && e.path === resolve(directory, 'pr.json')) && !developerPRContent(directory))
        throw Error('Missing original PR metadata');
    if (!isDeepStrictEqual(saved.file, proof.files.find(f => f.path === saved.file.path)) ||
        hasReceipt && saved.value.markerEvidence !== evidence.receipt)
        throw Error('Original marker evidence changed');
    return { result, work, issueInputSince, authenticated: hasReceipt, evidence,
        seal: digest([proof, claim, [...files, ...evidence.files, ...evidence.comparisons], continuationWorktree(job.worktree)]) };
}
