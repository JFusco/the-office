import { nextAttemptAt } from '../delivery/attempts/attempt-backoff';
import { holdReason } from '../office/project-holds';
import { jiraBinding } from '../office/project-bindings';
import { consecutiveReadOnlyStops, readOnlyStop } from './read-only-stop';
import type { Store } from '../store/store';
import type { DeliveryRequest, Stage, Ticket } from '../../src/shared';

/** Whether Jira still shows the ticket in `target`, by a harness read (`server/jira-azure/qa/status-held.ts`). */
type StatusHeld = (ticket: Ticket, target: string) => Promise<unknown>;

/** How many times Jira may fail to show the stage's status, a failed read included, before the stop is left to a person. */
const STATUS_READS = 3;
/**
 * Stops left to a person for the life of the process, by the id of the failed run: a resume a guard refused, or
 * that many reads that did not show the stage's status. Jira is not read for such a stop again.
 */
const leftToPerson = new WeakMap<object, Map<string, number>>();
const misses = (store: Store, stop: string) => leftToPerson.get(store)?.get(stop) ?? 0;
function miss(store: Store, stop: string, count = misses(store, stop) + 1) {
    const stops = leftToPerson.get(store) ?? new Map<string, number>();
    leftToPerson.set(store, stops.set(stop, count));
    return count;
}

/**
 * Requests one resume of each ticket whose stage stopped as a read that wrote nothing
 * (`server/jira-azure/read-only-stop.ts`), so the stage runs again without a person. The pauses grow as for any
 * automatic re-run (`server/delivery/attempts/attempt-backoff.ts`) and a provider's own retry time is kept; after
 * that many stops of the stage in a row the stop is a person's. One request per stop, whoever made it: a resume
 * that was refused or stopped at its read-back is not repeated. A hold, a pause, a parked ticket, a request
 * already queued, a write of the ticket still unsettled, or a Jira status a person has since changed leaves the
 * ticket alone. The resume is the ordinary one, so the PM read-back and every gate of the stage still run.
 */
export async function retryReadOnlyStops(store: Store, resume: (key: string) => DeliveryRequest | void, held: StatusHeld): Promise<string[]> {
    const resumed: string[] = [];
    if (store.state.paused || store.state.draining) return resumed;
    for (const ticket of store.state.tickets) {
        const due = dueRetry(store, ticket);
        if (!due) continue;
        const { key } = ticket, { stop, count } = due;
        const stages = jiraBinding(store.project).statuses.stages as Partial<Record<Stage, string>>;
        const target = stages[ticket.stage] ?? ticket.status;
        if (!target) continue;
        if (!await held(ticket, target).catch(() => undefined)) {
            if (miss(store, stop) === STATUS_READS)
                store.emit('read-only-stop-retry-left', `${key}: the ${ticket.stage} worker stopped as a read that wrote nothing, but Jira did not show the ticket in ${target} with its assignee in ${STATUS_READS} reads. The Office left it as it is; resume it by hand.`, 'pm', key);
            continue;
        }
        try {
            const queued = store.transaction(() => {
                const current = store.state.tickets.find(ticket => ticket.key === key);
                if (store.state.paused || store.state.draining || !current || dueRetry(store, current)?.stop !== stop) return false;
                if ((stages[current.stage] ?? current.status) !== target) return false;
                resume(key);
                store.emit('read-only-stop-retried', `${key}: the ${current.stage} worker stopped before it returned a result. It was a read and wrote nothing, so the Office is running the stage again (automatic re-run ${count}).`, 'pm', key);
                return true;
            });
            if (queued) resumed.push(key);
        }
        catch (error) {
            // A database failure is not a refusal: the next observation tries again.
            if ((error as NodeJS.ErrnoException)?.code === 'ERR_SQLITE_ERROR') throw error;
            miss(store, stop, STATUS_READS);
            store.emit('read-only-stop-retry-refused', `${key}: the ${ticket.stage} worker stopped as a read that wrote nothing, but its automatic resume was refused: ${String(error).replace(/^Error:\s*/, '')}. Resume it by hand.`, 'pm', key);
        }
    }
    return resumed;
}

/** The stop an automatic resume is due for now, by the id of its failed run, and which re-run of the stage this would be. */
function dueRetry(store: Store, ticket: Ticket): { stop: string; count: number } | undefined {
    if (!ticket.pilot || ticket.activity !== 'blocked' || ticket.parked || holdReason(store.project, ticket.key)) return;
    const log = store.state.workLog || [], run = readOnlyStop(ticket, log), result = ticket.results[ticket.stage];
    // Only while the ticket still stands on that stop: a later refusal or decision has its own words.
    if (!run || !run.endedAt || ticket.blocker !== result?.summary || misses(store, run.id) >= STATUS_READS) return;
    const queue = store.state.deliveryQueue || [];
    if (queue.some(request => request.key === ticket.key && (['queued', 'working'].includes(request.status) || request.requestedAt > run.endedAt!))) return;
    const count = consecutiveReadOnlyStops(ticket, log), at = nextAttemptAt(count - 1, new Date(run.endedAt));
    const now = store.clock.now().getTime(), providerAt = Date.parse(run.failure?.retryAt || '');
    if (!at || now < at.getTime() || now < providerAt) return;
    const open = store.db.prepare("SELECT id FROM effects WHERE status IN ('prepared', 'dispatching', 'uncertain')").all() as { id: string }[];
    const unsettled = open.some(({ id }) => {
        const effect = store.getEffect(id);
        return effect && (effect.target === ticket.key || effect.work.projectId === store.project.id &&
            effect.work.kind === 'delivery' && effect.work.id === ticket.key && effect.authorization === ticket.runId);
    });
    if (!unsettled) return { stop: run.id, count };
}
