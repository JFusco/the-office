import { isDeepStrictEqual } from 'node:util';
import { publisherRecoveryRequest } from '../../../../src/contracts/publisher-recovery';
import type { TicketJob } from '../../../../src/shared';
import { projectPolicy } from '../../../office/project-policy';
import { artifact } from '../../../store/readback-evidence';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import type { Store } from '../../../store/store';
import { assertDeliveryMayMutate } from '../../harness/guards';
import { harnessDelivers } from '../../harness/scope';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { unsettledFor } from '../../attempts/draft-retry';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { reconcileCIDiagnosis } from '../../repairs/reconcile-ci-diagnosis';
import { verifySuccessorRun, verifySuccessorTag } from './github-proof';
import { verifyNpmPublication } from './npm-proof';

export function admitPublisherRecovery(store: Store, job: TicketJob, expectedHead: string | undefined, input: unknown) {
    const request = publisherRecoveryRequest.parse(input);
    if (!assessDeliveryEligibility(store, job).eligible || !harnessDelivers(store, job) || projectPolicy(store.project).npmPublisher !== 'push' ||
        job.stage !== 'ci-recovery' || !['blocked', 'interrupted'].includes(job.status) || job.head !== expectedHead ||
        !job.ciRecoveryAttemptAt || !job.mergeCommit || job.ciFollowupKey || job.ciPublisherRecovery?.proof ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('A stopped push-publisher delivery with its exact reviewed head and settled harness writes is required');
    const readers = store.state.workLog?.filter(w => w.id === request.auditWorker && w.requestId === job.id &&
        w.stage === 'ci-recovery-original-readback' && w.status === 'completed' && w.executionStatus === 'completed');
    if (readers?.length !== 1) throw new Error('The original CI diagnosis needs a completed independent audit');
    const proposed = { request, head: job.head, merge: job.mergeCommit };
    if (job.ciPublisherRecovery && !isDeepStrictEqual(job.ciPublisherRecovery, proposed))
        throw new Error('A different publication reconciliation is already attached to this delivery');
    store.transition('publisher-recovery-queued', 'Office queued verification of the successor npm release and the original diagnosis audit.', () => {
        job.ciPublisherRecovery = proposed;
        job.status = 'queued';
        job.detail = 'Office will verify the successor npm release and the original diagnostic worker before closeout.';
    }, 'pm', job.key);
}

async function verifyEvidence(delivery: GitHubDelivery, job: TicketJob) {
    const attempt = job.ciPublisherRecovery;
    if (!attempt || attempt.head !== job.head || attempt.merge !== job.mergeCommit)
        throw new Error('Successor publication recovery no longer matches the original merge');
    const { request } = attempt, { repository, target } = delivery.store.project;
    const run = await verifySuccessorRun(delivery, job, request);
    const tag = await verifySuccessorTag(delivery, request.version, run.head_sha, run.run_started_at, run.updated_at);
    const integrity = await verifyNpmPublication({
        repository, branch: target, name: tag.name, version: request.version, commit: tag.commit,
        run: run.id, attempt: run.run_attempt, source: run.head_sha,
    });
    return { release: tag.release, package: tag.name, integrity, source: run.head_sha };
}

export async function recoverSuccessorPublication(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, snapshot = structuredClone(job.ciPublisherRecovery), head = job.head;
    const guard = () => {
        assertDeliveryMayMutate(store, delivery.jobs, job, head);
        if (store.state.draining || job.stage !== 'ci-recovery' || job.status !== 'working' || job.ciFollowupKey ||
            job.mergeCommit !== snapshot?.merge || !isDeepStrictEqual(job.ciPublisherRecovery, snapshot) ||
            unsettledFor(store, job, unsettledEffects(store)) || job.steps.some(s => hasUncertainEffects(s.stage, s.result)))
            throw new Error('The original publisher recovery identity or effects changed');
    };
    guard();
    const proof = await verifyEvidence(delivery, job);
    guard();
    if (!await reconcileCIDiagnosis(delivery, job)) throw new Error('The original diagnostic worker still needs no-write proof');
    store.transaction(() => {
        guard();
        job.ciPublisherRecovery!.proof = { ...proof, observedAt: store.clock.now().toISOString() };
        job.stage = 'closeout';
        job.status = 'queued';
        job.detail = 'The successor npm release and original diagnosis audit were verified. The original delivery is queued for closeout.';
        store.emit('publisher-recovery-verified', job.detail, 'pm', job.key);
    });
}

export async function verifiedSuccessorForCloseout(delivery: GitHubDelivery, job: TicketJob) {
    const recovery = job.ciPublisherRecovery, saved = recovery?.proof, audit = job.ciRecoveryNoWriteProof;
    if (!recovery || !saved || !audit || audit.readerWorkerId !== recovery.request.auditWorker ||
        artifact(delivery.store, audit.evidencePath).sha256 !== audit.sha256)
        throw new Error('Succession and original no-write proof are required before publisher closeout');
    const observed = await verifyEvidence(delivery, job);
    const { observedAt: _, ...identity } = saved;
    if (!isDeepStrictEqual(observed, identity)) throw new Error('The verified successor publication changed');
    if (await reconcileCIDiagnosis(delivery, job, undefined, undefined, 'closeout') !== true)
        throw Error('The original publication diagnosis is no longer verified');
    return 'The original release attempt failed. The verified successor published ' + saved.package + '@' +
        recovery.request.version + ' from ' + observed.source.slice(0, 7) + '. ' + observed.release;
}
