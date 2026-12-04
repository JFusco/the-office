import { randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { recordAdmission } from '../../store/admission-journal';
import { completedExecution } from '../../workers/worker-completion';
import { continuationWorkerProof } from './implementation/continuation-evidence';
import { attestedMetadataAdvisories } from '../publication/attested-metadata-advisories';
import { assertAttestedSelection } from '../publication/attested-metadata-state';
import { dispatchedMetadataEffect } from '../publication/metadata-effect';
import { stoppedAt } from '../stopped-card/eligible';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import type { Store } from '../../store/store';
import type { AttestedMetadataRecheck } from '../../../src/contracts/pr-metadata';
import type { TicketJob } from '../../../src/shared';

const sha256 = z.string().regex(/^[a-f0-9]{64}$/);
const effectId = z.string().min(1).max(280);
const input = z.object({
    jobId: z.string().uuid(), pr: z.number().int().positive(), head: z.string().regex(/^[a-f0-9]{40}$/),
    priorEffect: effectId, blockEffect: effectId, titleBodySha256: sha256, revisionSha256: sha256,
    editId: z.string().min(1).max(140), editedAt: z.string().datetime(),
    authorization: z.object({ attestationRef: z.string().min(1).max(240), coordinationRef: z.string().min(1).max(240), sha256 }).strict(),
}).strict();

function verifyOriginalLead(store: Store, job: TicketJob, step: number): void {
    const saved = job.steps[step], stopAt = Date.parse(job.stop?.at ?? '');
    const candidates = (store.state.workLog ?? []).filter(worker => worker.role === 'lead' && worker.stage === 'github-lead-pr' &&
        worker.requestId === job.id && worker.ticket === job.key && worker.status === 'blocked' &&
        Date.parse(worker.endedAt ?? '') <= stopAt);
    const matching = candidates.filter(worker => {
        try {
            const proof = continuationWorkerProof(store, job, worker, true, job.worktree);
            return completedExecution(store, worker) && isDeepStrictEqual(proof.result, saved.result);
        } catch { return false; }
    });
    if (matching.length !== 1) throw new Error('The saved metadata refusal needs its original completed native Lead result');
}

/** The local operator submits the attestation and authorizes the exact coordinated body write in this command. */
export function queueAttestedMetadataReview(store: Store, key: string, head: string | undefined, raw: unknown): AttestedMetadataRecheck {
    const selection = input.parse(raw);
    if (selection.authorization.attestationRef === selection.authorization.coordinationRef)
        throw new Error('Separate historical attestation and coordinated-write decisions are required');
    const jobs = store.state.coordination?.jobs?.filter(job => job.key === key && job.status !== 'cancelled') ?? [], job = jobs[0];
    if (jobs.length !== 1 || selection.jobId !== job.id || selection.head !== head || head !== job.head || selection.pr !== job.pr)
        throw new Error('The operator must select one exact original metadata job, PR and head');
    const existing = job.attestedMetadataRecheck;
    if (existing) {
        if (!isDeepStrictEqual(existing.selection, selection)) throw new Error('A different operator metadata selection already exists');
        return existing;
    }
    const prior = job.prMetadataRepair, card = job.stoppedCard, step = job.steps.length - 1, inputSha256 = deliveryInputSha256(store, key);
    const priorEffect = prior && dispatchedMetadataEffect(store, job, prior);
    const cardRequests = store.state.coordination?.requests?.filter(request => request.action === 'reconcile-stopped-card' &&
        request.key === key && request.head === card?.id) ?? [];
    const competing = store.activeClaims().some(claim =>
        claim.work.kind === 'delivery' && claim.work.id === job.id ||
        claim.work.kind === 'reconciliation' && cardRequests.some(request => request.id === claim.work.id));
    if (!prior || !priorEffect || priorEffect.id !== selection.priorEffect || !card || card.phase !== 'pending' || !card.route ||
        selection.blockEffect !== `harness:${job.id}:stopped-card:${card.id}:block` || !job.stop || card.stop !== stoppedAt(job) || job.parked ||
        job.stage !== 'lead-pr' || job.status !== 'blocked' || job.reviewInputSha256 !== inputSha256 ||
        job.mergeAttempt || job.mergeCommit || job.mergeIntentId || job.mergeApprovalRequired ||
        job.steps.some(saved => hasUncertainEffects(saved.stage, saved.result)) ||
        competing || cardRequests.some(request => request.status === 'working'))
        throw new Error('The selected metadata review, prior publication or stopped-card episode is unavailable');
    const block = store.getEffect(selection.blockEffect);
    if (!block?.dispatchedAt || block.receipt !== null || !['dispatching', 'uncertain'].includes(block.status))
        throw new Error('The exact original receiptless Block dispatch is required');
    verifyOriginalLead(store, job, step);
    const advisoryIds = attestedMetadataAdvisories(store, job, prior, step);
    if (!advisoryIds) throw new Error('The prior review and conflict writers did not retain the original advisories');
    const record: AttestedMetadataRecheck = { id: randomUUID(), at: store.clock.now().toISOString(), actor: 'operator',
        selection, repository: store.project.repository, branch: job.branch, base: store.project.target, priorHead: prior.binding.head,
        priorRepair: prior.id, priorSha256: digest(prior), stop: { step, resultSha256: digest(job.steps[step].result), inputSha256,
            episodeId: card.id, episodeStop: card.stop }, advisoryIds };
    store.transaction(() => {
        job.attestedMetadataRecheck = record;
        assertAttestedSelection(store, job);
        recordAdmission(store.db, 'request', record.id, record.at);
        job.status = 'queued';
        job.detail = 'Operator selected the exact prior description revision for a fresh review after card read-back.';
        store.emit('attested-pr-metadata-recheck', `${job.key}: ${job.detail}`, 'lead', key);
    });
    return record;
}
