import { sealedHistory } from '../published-target/history';
import { settleAttemptedReviewMove } from './read-final-move';
import { checkPublishedRefs } from './published-refs';
import { recoveredReviewLane } from './review-lane';
import { activeEffectId } from '../../harness/effect';
import { refreshRequirements, refreshStage, refreshStatus } from '../stale-draft/stage';
import { assessDeliveryEligibility, requireDeliveryAuthority } from '../../harness/delivery-authority';
import { assertMayMutate } from '../../harness/guards';
import { currentAssignment } from '../../../workers/assignment-context';
import { assertRefreshEvidence } from '../stale-draft/evidence';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { recordedRecoveryPush, settleRecoveryPush } from './receipt';
import { isDeepStrictEqual } from 'node:util';
import { DATA, ROOT } from '../../../office/config';
import { releaseIdentity, type ReleaseIdentity } from '../../../office/release-identity';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { UnsentDraftRecovery } from '../../../../src/contracts/unsent-draft';
import type { Execute } from '../../publication/original-git';
import { assertUnsentDraft, UnsentDraftInput, candidatePushes } from './admission';
import { assertDraftFacts } from './facts';
import { assertDraftLane } from '../../stopped-card/lane-receipt';

export const resumingDraft = (job: TicketJob) => job.status === refreshStatus(job) && (refreshStage(job) || job.stage === 'draft' && !!job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt);

export function boundDraftRecord(store: Store, job: TicketJob) {
    const binding = job.unsentDraftRecovery;
    if (!binding || binding.completedAt) return;
    const input = binding.input;
    if (job.publishedTargets?.length) sealedHistory(store, job);
    const refresh = job.staleDraftRefresh;
    if (refresh && (!refresh.completedAt || refresh.failure || refreshRequirements(store, job) !== refresh.requirements || refresh.integrated !== input.head ||
        !isDeepStrictEqual(input, { ...refresh.input, head: refresh.integrated }) ||
        digest(job.steps.slice(0,-2)) !== refresh.history || digest(job.steps.at(-2)) !== refresh.writerStep ||
        digest(job.steps.at(-1)) !== refresh.reviewStep))
        throw new Error('The integrated candidate lost its original history or exact-head review');
    if (job.parked || job.prMetadataRepair || job.repairCycle || input.job !== job.id || input.head !== job.head || input.pr !== job.pr || job.stage !== 'draft' ||
        store.project.id !== binding.project || store.project.repository !== binding.repository || store.project.target !== binding.targetBranch ||
        job.branch !== binding.branch || job.worktree !== binding.worktree || input.stop !== job.stoppedCard?.id ||
        job.stoppedCard?.humanMoved || !isDeepStrictEqual(job.stoppedCard?.route, binding.card.route) ||
        digest(job.steps.at(-1)) !== binding.accepted)
        throw new Error('The admitted draft recovery no longer matches the job');
    return binding;
}

export function assertBoundDraft(store: Store, job: TicketJob) {
    const binding = boundDraftRecord(store, job);
    if (!binding) return;
    const expected = binding.continuation?.input.release ?? binding.input.release;
    const release = releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: binding.loadedHash });
    if (release.status !== 'verified' || release.commit !== expected || release.hash !== binding.loadedHash) throw new Error('The admitted Office release is no longer serving');
    return binding;
}

/** A settled provider read can update the original job only while its draft claim and grant stand. */
export function assertRecoveredDraftAuthority(store: Store, job: TicketJob, head: string, expected: UnsentDraftRecovery | undefined) {
    assertMayMutate(store, store.state.coordination?.jobs || [], job, head);
    requireDeliveryAuthority(store, job);
    const claim = currentAssignment()?.claim;
    if (claim?.work.kind !== 'delivery' || claim.stage !== 'draft')
        throw new Error('The original draft claim is required to settle its issue card');
    const binding = assertBoundDraft(store, job);
    if (!binding || binding !== expected) throw new Error('The admitted draft recovery changed during read-back');
    assertRefreshEvidence(store, job, true);
}

