import { PublishedTargetMoved } from '../published-target/refs';
import { assertRefreshEvidence } from '../stale-draft/evidence';
import { EffectUncertainError } from '../../../store/effects';
import { currentAssignment } from '../../../workers/assignment-context';
import { settleRecoveryPush } from './receipt';
import { checkPublishedRefs } from './published-refs';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Execute } from '../../publication/original-git';
import { assertBoundDraft, assertRecoveredDraftAuthority } from './resume';
import { assertDraftFacts } from './facts';
import { assertDraftLane } from '../../stopped-card/lane-receipt';
import { candidatePushes } from './admission';
import { recoveredReviewLane } from './review-lane';

/** The authorized push owns its original Effect from preflight through read-back, including an interruption. */
export async function guardRecoveredPush(store: Store, job: TicketJob, execute: Execute, preflight: boolean) {
    const binding = assertBoundDraft(store, job);
    if (!binding) return;
    assertRefreshEvidence(store, job, true);
    const { input } = binding, id = `harness:${job.id}:push:${input.head}`;
    const rows = candidatePushes(store, job, input.head), prior = store.getEffect(id);
    const ownPrepared = preflight && rows.length === 1 && rows[0].id === id && prior?.status === 'prepared' &&
        prior.work.kind === 'delivery' && prior.work.id === job.id && prior.attemptId === job.id &&
        prior.operation === 'git-push' && prior.target === store.project.repository + ':' + job.branch &&
        isDeepStrictEqual(prior.payload, { head: input.head, branch: job.branch, ...(job.publishedTargets?.length ? {expectedOld:input.published} : {}) }) && !prior.dispatchedAt;
    if (binding.push || rows.length && !ownPrepared) throw new Error('This candidate has a prior push intent; retain its original read-back');
    await assertDraftFacts(store, job, input, execute);
    await assertDraftLane(store, job, execute, true);
    assertBoundDraft(store, job);
    assertRefreshEvidence(store, job, true);
    if (ownPrepared) {
        const claim = currentAssignment()?.claim;
        if (claim?.stage !== 'draft' || claim.work.kind !== 'delivery' || claim.work.id !== job.id) throw new Error('Original delivery claim required for push preflight');
        binding.push = { id, claim: claim.id };
        store.save();
    }
}

export async function inspectResumingDraft(store: Store, job: TicketJob, execute: Execute) {
    const binding = assertBoundDraft(store, job);
    if (!binding) return;
    if (!binding.push) return guardRecoveredPush(store, job, execute, false);
    await settleRecoveryPush(store, job, execute);
    await verifyRepairCandidate(store.project, job, execute);
    await checkPublishedRefs(store, job, execute);
    await assertIssueOwner(store, execute, job);
    await recoveredReviewLane(store, job, execute, () => assertRecoveredDraftAuthority(store, job, binding.input.head, binding));
}

/** An externally advanced PR cannot stand in for the recovery's publication receipt. */
export async function assertRecoveredPublication(store: Store, job: TicketJob, execute: Execute, pr: any) {
    const binding = assertBoundDraft(store, job);
    if (!binding) return;
    assertRefreshEvidence(store, job, true);
    await checkPublishedRefs(store, job, execute, { pr });
}

/** Persisted with the working transition, so a crash before the first intent still identifies its retired claim. */
export function bindDraftClaim(store: Store, job: TicketJob) {
    const saved = job.unsentDraftRecovery;
    if (!saved || saved.completedAt) return;
    const claim = currentAssignment()?.claim;
    if (!claim || claim.stage !== 'draft' || claim.work.kind !== 'delivery' || claim.work.id !== job.id ||
        claim.work.projectId !== store.project.id || !store.activeClaims().some(c => c.id === claim.id))
        throw new Error('A claimed original draft is required');
    saved.claim = claim.id;
}

/** Older schedulers also refuse this typed stop. Keep the new failure independently of the original episode. */
export function retainDraftFailure(job: TicketJob, error: unknown, at: string) {
    const saved = job.unsentDraftRecovery;
    if (!saved || saved.completedAt) return;
    if (error instanceof PublishedTargetMoved && job.publishedTargets?.length) job.publishedTargets.at(-1)!.supersededAt = at;
    saved.failure = { at, detail: String(error).slice(0, 1500),
        ...(error instanceof EffectUncertainError ? { uncertainIntent: error.intentId } : {}) };
    job.stop = structuredClone(saved.originalStop);
}
