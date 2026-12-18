import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { HarnessRequest, StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/github-context';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { artifact, digest, readArtifact } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { ResultSchema } from '../../../workers/stage-result-schema';
import { currentAssignment } from '../../../workers/assignment-context';
import { QuotaWriterProof } from '../../../workers/quota/writer-proof';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { openJobOwner } from '../../intake/open-job-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { recordJobApproach } from '../../pipeline/approach';
import { observeReviewCheckout } from '../../pipeline/technical-review/checkout';
import { ordinaryWriter, sealWriterHandoff } from '../../pipeline/technical-review/writer-handoff';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { checkAdoption } from '../../publication/marker-adoption';
import { assertUnpublishedEffects, readUnpublishedCheckout } from '../../publication/unpublished-candidate';
import { quotaEffects } from './effects';
import { deliveryEffectsSettled } from '../../recovery/delivery-effects-settled';
import { continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import { harnessDelivers } from '../../harness/scope';

/** Recognize the original worker whose settings still need read-back before claiming the request. */
export function pendingQuotaBaseRecovery(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head'>): boolean {
    if (request.action !== 'reconcile-base-update' || !request.head) return false;
    const worker = store.state.workLog?.find(w => w.id === request.head && w.quotaWriter && w.ticket === request.key);
    return !!worker && worker.quotaSettingsSha256 === undefined && !!store.state.coordination?.jobs?.some(job =>
        job.id === worker.requestId && job.key === request.key && job.stage === 'update-base' &&
        !['cancelled', 'completed'].includes(job.status));
}

export function assertQuotaEffectsSettled(delivery: GitHubDelivery, job: TicketJob, worker: WorkTime) {
    const effects = quotaEffects(delivery, job, worker);
    if (effects.some(effect => ['prepared', 'dispatching', 'uncertain'].includes(effect.status)))
        throw Error('An original quota writer subject write still needs read-back');
    if (job.stage === 'implement' && effects.some(effect => ['git-push', 'github-pr-create'].includes(effect.operation) &&
        (effect.dispatchedAt || effect.status === 'verified')))
        throw Error('Prior publication belongs to its original recovery');
}

function assertOriginal(delivery: GitHubDelivery, request: HarnessRequest, job: TicketJob, worker: WorkTime) {
    const { store } = delivery, claim = currentAssignment()?.claim, now = store.clock.now();
    const subject = claim && resolveDeliveryWork(store, claim.work);
    if (!claim || claim.work.kind !== 'reconciliation' || claim.status !== 'running' || claim.lane !== 'delivery' ||
        claim.stage !== request.action || request.status !== 'working' || request.lane !== 'delivery' ||
        subject?.kind !== 'job' || subject.job !== job || subject.request !== request ||
        !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) ||
        !assessDeliveryEligibility(store, job, { request }).eligible || !harnessDelivers(store, job) ||
        repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now)) ||
        job.status !== 'blocked' || !job.stop || job.parked || job.featureBinding || job.repairCycle || job.prerequisites?.length ||
        job.mergeAttempt || job.mergeIntentId || job.mergeCommit || job.baseBoardPreflight || job.baseRefreshResume ||
        job.boardUpdates?.some(u => u.status !== 'verified') || !deliveryEffectsSettled(store, job.id) ||
        job.steps.some(s => s.workerId === worker.id || hasUncertainEffects(s.stage, s.result)) ||
        store.state.coordination?.requests?.some(q => q !== request && q.key === job.key && ['working','queued'].includes(q.status)) ||
        !store.state.workLog?.includes(worker) || worker.id !== request.head || !worker.quotaWriter ||
        worker.stage !== 'github-' + job.stage || worker.status !== 'completed' || worker.executionStatus !== 'completed' ||
        worker.endedAt > job.stop.at || retiredStageClaim(store, job, job.stage, worker.claimId).status !== 'completed')
        throw Error('An exact stopped quota writer and exclusive recovery claim with settled writes are required');
    assertQuotaEffectsSettled(delivery, job, worker);
    if (job.stage === 'implement' && request.action === 'reconcile-implementation' && !job.steps.length &&
        !job.head && !job.technicalReviewWriter && ordinaryWriter(store, job)) return;
    if (job.stage === 'update-base' && request.action === 'reconcile-base-update' && job.pr && job.repairReason === 'conflicts') return;
    throw Error('Only an original implementation or published conflict update can recover a quota receipt');
}

