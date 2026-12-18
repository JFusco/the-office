import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob, WorkClaim, WorkTime } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/github-context';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { currentAssignment } from '../../../workers/assignment-context';
import { completedExecution } from '../../../workers/worker-completion';
import { harnessDelivers } from '../../harness/scope';
import type { GitHubDelivery } from '../github-delivery';
import { byteDigest, pathWithin, readReviewBytes, storeReviewBytes } from './artifacts';
import type { ReviewInput, WriterHandoff } from './assignment';
import { checkoutIdentity, observeReviewCheckout } from './checkout';

export function ordinaryWriter(store: Store, job: TicketJob) {
    return store.project.provider === 'github' && !job.pr && !job.existingPR && !job.featureBinding &&
        !job.repairCycle &&
        (harnessDelivers(store, job) || !!job.technicalReviewWriter && job.savedPrerequisiteHandoff?.originalWorkId === job.technicalReviewWriter.attempt &&
            harnessDelivers(store, { ...job, savedPrerequisiteHandoff: undefined }));
}

export function claimOwnsReviewStage(store: Store, job: TicketJob, claim: WorkClaim, stage: 'implement' | 'review') {
    return claim.work.projectId === store.project.id && claim.work.kind === 'delivery' && claim.work.id === job.id &&
        claim.stage === stage && claim.lane === 'delivery' && job.stage === stage &&
        store.state.coordination?.jobs?.filter(item => item.id === job.id).length === 1 &&
        store.state.coordination.jobs.includes(job) && store.activeClaims().some(saved => isDeepStrictEqual(saved, claim) && saved.status === 'running');
}

export function claimOwnsReview(store: Store, job: TicketJob, claim: WorkClaim, stage: 'implement' | 'review') {
    return job.status === 'working' && claimOwnsReviewStage(store, job, claim, stage);
}

export class WriterHandoffDisplaced extends Error {}

class RecoveryHandoffArtifactError extends Error {}

/** A rolled-back recovery may have already sealed these exact bytes. */
function sealBytes(store: Store, path: string, content: Buffer | string, recovery: boolean) {
    if (!recovery) return storeReviewBytes(store.dataRoot, path, content);
    try {
        return storeReviewBytes(store.dataRoot, path, content);
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
            try {
                const expected = Buffer.isBuffer(content) ? content : Buffer.from(content);
                const bytes = readReviewBytes(store.dataRoot, path);
                if (bytes.equals(expected)) return { path, bytes: bytes.length, sha256: byteDigest(bytes) };
            } catch (cause) {
                throw new RecoveryHandoffArtifactError('Cannot reuse retained review artifact: ' + path, { cause });
            }
        }
        throw new RecoveryHandoffArtifactError('Cannot seal or reuse retained review artifact: ' + path, { cause: error });
    }
}

