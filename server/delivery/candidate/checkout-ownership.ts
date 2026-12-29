import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { SessionBridge } from '../../workers/session-bridge';
import type { Execute } from '../board/project-graphql';
import { checkCompetingCheckout, CompetingCheckout, ordinaryCheckout, type CheckoutCandidate } from './competing-checkout';

export type CurrentOwner = () => {
    project: string; key: string; fresh: boolean; complete: boolean; ownership?: { status: string };
} | undefined;
export interface CheckoutSource { store: Store; execute: Execute; sessionBridge?: Pick<SessionBridge, 'forProject'> }

export class CheckoutHold extends Error {
    constructor(message: string, public readonly competing = false) { super(message); }
}

/** Standalone Git readers have no session bridge. The service supplies its shared, timestamped view. */
export function currentCheckoutOwner(source: CheckoutSource, key: string, requestId = ''): CurrentOwner | undefined {
    if (source.sessionBridge) return () => source.sessionBridge?.forProject(source.store, key, requestId);
}

export function assertCheckoutSession(store: Store, job: CheckoutCandidate, current?: CurrentOwner) {
    if (!ordinaryCheckout(job) || !current) return;
    const view = current();
    if (view?.project === store.project.id && view.key === job.key) {
        if (view.ownership?.status === 'owned') throw new CheckoutHold(`Another session owns ${job.key}. Preserve both checkouts.`, true);
        if (view.fresh && view.complete) {
            if (view.ownership?.status === 'clear') return;
            if (view.ownership?.status === 'uncertain') throw new CheckoutHold(`Session ownership for ${job.key} is ambiguous.`);
        }
    }
    throw new CheckoutHold(`A fresh, complete ownership inventory for ${job.key} is unavailable.`);
}

/** No Git output, branch names or checkout paths enter a stop reason, event or comment. */
export async function assertCheckoutOwner(store: Store, execute: Execute, job: CheckoutCandidate, current?: CurrentOwner) {
    if (!ordinaryCheckout(job)) return;
    const binding = () => [store.project.repo, job.key, job.branch, job.pr, job.existingPR, job.featureBinding];
    const observed = binding();
    try {
        await checkCompetingCheckout(execute, store.project.repo, job);
        if (binding().some((v, i) => v !== observed[i]))
            throw new CheckoutHold('The delivery changed during the checkout read.');
        assertCheckoutSession(store, job, current);
    } catch (error) {
        if (error instanceof CheckoutHold) throw error;
        if (error instanceof CompetingCheckout) throw new CheckoutHold(error.message, true);
        throw new CheckoutHold(`The checkout inventory for ${job.key} could not be verified.`);
    }
}

export function recordCheckoutHold(store: Store, key: TicketJob['key'], hold: CheckoutHold) {
    if (!store.state.events.some(e => e.kind === 'checkout-held' && e.message === hold.message))
        store.emit('checkout-held', hold.message, 'pm', key);
}