/** Read the saved worker once under its own reconciliation request. The writer is never re-dispatched. */
export async function recoverCompletedQuota(delivery: GitHubDelivery, request: HarnessRequest): Promise<boolean> {
    const { store, sessionBridge } = delivery;
    const worker = store.state.workLog?.find(w => w.id === request.head && w.quotaWriter && w.ticket === request.key);
    if (!worker || worker.quotaSettingsSha256 !== undefined) return false;
    const job = delivery.jobs.find(j => j.id === worker.requestId && j.key === request.key);
    if (!job) throw Error('Original quota writer delivery is missing');
    const snapshot = () => digest([job, worker, request, deliveryInputSha256(store, job.key)]);
    const before = snapshot();
    const guard = () => {
        if (snapshot() !== before) throw Error('Original quota writer or delivery inputs changed');
        assertOriginal(delivery, request, job, worker);
    };
    guard();
    const { proof, settings } = await QuotaWriterProof.missing(worker, delivery.engine.agents.quota?.observations);
    const saved = readArtifact(store, resolve(store.dataRoot, 'sessions', worker.id, 'result.json'));
    const result: StageResult = ResultSchema.parse(JSON.parse(saved.bytes.toString('utf8')).result);
    if (!proof.matchesResult(result) || result.outcome !== 'passed' || result.paidRuns || result.prerequisites?.length ||
        result.prId !== job.pr || result.branch !== job.branch || result.worktree !== job.worktree ||
        !/^[a-f0-9]{40}$/.test(result.commit) || !result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit) ||
        result.findings.some(f => f.status === 'open' && !f.advisory) || hasUncertainEffects(job.stage, result) ||
        result.receipts.some(r => !r.verified || r.uncertain) || job.stage === 'implement' && (!result.approach || result.approach.review === 'none'))
        throw Error('A passed sealed result with exact checks and independent review is required');
    const candidate = { head: result.commit, branch: job.branch, worktree: job.worktree };
    const ownership = () => {
        const owner = sessionBridge?.forProject(store, job.key, request.id);
        if (!owner?.complete || !owner.fresh || owner.project !== store.project.id || owner.key !== job.key || owner.ownership.status !== 'clear')
            throw Error('Fresh and clear original quota writer ownership required');
        guard();
    };
    await sessionBridge?.refresh();
    ownership();
    if (!await openJobOwner(store, delivery.execute, job, true)) throw Error('Original issue owner changed');
    await delivery.execute('git', ['merge-base', '--is-ancestor', job.head || job.candidateBase!, result.commit],
        { cwd: job.worktree, timeout: 15000, readOnly: true });
    const unpublished = job.stage === 'implement' ? await readUnpublishedCheckout(store, delivery.execute, job, candidate) : undefined;
    await checkAdoption(delivery, job, candidate, unpublished && { target: unpublished.target, published: unpublished.candidate });
    if (job.pr) {
        const p = await delivery.verifyPR(job, true);
        if (p.state !== 'open' || p.merged_at || p.draft || p.head.sha !== job.head || p.head.ref !== job.branch ||
            p.head?.repo?.full_name !== store.project.repository || p.base.ref !== store.project.target || p.number !== job.pr)
            throw Error('Original PR changed');
    }
    await sessionBridge?.refresh();
    const checkout = await observeReviewCheckout(delivery, candidate);
    store.transaction(() => {
        ownership();
        if (job.stage === 'implement') assertUnpublishedEffects(store, job);
        Object.assign(worker, settings);
        const original = continuationWorkerProof(store, job, worker, false, job.worktree, 'delivery', proof);
        if (original.assignment.writerBinding.head !== (job.head || job.candidateBase) || !isDeepStrictEqual(original.result, result))
            throw Error('Original quota writer candidate or result changed');
        const proposal = job.stage === 'implement' && result.evidence.find(e => e.kind === 'pr' && e.commit === result.commit);
        if (job.stage === 'implement' && !proposal) throw Error('Original sealed PR proposal required');
        const step = { stage: job.stage, result, workerId: worker.id, nativeResultSha256: digest(result), quotaWriter: true as const,
            boundWriterSha256: worker.writerRouteSha256, ...(proposal ? { writerProposalSha256: artifact(store, proposal.path).sha256 } : {}) };
        if (job.stage === 'implement') {
            recordJobApproach(job, result.approach!, 'developer', false, true, result);
            job.technicalReviewWriter = sealWriterHandoff(store, job, worker, result, job.steps.length, checkout, true);
            delete job.technicalReviewCredit;
            job.head = result.commit;
            job.stage = 'review';
            job.status = 'queued';
            job.detail = 'Original quota writer verified. Independent technical review queued.';
        } else job.detail = 'Original quota writer verified. The published PR and current base still require reconciliation.';
        job.steps.push(step);
        store.emit('quota-writer-recovered', job.detail, 'pm', job.key);
    });
    return true;
}
