import { CurrentChecksFailed } from '../current-checks-failed';
import { shown } from '../../parking/metadata-park-words';
import { digest } from '../../../store/readback-evidence';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { openJobOwner } from '../../intake/open-job-owner';
import { majorBranch } from '../../intake/dependency-bots/major-lane';
import { adoptionFor } from '../../repairs/bot-redo/ledger';
import { nativeLinked } from '../../repairs/bot-redo/recovery-reader';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { assertAutomationEffects } from '../automation-effects';
import { automationMergePolicy } from '../automation-merge';
import { checksReadAgain, currentMergeChecks } from '../github-check-selection';
import { harnessMayMerge } from '../merge-ceiling';
import { majorCandidate, majorOwner } from './candidate';
import { CandidateMismatch } from './candidate-proof';
import { beforeMajorQA, mismatch, repeatedMajorStop } from './recheck';
import { validationOwnershipRefusal } from './validation-return';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

const waiting = 'Major validation recheck. ';
function eligible(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, card = job.stoppedCard, stop = job.stop, saved = stop?.majorCheck;
    if (job.stage !== 'validate' || job.status !== 'blocked' || stop?.kind !== 'unclassified' || stop.botRedo ||
        !job.existingPR || !majorBranch(job.branch) || !job.pr || !job.head ||
        job.mergeAttempt || job.mergeCommit || job.mergeApprovalRequired || job.mergeIntentId ||
        !beforeMajorQA(store, job) ||
        (saved ? saved.head !== job.head || !mismatch(saved.reason) || !job.detail.startsWith(waiting) : !mismatch(job.detail)) ||
        !card || card.validation && (card.validation.adoption !== adoptionFor(store, job)?.id ||
            card.validation.head !== job.head || Date.parse(card.validation.nextAt || '') > store.clock.now().getTime()) ||
        card.humanMoved || card.stage !== job.stage ||
        !(card.phase === 'commented' && card.stop === stoppedAt(job) && card.reason === shown(saved?.reason ?? job.detail, 2, 480) ||
            card.phase === 'released' && repeatedMajorStop(store, job)) || !stoppedCardEligible(store, job) ||
        !assessDeliveryEligibility(store, job).eligible || validationOwnershipRefusal(store, job) || !harnessMayMerge(store) ||
        job.mergeAuthorization && job.mergeAuthorization.head !== job.head ||
        !(store.state.coordination?.merges?.enabled || job.mergeAuthorization?.head === job.head) ||
        store.state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status)) ||
        unsettledFor(store, job, unsettledEffects(store))) return false;
    try {
        majorOwner(delivery, job, { head: { ref: job.branch } }, 'pin-courier');
        assertAutomationEffects(store, job);
        assertFieldSettled(store, draftLaneReceipt(store, job, card.phase === 'released').route, '');
        return true;
    } catch { return false; }
}

/** Observe only a pre-QA candidate stop. Never accept a replacement head, run a repair or return a card here. */
export async function recheckMajorValidation(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, stop = job.stop;
    if (!stop || !eligible(delivery, job) || Date.parse(stop.majorCheck?.nextAt || '') > store.clock.now().getTime()) return;
    const identity = () => digest([job, store.project, adoptionFor(store, job)]);
    const before = identity(), current = () => identity() === before && eligible(delivery, job);
    let merge = '', reason = 'PR or native issue link unavailable';
    try {
        const pr = await delivery.verifyPR(job, true);
        if (!nativeLinked(pr)) throw Error('PR is not natively linked to this exact project issue');
        merge = pr.merge_commit_sha || '';
        reason = 'Pin Courier verification unavailable';
        if (pr.head?.sha !== job.head || pr.head?.ref !== job.branch) {
            reason = 'Head or branch changed';
            throw Error(reason);
        }
        majorOwner(delivery, job, pr, await automationMergePolicy(delivery, job, pr));
        reason = 'Current head checks unavailable';
        await currentMergeChecks(delivery, job, pr);
        reason = 'Candidate evidence unavailable';
        await majorCandidate(delivery, job, pr);
        reason = 'Admitted issue ownership changed or unavailable';
        if (!await openJobOwner(store, delivery.execute, job)) throw Error(reason);
        if (!current()) return;
        reason = 'Original Block lane or revision changed or unavailable. Operator review required';
        await assertDraftLane(store, job, delivery.execute, job.stoppedCard?.phase === 'released');
        if (!current()) return;
    } catch (error) {
        if (!current()) return;
        if (error instanceof Error && error.message === 'Automation PR head or target changed') reason = 'Head or target changed';
        if (error instanceof Error && error.message.startsWith('Automation merge is blocked:')) reason = 'Pin Courier qualification refused';
        if (checksReadAgain(error)) reason = 'Waiting for current head checks';
        if (error instanceof CurrentChecksFailed) reason = 'Current head checks failed';
        if (error instanceof CandidateMismatch) reason = error.message;
        if (error instanceof Error && error.message === 'PR is not natively linked to this exact project issue')
            reason = 'Missing native issue link';
        if (error instanceof Error && error.message === 'PR repository or target does not match this project')
            reason = 'Target or repository changed';
        if (error instanceof Error && error.message === 'A person changed the stopped issue card') {
            stop.majorCheck = { head: job.head, merge, reason: stop.majorCheck?.reason ?? job.detail, nextAt: '' };
            job.stoppedCard!.humanMoved = true;
            delete job.stoppedCard!.validation;
            job.detail = 'Validation requires operator review after a change to the stopped card.';
            store.save();
            return;
        }
        const nextAt = new Date(store.clock.now().getTime() + 5 * 60_000).toISOString();
        stop.majorCheck = { head: job.head, merge, reason: stop.majorCheck?.reason ?? job.detail, nextAt };
        job.detail = waiting + reason + '. Next check after ' + nextAt;
        store.save();
        return;
    }
    job.stoppedCard!.validation = { head: job.head, merge, adoption: adoptionFor(store, job)!.id,
        nextAt: new Date(store.clock.now().getTime() + 5 * 60_000).toISOString() };
    job.status = 'queued';
    job.detail = 'Fresh major candidate verified. Paired validation and independent review are still required.';
    store.save();
}
