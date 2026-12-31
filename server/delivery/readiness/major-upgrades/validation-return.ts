import { majorCandidate, type Candidate } from './candidate';
import { draftLaneReceipt, assertDraftLane } from '../../stopped-card/lane-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { currentMergeChecks } from '../github-check-selection';
import { CandidateMismatch } from './candidate-proof';
import { adoptionFor } from '../../repairs/bot-redo/ledger';
import { unsettledFor } from '../../attempts/draft-retry';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { openJobOwner } from '../../intake/open-job-owner';
import { currentAssignment } from '../../../workers/assignment-context';
import type { Store } from '../../../store/store';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

export function validationOwnershipRefusal(store: Store, job: TicketJob) {
    const claim = currentAssignment()?.claim;
    if (store.activeClaims().some(active => active.work.id === `ticket:${job.key}`) ||
        store.state.workLog?.some(worker => worker.requestId === job.id &&
            (worker.status === 'running' || worker.status === 'stopping') && (!claim || worker.claimId !== claim.id)))
        return 'Another owner is active on this validation delivery';
}

/** Automatic validation is tied to the card the Office actually returned, even after a restart. */
export async function verifyValidationReturn(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const card = job.stoppedCard, proof = card?.validation;
    if (!proof || job.stage !== 'validate') return;
    const { store } = delivery;
    if (pr.state !== 'open' || pr.draft !== false || pr.mergeable !== true || pr.merged_at ||
        proof.head !== job.head || proof.head !== pr.head?.sha || proof.merge !== pr.merge_commit_sha ||
        proof.adoption !== adoptionFor(store, job)?.id || card.stage !== 'validate' &&
        !(card.stage === 'lead-pr' && (job.steps.at(-1)?.stage === 'major-repair-return' ||
            job.steps.at(-1)?.stage === 'major-review-gap' && job.steps.at(-1)?.result.commit === job.head)))
        throw new CandidateMismatch('Major upgrade mismatch. Validation candidate changed before paired QA');
    try {
        await currentMergeChecks(delivery, job, pr);
        if (!await openJobOwner(store, delivery.execute, job)) throw Error('The issue lost its admitted owners');
        await assertDraftLane(store, job, delivery.execute, true);
        assertFieldSettled(store, draftLaneReceipt(store, job, true).route, '');
        const refusal = validationOwnershipRefusal(store, job);
        if (refusal) throw Error(refusal);
        if (job.stoppedCard !== card || card.validation !== proof || unsettledFor(store, job, unsettledEffects(store)))
            throw Error('Validation authority changed');
    } catch (error) {
        if (error instanceof Error && error.message === 'A person changed the stopped issue card' && card.validation === proof) {
            card.humanMoved = true;
            delete card.validation;
        }
        throw new CandidateMismatch('Major upgrade mismatch. Validation checks, lane or ownership changed', { cause: error });
    }
}

/** Source preparation can span a human move. The last read belongs immediately before paired QA. */
export async function verifyValidationDispatch(delivery: GitHubDelivery, job: TicketJob,
    proof: NonNullable<TicketJob['stoppedCard']>['validation'], input: Candidate) {
    if (job.stoppedCard?.validation !== proof) throw Error('Automatic validation binding changed during preparation');
    if (!proof) return;
    if (job.stage !== 'validate') throw Error('Automatic validation stage changed');
    const pr = await delivery.verifyPR(job, true);
    if (pr.head?.sha !== input.head || pr.merge_commit_sha !== input.after ||
        (await majorCandidate(delivery, job, pr)).candidate !== input.candidate)
        throw new CandidateMismatch('Major upgrade mismatch. Prepared validation candidate changed');
    await verifyValidationReturn(delivery, job, pr);
}

/** Consume the binding synchronously at dispatch, after the last provider read. */
export function consumeValidationBinding(store: Store, job: TicketJob, proof: NonNullable<TicketJob['stoppedCard']>['validation']) {
    const card = job.stoppedCard;
    if (card?.validation !== proof || proof && adoptionFor(store, job)?.id !== proof.adoption)
        throw Error('Automatic validation authority changed before QA');
    if (!card || !proof) return;
    const refusal = validationOwnershipRefusal(store, job);
    if (refusal) throw new CandidateMismatch('Major upgrade mismatch. ' + refusal);
    delete card.validation;
}
