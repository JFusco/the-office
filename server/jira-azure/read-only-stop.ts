import { pilotReleasedAt } from './taken-back/released';
import { classifyStop } from '../delivery/pipeline/stop-reason';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { Store } from '../store/store';
import { CommandFailure } from '../workers/process';
import { stoppedAtContractGate } from '../workers/record-failure';
import { workerProfile } from '../workers/worker-profiles';
import { ownReceipts } from './superseded-receipts';
import type { Stage, Ticket, WorkTime } from '../../src/shared';
import { workKey, type StopReason } from '../../src/contracts/work';

/** What the stage runner writes on the receipt of the result it makes itself when a stage's worker returned nothing (`ticket-stage-runner.ts`). */
export const NO_RESULT_RECEIPT = 'Worker did not return a verified final result';

/**
 * A dispatched read-only worker can exit, time out or hit its provider limit. A refusal before launch
 * cannot establish what a previous writer did.
 */
const WROTE_NOTHING: readonly string[] = ['other', 'transient-read', 'provider-limit'];
const wroteNothing = (failure: Pick<CommandFailure, 'category' | 'code' | 'dispatched'>) =>
    failure.dispatched === true && !failure.code && WROTE_NOTHING.includes(failure.category);

type Run = Pick<WorkTime, 'ticket' | 'stage' | 'status' | 'failure' | 'completionAccepted' | 'executionStatus'> & { endedAt?: string };
type StoppedReadTicket = Pick<Ticket, 'key' | 'stage' | 'results' | 'repairCycle' | 'progressUpdates'>;

/** The typed failure of a run that stopped as a read and wrote nothing, or undefined. */
export function stoppedReadFailure(run: Run | undefined) {
    if (run?.status === 'failed' && run.executionStatus !== 'completed' && !run.completionAccepted &&
        run.failure && wroteNothing(run.failure)) return run.failure;
}

/** Match the thrown error to the failure recorded by the stage worker in this attempt. */
export function readOnlyFailure(error: unknown, run: Run | undefined): error is CommandFailure {
    return error instanceof CommandFailure && wroteNothing(error) && stoppedReadFailure(run)?.category === error.category;
}

/** A local contract refusal can account for this read only, with no new retry eligibility. */
export function localReadContractStop(store: Store, ticket: Ticket, error: unknown, run: WorkTime | undefined): boolean {
    if (!(error instanceof CommandFailure) || error.dispatched !== false || !error.contractId ||
        !run?.failure || !stoppedAtContractGate(run) || run.executionStatus === 'completed' || run.completionAccepted ||
        run.failure.contractId !== error.contractId || run.failure.category !== error.category ||
        workerProfile(run.stage, false).name !== 'reader') return false;
    const priorFailure = store.state.workLog?.some(prior => prior.ticket === ticket.key && !prior.completionAccepted &&
        (prior.failure?.category === 'uncertain-effect' ||
            prior.stage === 'transition' && prior.failure?.category === 'cancelled' && prior.failure.dispatched));
    const unverifiedTransition = ticket.progressUpdates?.some(update => update.result.receipts.some(receipt =>
        receipt.action === 'jira-transition' && (!receipt.verified || receipt.uncertain)));
    const uncertainReceipt = Object.values(ticket.results).some(result =>
        result && ownReceipts(ticket, result.receipts).some(receipt => receipt.uncertain));
    if (priorFailure || unverifiedTransition || uncertainReceipt) return false;

    const { workKeys } = unsettledEffects(store);
    return ![ticket.key, 'ticket:' + ticket.key].some(id => workKeys.has(workKey({ projectId: store.project.id, kind: 'delivery', id })));
}

/** A confirmed read's diagnostic cannot label its own stop as an unknown write. */
export function readOnlyStopReason(error: CommandFailure, paused: boolean, now: Date): StopReason {
    const kind = classifyStop(error, paused);
    const readKind = error.category === 'transient-read' ? 'transient' : paused ? 'paused' : 'unclassified';
    return { kind: kind === 'uncertain-effect' ? readKind : kind, at: now.toISOString() };
}

/** The blocker for such a stop, in plain words: nothing outside the run is unknown. */
export const readOnlyStopBlocker = (stage: Stage, error: unknown) => `The ${stage} worker stopped before it returned a result. It was a read and wrote nothing; the stage can be run again. ${String(error)}`;

/**
 * Match the runner's placeholder to the failed read, including placeholders written by older releases.
 * A later unconfirmed write still requires reconciliation.
 */
export function recordedReadOnlyStop<R extends Run>(ticket: StoppedReadTicket, attempts: readonly R[]) {
    const result = ticket.results[ticket.stage];
    if (result?.outcome !== 'blocked' || result.receipts.length !== 1) return;
    const [receipt] = result.receipts;
    if (receipt.action !== ticket.stage || receipt.target !== ticket.key || receipt.verified || receipt.detail !== NO_RESULT_RECEIPT) return;
    // Sam's single revised-approach assessment is never run a second time.
    if (ticket.repairCycle?.phase === 'diagnosis') return;
    const own = attempts.filter(run => run.ticket === ticket.key);
    const at = own.map(run => run.stage === ticket.stage && !['running', 'stopping'].includes(run.status)).lastIndexOf(true), run = own[at];
    const failure = stoppedReadFailure(run);
    // The placeholder is that run's own: it quotes the run's failure.
    if (!failure?.detail || !result.summary.includes(failure.detail)) return;
    const laterFailure = own.slice(at + 1).some(later => later.failure?.category === 'uncertain-effect' ||
        later.stage === 'transition' && later.failure?.category === 'cancelled' && later.failure.dispatched);
    const endedAt = Date.parse(run.endedAt ?? '');
    const laterTransition = ticket.progressUpdates?.some(update => Date.parse(update.at) >= endedAt &&
        update.result.receipts.some(receipt => receipt.action === 'jira-transition' && (!receipt.verified || receipt.uncertain)));
    return { run, needsReconciliation: laterFailure || !!laterTransition };
}

/** The failed read can run again once there is nothing to reconcile. */
export function readOnlyStop<R extends Run>(ticket: StoppedReadTicket, attempts: readonly R[]): R | undefined {
    const stopped = recordedReadOnlyStop(ticket, attempts);
    if (stopped && !stopped.needsReconciliation) return stopped.run;
}

/**
 * How many runs of the ticket's current stage in a row, ending with the latest, stopped as reads that wrote nothing.
 * Runs of a pilot the Office released (`taken-back/released.ts`) belong to that pilot and are not counted.
 */
export function consecutiveReadOnlyStops(ticket: Pick<Ticket, 'key' | 'stage' | 'progressUpdates'>, attempts: readonly Run[]): number {
    const since = pilotReleasedAt(ticket) ?? '';
    const finished = attempts.filter(run => run.ticket === ticket.key && run.stage === ticket.stage && !['running', 'stopping'].includes(run.status) && (!since || (run.endedAt ?? '') > since));
    let count = 0;
    while (count < finished.length) {
        const run = finished[finished.length - 1 - count];
        if (!stoppedReadFailure(run)) break;
        count++;
    }
    return count;
}
