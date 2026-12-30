import type { TicketJob } from '../../src/shared';
import { assertCheckoutOwner, assertCheckoutSession, CheckoutHold, currentCheckoutOwner, recordCheckoutHold,
    type CheckoutSource } from '../delivery/candidate/checkout-ownership';
import { ordinaryCheckout } from '../delivery/candidate/competing-checkout';
import type { ScheduledWork } from './scheduler';

/** Only a refusal is cached. Let other queued work pass this head while waiting for the next ownership observation. */
const waits = new WeakMap<TicketJob, { until: number; reason: string }>();

/** Selection stays pure. Read Git only after a slot is reserved, before any claim or writer timing is recorded. */
export function guardCheckoutClaim(item: ScheduledWork, job: TicketJob, prerequisitesMet: () => boolean, source?: CheckoutSource) {
    if (!source || job.status !== 'queued' || !ordinaryCheckout(job) || item.eligibility.state !== 'runnable' ||
        !['implement', 'scope-repair', 'draft', 'update-base'].includes(job.stage)) return;
    const { store, execute } = source, waiting = waits.get(job);
    if (waiting && store.clock.now().getTime() < waiting.until) {
        item.eligibility = { state: 'waiting', reason: waiting.reason, owner: 'Office', nextCheckAt: new Date(waiting.until).toISOString() };
        return;
    }
    const current = currentCheckoutOwner(source, job.key, job.id);
    const previous = item.claimEligible;
    const binding = () => [job.id, job.key, job.head, job.branch, job.worktree, job.stage];
    const expected = binding();
    const matches = () => job.status === 'queued' && store.state.coordination?.jobs?.includes(job) &&
        ordinaryCheckout(job) && binding().every((value, i) => value === expected[i]);
    item.beforeClaim = async () => {
        if (!matches()) return false;
        try {
            await assertCheckoutOwner(store, execute, job, current);
            waits.delete(job);
            return true;
        } catch (error) {
            if (!(error instanceof CheckoutHold)) throw error;
            if (matches()) {
                waits.set(job, { reason: error.message, until: store.clock.now().getTime() + 10_000 });
                recordCheckoutHold(store, job.key, error);
            }
            return false;
        }
    };
    item.claimEligible = () => {
        if (!matches() || !prerequisitesMet() || previous && !previous()) return false;
        try { assertCheckoutSession(store, job, current); return true; }
        catch { return false; }
    };
}