/** Admit on the stopped original record; older schedulers cannot dispatch the new status. */
export async function resumeUnsentDraft(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity, refreshed = false) {
    const input = UnsentDraftInput.parse(value);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
    const job = jobs[0];
    if (jobs.length !== 1 || job.id !== input.job) throw new Error('One original delivery job is required');
    if (job.staleDraftRefresh && (!refreshed || !job.staleDraftRefresh.completedAt ||
        !isDeepStrictEqual(input, job.unsentDraftRecovery?.input))) throw new Error('The separate stale-draft disposition owns this job');
    const prior = () => {
        const saved = job.unsentDraftRecovery;
        if (saved && !isDeepStrictEqual(saved.input, input)) throw new Error('An authorization already exists for this job');
        return saved;
    };
    const saved = prior();
    if (saved) {
        const attemptedBoard = await settleAttemptedReviewMove(store, job, execute);
        if (!saved.completedAt) assertRefreshEvidence(store, job, true);
        const interrupted = job.status === 'interrupted';
        const item = saved.card.route?.item;
        const finalId = activeEffectId(store, `harness:${job.id}:draft:${job.head}:in-review:lane:${item}`);
        const boardLost = !!saved.push && !!item && saved.failure?.uncertainIntent === finalId;
        const lost = job.status === 'blocked' && !!saved.push && (saved.failure?.uncertainIntent === saved.push.id || boardLost);
        if (saved.completedAt || !interrupted && !lost) return saved;
        const before = digest(job);
        const recheck = () => {
            assertBoundDraft(store, job);
            const claimId = saved.claim || saved.push?.claim;
            const row = claimId && store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status IN ('completed','interrupted')").get(claimId) as {body:string} | undefined;
            const claim = row && JSON.parse(row.body);
            if (claim?.stage !== 'draft' || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.work.projectId !== store.project.id ||
                !assessDeliveryEligibility(store, job).eligible || store.state.coordination?.requests?.some(r => r.key === key && ['queued','working'].includes(r.status)) ||
                !isDeepStrictEqual(job.stop, saved.originalStop)) throw new Error('The original stopped draft and retired claim are required');
            if (saved.push) { recordedRecoveryPush(store, job); return; }
            if (candidatePushes(store, job, job.head).length || unsettledFor(store, job, unsettledEffects(store))) throw new Error('Prior intents require original-effect read-back');
        };
        recheck();
        if (attemptedBoard) await checkPublishedRefs(store, job, execute);
        if (saved.push && (!job.existingPR || job.admittedAssignees)) {
            await settleRecoveryPush(store, job, execute);
            await assertIssueOwner(store, execute, job);
        }
        if (boardLost) await recoveredReviewLane(store, job, execute, recheck, true, false);
        if (!saved.push) {
            await assertDraftFacts(store, job, input, execute);
            await assertDraftLane(store, job, execute, true);
        }
        store.transaction(() => {
            if (job.status === refreshStatus(job) && prior() === saved) return;
            recheck();
            if (before !== digest(job)) throw new Error('The interrupted draft changed during read-back');
            job.status = refreshStatus(job);
            store.emit('unsent-draft-resumed', saved.push ? 'Resume original push read-back.' : 'Original claim retired before a push intent; resume the same bound draft.', 'pm', key);
        });
        return saved;
    }
    const check = () => {
        const identity = release();
        if (identity.status !== 'verified' || identity.commit !== input.release) throw new Error('A verified serving release matching the operator packet is required');
        if (store.state.coordination?.requests?.some(r => r.key === key && ['queued', 'working'].includes(r.status))) throw new Error('Another request owns this ticket');
        assertUnsentDraft(store, job, input);
        return identity;
    };
    check();
    const history = digest(job);
    await assertDraftFacts(store, job, input, execute);
    await assertDraftLane(store, job, execute, false);
    return store.transaction(() => {
        const existing = prior();
        if (existing) return existing;
        const identity = check();
        if (history !== digest(job)) throw new Error('The stopped job changed during admission');
        job.unsentDraftRecovery = { input, project: store.project.id, repository: store.project.repository, branch: job.branch,
            targetBranch: store.project.target, worktree: job.worktree, loadedHash: identity.hash, card: structuredClone(job.stoppedCard!),
            originalStop: structuredClone(job.stop!), accepted: digest(job.steps.at(-1)), admittedAt: store.clock.now().toISOString() };
        job.status = refreshStatus(job);
        job.detail = 'Operator authorized the original stopped-card return and one guarded publication of the accepted base update.';
        store.emit('unsent-draft-admitted', job.detail, 'pm', job.key);
        return job.unsentDraftRecovery;
    });
}
