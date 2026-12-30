import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { SessionBridge } from '../../workers/session-bridge';
import type { Execute } from '../board/project-graphql';
import { checkCompetingCheckout, CompetingCheckout, competingCheckoutMessage, ordinaryCheckout, type CheckoutCandidate } from './competing-checkout';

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

/** Writer dispatch already passed claim admission. Recheck positive ownership evidence from the live view. */
export function assertNoCompetingCheckoutSession(source: CheckoutSource, job: CheckoutCandidate & Pick<TicketJob, 'id'>) {
    try {
        assertCheckoutSession(source.store, job, currentCheckoutOwner(source, job.key, job.id));
    } catch (error) {
        if (!(error instanceof CheckoutHold)) throw error;
        if (error.competing) throw new CompetingCheckout(competingCheckoutMessage(job.key));
    }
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
    const unavailable = () => new CheckoutHold(`The checkout inventory for ${job.key} could not be verified.`);
    const gitHold = await checkCompetingCheckout(execute, store.project.repo, job).then(
        () => undefined,
        (error: unknown) => error instanceof CompetingCheckout ? new CheckoutHold(error.message, true) : unavailable(),
    );
    if (binding().some((v, i) => v !== observed[i]))
        throw new CheckoutHold('The delivery changed during the checkout read.');
    if (gitHold?.competing) throw gitHold;

    // A current session can confirm competition even when Git could not verify its inventory.
    try {
        assertCheckoutSession(store, job, current);
    } catch (error) {
        if (error instanceof CheckoutHold && error.competing) throw error;
        throw gitHold ?? (error instanceof CheckoutHold ? error : unavailable());
    }
    if (gitHold) throw gitHold;
}

export function recordCheckoutHold(store: Store, key: TicketJob['key'], hold: CheckoutHold) {
    if (!store.state.events.some(e => e.kind === 'checkout-held' && e.message === hold.message))
        store.emit('checkout-held', hold.message, 'pm', key);
}
