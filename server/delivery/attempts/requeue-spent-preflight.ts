import { unsettledEffects } from '../../operations/unsettled-effects';
import { harnessDelivers } from '../harness/scope';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { revisionTime } from '../recovery/board-block-effects';
import { priorMove } from '../stopped-card/board-write';
import { stoppedAt } from '../stopped-card/eligible';
import { unsettledFor } from './draft-retry';
import { bindingChanged, inScope } from './retry-binding';
import type { Store } from '../../store/store';
import type { AssignedIssue, TicketJob } from '../../../src/shared';

/**
 * Requeues a stopped `update-base` whose one base-preflight read retry is spent, once a person put its issue card back
 * in the lane the stop took it from. Only a stop proven to have sent nothing qualifies: a transient preflight read
 * before any write, with no settled card move, no unconfirmed write and nothing unsettled in the Effects ledger. The
 * gate reads the retry record, not the retry decision, which turns `ineligible` once a later stop has its own card.
 * The requeued job runs the ordinary stage from its preflight; the retry record stays spent. Returns the detail it
 * set; throws, changing nothing, for any other job.
 */
export function requeueSpentPreflight(store: Store, job: TicketJob, card: AssignedIssue): string {
    const refusal = spentPreflightRefusal(store, job, card);
    if (refusal) throw new Error(refusal);
    job.status = 'queued';
    job.detail = 'Card returned to its lane; update-base runs again from its preflight. The spent read sent nothing.';
    return job.detail;
}

function spentPreflightRefusal(store: Store, job: TicketJob, card: AssignedIssue): string | undefined {
    const retry = job.retry, binding = retry?.binding, stop = job.stop;
    if (job.stage !== 'update-base' || !['blocked', 'interrupted'].includes(job.status) || !harnessDelivers(store, job))
        return 'A stopped hands-off base update is required';
    if (!inScope(retry, job) || !binding || binding.mode !== 'base-preflight' || !retry.exhausted || stop?.kind !== 'transient' || bindingChanged(job, binding))
        return 'No spent base-update preflight read retry for this stage and head';
    // A stage read saves its proof only before any write; a bound retry's own failure stops before its stage runs.
    if (!stop.basePreflight && retry.latest?.at !== stop.at) return 'The stop is not proven to have come before any write';
    if (binding.preflight?.settledBoard || stop.basePreflight?.settledBoard) return 'An issue-card move settled before the stop';
    const stoppedCard = job.stoppedCard;
    if (stoppedCard?.phase !== 'commented' || stoppedCard.stop !== stoppedAt(job))
        return 'The current stop needs its own posted comment';
    const route = stoppedCard.route, observed = card.pickupBoard;
    if (!route || !observed || observed.project !== route.project ||
        observed.field !== route.field || observed.item !== route.item || observed.option !== route.source)
        return 'The card is not back in the lane it was stopped from';
    // A board read taken before the Office's own move to Block cannot answer it.
    const block = (priorMove(store, job, stoppedCard, false)?.receipt as { revision?: string } | null | undefined)?.revision;
    if (!block || !placedAfter(observed.revision, block)) return 'The card was not placed after the Office moved it to Block';
    const returned = priorMove(store, job, stoppedCard, true);
    const receipt = returned?.receipt as { item?: string; option?: string; revision?: string } | null | undefined;
    if (returned?.status === 'verified' && receipt?.item === observed.item && receipt.option === observed.option && receipt.revision === observed.revision)
        return 'The Office already returned the card at this revision';
    if (job.steps.some(step => hasUncertainEffects(step.stage, step.result)) || job.boardUpdates?.some(update => update.status !== 'verified' || update.readBack) ||
        unsettledFor(store, job, unsettledEffects(store)))
        return 'An unconfirmed write needs read-back';
}

function placedAfter(revision: string, block: string): boolean {
    try { return revisionTime(revision) > revisionTime(block); }
    catch { return false; }
}
