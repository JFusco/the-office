import { readOnlyStop } from './read-only-stop';
import type { Store } from '../store/store';
import type { Stage, Ticket } from '../../src/shared';

type Stopped = Pick<Ticket, 'key' | 'stage' | 'results' | 'repairCycle' | 'progressUpdates'>;
const applies = (store: Store, ticket: Stopped, stage: Stage) => ticket.stage === stage && !!readOnlyStop(ticket, store.state.workLog || []);

/** Said to the worker that runs the stage again, because the ticket and the IT diagnostics still describe the stop. */
export function readOnlyStopNote(store: Store, ticket: Stopped, stage: Stage): string {
    return applies(store, ticket, stage) ? `RERUN AFTER A STOPPED READ: an earlier ${stage} run on this ticket stopped before it returned a result, and the harness is running the stage again. The harness ran that worker read-only, so it wrote nothing. Its stop, the receipt the harness recorded for it and its IT diagnosis are history, not open items: do not block on them, wait for their reconciliation or restate that receipt.` : '';
}

/** The ticket as that worker should read it: without the placeholder result the runner wrote for the stopped run. */
export function withoutReadOnlyStop<T extends Stopped>(store: Store, ticket: T, stage: Stage): T {
    if (!applies(store, ticket, stage)) return ticket;
    const { [stage]: _stopped, ...results } = ticket.results;
    return { ...ticket, results: results as T['results'] };
}

/** Said to the PM read-back before a resume of such a stop, whose saved error may still speak of external effects. */
export function readOnlyStopReadback(store: Store, ticket: Stopped | undefined): string {
    return ticket && applies(store, ticket, ticket.stage) ? `
STOPPED READ: the earlier ${ticket.stage} run on this ticket stopped before it returned a result. The harness ran that worker read-only, so it wrote nothing and there is no external action of that run to reconcile. Wording in the ticket's saved error about external effects or reconciliation describes that stop and is history, not a blocker for this read-back. Any other hold, ownership or eligibility finding still applies.` : '';
}