function sealInput(store: Store, root: string, dir: string, input: ReviewInput, index: number, recovery: boolean): ReviewInput {
    if (input.gap || !input.producer || !pathWithin(root, input.locator))
        return { ...input, gap: input.gap ?? 'unowned' };
    try {
        const bytes = readReviewBytes(store.dataRoot, input.locator);
        if (input.expectedSha256 && input.expectedSha256 !== byteDigest(bytes)) return { ...input, gap: 'altered' };
        return { ...input, artifact: sealBytes(store, resolve(dir, `input-${index}`), bytes, recovery) };
    } catch (error) {
        if (error instanceof RecoveryHandoffArtifactError) throw error;
        return { ...input, gap: error instanceof RangeError ? 'oversized' :
            (error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'unowned' };
    }
}

export function writerEvidenceRoot(store: Store, job: TicketJob, worker: WorkTime, dir: string) {
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const saved = JSON.parse(readReviewBytes(store.dataRoot, resolve(dir, 'result.json')).toString('utf8'));
    const assignment = JSON.parse(readReviewBytes(store.dataRoot, resolve(dir, 'assignment.json')).toString('utf8'));
    const boundDir = assignment.writerBinding?.outputs;
    const verifiedBound = worker.writerRouteSha256 && worker.writerRouteSha256 === saved.writerRouteSha256 &&
        assignment.id === worker.id && assignment.claimId === worker.claimId && typeof boundDir === 'string' && pathWithin(root, boundDir);
    return verifiedBound ? boundDir : resolve(root, `review-writer-${worker.id}`);
}

function writerInputs(store: Store, job: TicketJob, worker: WorkTime, result: StageResult, dir: string, recovery: boolean): ReviewInput[] {
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const saved = JSON.parse(readReviewBytes(store.dataRoot, resolve(dir, 'result.json')).toString('utf8'));
    const leaf = writerEvidenceRoot(store, job, worker, dir);
    const inputs = result.evidence.slice(0, 16).map((item, index): ReviewInput => {
        const sealed = saved.checks?.find((check: { file?: { path: string; sha256: string } }) => check.file?.path === item.path);
        const owned = !!sealed || pathWithin(leaf, item.path);
        return { id: `writer-evidence-${index + 1}`, locator: item.path, suppliedBy: worker.id, producer: owned ? worker.id : null,
            required: item.kind === 'checks' && item.commit === result.commit, expectedSha256: sealed?.file.sha256 ?? null, artifact: null, gap: null };
    });
    const sealed = inputs.map((input, index) => sealInput(store, root, dir, input, index, recovery));
    const declarations = (result.expectedReviewInputs ?? []).map((item, index): ReviewInput => {
        const input: ReviewInput = { id: `comparison-${index + 1}:${item.id}`, locator: item.locator, suppliedBy: worker.id,
            producer: item.producer, expectedSha256: item.expectedSha256, required: true, artifact: null,
            gap: item.coverage === 'complete' ? null : item.coverage };
        if (item.coverage === 'partial' && item.path && pathWithin(leaf, item.path)) {
            try {
                const partial = readReviewBytes(store.dataRoot, item.path);
                return { ...input, artifact: sealBytes(store, resolve(dir, `input-${inputs.length + index}`), partial, recovery) };
            } catch (error) {
                if (error instanceof RecoveryHandoffArtifactError) throw error;
                return input;
            }
        }
        if (!item.path || !pathWithin(leaf, item.path) || !input.expectedSha256)
            return { ...input, gap: input.gap ?? 'unowned' };
        const captured = sealInput(store, root, dir, { ...input, locator: item.path }, inputs.length + index, recovery);
        return { ...captured, locator: item.locator };
    });
    if (!sealed.some(input => input.required))
        sealed.push({ id: 'current-head-writer-checks', locator: root, suppliedBy: worker.id, required: true,
            producer: null, expectedSha256: null, artifact: null, gap: 'missing' });
    return [...sealed, ...declarations];
}

/** Only the successful writer adoption can install this handoff. */
export async function prepareWriterHandoff(delivery: GitHubDelivery, job: TicketJob, result: StageResult, step: number,
    previous: ReadonlySet<string>, inputSha256: string, originalCandidate: string) {
    const { store } = delivery;
    const claim = currentAssignment()?.claim;
    if (!claim || !ordinaryWriter(store, job) || job.stage !== 'implement' || (result.approach ?? job.approach)?.review === 'none') return;
    const workers = (store.state.workLog ?? []).filter(work => !previous.has(work.id) && work.requestId === job.id &&
        work.claimId === claim.id && work.stage === 'github-implement' && work.role === 'developer' && completedExecution(store, work));
    if (workers.length !== 1) return;
    const [worker] = workers;
    const candidate = await observeReviewCheckout(delivery, { head: result.commit, branch: result.branch, worktree: result.worktree }).catch(error => {
        if (!claimOwnsReview(store, job, claim, 'implement')) throw new WriterHandoffDisplaced('The writer claim was superseded during checkout read-back');
        throw error;
    });
    const originalStep = job.steps[step];
    const resultSha256 = digest(result);
    const assertCurrent = () => {
        if (!claimOwnsReview(store, job, claim, 'implement') || store.state.paused || deliveryInputSha256(store, job.key) !== inputSha256 ||
            originalCandidate !== JSON.stringify({ id: job.id, stage: job.stage, head: job.head, branch: job.branch, worktree: job.worktree }) ||
            !originalStep || originalStep.stage !== 'implement' || job.steps[step] !== originalStep ||
            digest(originalStep.result) !== resultSha256 || checkoutIdentity(candidate.worktree) !== candidate.checkoutSha256)
            throw new WriterHandoffDisplaced('Writer handoff authority or inputs changed before adoption');
    };
    assertCurrent();
    return { binding: sealWriterHandoff(store, job, worker, result, step, candidate), assertCurrent };
}

/** The caller verifies the active writer or the original retired claim before sealing. */
export function sealWriterHandoff(store: Store, job: TicketJob, worker: WorkTime, result: StageResult, step: number,
    candidate: WriterHandoff['candidate'], recovery = false): WriterHandoff {
    const resultSha256 = digest(result);
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const savedResult = sealBytes(store, resolve(dir, 'review-accepted-writer.json'), JSON.stringify(result), recovery);
    const binding: WriterHandoff = { step, resultSha256, attempt: worker.id, claim: worker.claimId!, candidate,
        savedResult, inputs: writerInputs(store, job, worker, result, dir, recovery) };
    return binding;
}
