import { gitLauncherReturn } from './git-launcher-return';
import { literalReservation, literalReturn } from './literal-return';
import { baselineReturn } from './correction-baseline';
import { isDeepStrictEqual } from 'node:util';
import { installerReturn } from './installer-return';
import { reviewCorrection } from './review-correction';
import { selectionReturn } from './selection-return';
import { majorNext } from './evidence';
import { baseRefusal } from './base-refusal';
import { stalePublisher } from '../publisher-target';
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
import { landedRepairs, repairRefresh, reviewedBase, touchesUpgrade } from './landed-repair';
import { majorCandidate, majorOwner, replacementHead } from './candidate';
import { CandidateMismatch } from './candidate-proof';
import { beforeMajorQA, mismatch, repeatedMajorStop } from './recheck';
import { validationOwnershipRefusal } from './validation-return';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

const waiting = 'Major validation recheck. ';
function boundReturn(store: GitHubDelivery['store'], job: TicketJob) {
    return installerReturn(store, job) ?? baselineReturn(store, job) ?? gitLauncherReturn(store, job);
}
function returnStep(store: GitHubDelivery['store'], job: TicketJob) {
    return selectionReturn(store, job) ?? literalReturn(store, job);
}
function eligible(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, card = job.stoppedCard, stop = job.stop, saved = stop?.majorCheck;
    if (!job.existingPR || !majorBranch(job.branch) || !job.pr || !job.head || job.status !== 'blocked') return false;
    const correction = returnStep(store, job);
    if (job.stage !== 'validate' && correction?.stage !== 'major-review-gap' && correction?.stage !== 'major-repair-return') return false;
    const selection = !!correction || !!boundReturn(store, job) || !stop && baseRefusal(store, job);
    if (!selection && (stop?.kind !== 'unclassified' || stop.botRedo) ||
        job.mergeAttempt || job.mergeCommit || job.mergeApprovalRequired || job.mergeIntentId ||
        !selection && (!beforeMajorQA(store, job) ||
        (saved ? saved.head !== job.head || !mismatch(saved.reason) || !job.detail.startsWith(waiting) : !mismatch(job.detail))) ||
        !card || card.validation && (card.validation.adoption !== adoptionFor(store, job)?.id ||
            card.validation.head !== job.head || Date.parse(card.validation.nextAt || '') > store.clock.now().getTime()) ||
        card.humanMoved || card.stage !== job.stage ||
        !(card.phase === 'commented' && card.stop === stoppedAt(job) && card.reason === shown(saved?.reason ?? job.detail, 2, 480) ||
            card.phase === 'released' && (selection || card.automationReturn && card.stop === stoppedAt(job) || repeatedMajorStop(store, job))) ||
        !stoppedCardEligible(store, job) ||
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

/** Recheck the candidate before tests, including an authenticated stale-base selection. Only a landed repair may rebind to a verified replacement. Never write the branch or card here. */
export async function recheckMajorValidation(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, stop = job.stop;
    const last = job.stoppedCard?.selectionCheck;
    if (last && last.stop === stoppedAt(job) && Date.parse(last.nextAt) > store.clock.now().getTime()) return;
    if (!eligible(delivery, job) || Date.parse(stop?.majorCheck?.nextAt || '') > store.clock.now().getTime()) return;
    const bound = boundReturn(store, job);
    const retry = bound?.step ?? returnStep(store, job);
    let returned: TicketJob['steps'][number] | undefined;
    let literal: ReturnType<typeof literalReservation> | undefined;
    const repair = retry?.stage === 'major-repair-return';
    const repairs = () => repair ? landedRepairs(store, job) : [];
    const identity = () => digest([job, store.project, adoptionFor(store, job), repairs()]);
    let head = job.head;
    const before = identity(), current = () => identity() === before && eligible(delivery, job) &&
        (bound ? digest(boundReturn(store, job) ?? null) === digest(bound)
            : !retry || digest(returnStep(store, job) ?? null) === digest(retry));
    let merge = '', reason = 'PR or native issue link unavailable';
    try {
        const pr = await delivery.verifyPR(job, true);
        if (!nativeLinked(pr)) throw Error('PR is not natively linked to this exact project issue');
        merge = pr.merge_commit_sha || '';
        reason = 'Pin Courier verification unavailable';
        if (repair && !job.mergeAuthorization && replacementHead(delivery, job, pr)) head = pr.head.sha;
        const subject = head === job.head ? job : { ...job, head };
        if (pr.head?.sha !== head || pr.head?.ref !== job.branch) {
            reason = 'Head or branch changed';
            throw Error(reason);
        }
        majorOwner(delivery, job, pr, await automationMergePolicy(delivery, subject, pr));
        reason = 'Current head checks unavailable';
        await currentMergeChecks(delivery, subject, pr);
        reason = 'Candidate evidence unavailable';
        let refresh = false;
        try {
            const input = await majorCandidate(delivery, subject, pr);
            if (repair) {
                reason = 'Waiting for a completed repair on the affected paths';
                const base = reviewedBase(store, job);
                if (!base || input.base === base || !await touchesUpgrade(delivery, input, repairs())) throw Error(reason);
            }
            if (bound && !isDeepStrictEqual(input, bound.input)) throw Error(reason);
            if (retry) {
                if (retry.stage === 'major-literal-return') literal = literalReservation(store, job, input);
                const next = majorNext(store, job, input);
                returned = reviewCorrection(store, job, input, retry);
                if (next !== 'validate' && !(next === 'lead-pr' && retry.stage === 'major-review-gap')) throw Error(reason);
            }
        }
        catch (error) {
            if (retry?.stage === 'major-literal-return' || bound || head !== job.head || !(error instanceof CandidateMismatch) || !/^Major upgrade mismatch\. target parent expected [a-f0-9]{40}, observed [a-f0-9]{40}$/.test(error.message)) throw error;
            const proof = await stalePublisher(delivery, job, pr, true);
            if (!proof || repair && !await repairRefresh(delivery, job, proof, repairs())) throw error;
            refresh = true;
        }
        reason = 'Admitted issue ownership changed or unavailable';
        if (!await openJobOwner(store, delivery.execute, job)) throw Error(reason);
        if (!current()) return;
        reason = 'Original Block lane or revision changed or unavailable. Operator review required';
        await assertDraftLane(store, job, delivery.execute, job.stoppedCard?.phase === 'released');
        if (!current()) return;
        delete job.stoppedCard!.selectionCheck;
        if (refresh) {
            if (repair && retry) job.steps.push(retry);
            delete job.stoppedCard!.validation;
            job.stage = 'merge';
            job.status = 'watching';
            delete job.stop;
            job.detail = 'The test merge is stale. Recheck the bot refresh before selecting tests again.';
            store.save();
            return;
        }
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
            if (stop) stop.majorCheck = { head: job.head, merge, reason: stop.majorCheck?.reason ?? job.detail, nextAt: '' };
            job.stoppedCard!.humanMoved = true;
            delete job.stoppedCard!.validation;
            job.detail = 'Validation requires operator review after a change to the stopped card.';
            store.save();
            return;
        }
        const nextAt = new Date(store.clock.now().getTime() + 5 * 60_000).toISOString();
        if (!stop || retry) {
            job.stoppedCard!.selectionCheck = { stop: stoppedAt(job), reason, nextAt };
            store.save();
            return;
        }
        stop.majorCheck = { head: job.head, merge, reason: stop.majorCheck?.reason ?? job.detail, nextAt };
        job.detail = waiting + reason + '. Next check after ' + nextAt;
        store.save();
        return;
    }
    if (returned) {
        if (job.head !== head) {
            job.head = head;
            delete job.reviewContext;
            delete job.reviewInputSha256;
        }
        if (literal) literal.state = 'running';
        job.steps.push(returned);
        job.stage = 'validate';
        delete job.stop;
    }
    job.stoppedCard!.validation = { head: job.head, merge, adoption: adoptionFor(store, job)!.id,
        nextAt: new Date(store.clock.now().getTime() + 5 * 60_000).toISOString() };
    job.status = 'queued';
    job.detail = 'Fresh major candidate verified. Paired validation and independent review are still required.';
    store.save();
}
