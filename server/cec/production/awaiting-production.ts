import type { Ticket } from '../../../src/shared';
import type { Store } from '../../store/store';
import { pendingProductionMoves } from './move-readback';

/** How long a ticket verified on staging is followed. A change that never reaches production by ancestry is not followed forever. */
export const FOLLOW_DAYS = 30;

function withinFollowWindow(t: Ticket, now: Date): boolean {
    const cutoff = now.getTime() - FOLLOW_DAYS * 86400000;
    return t.pilot && t.stage === 'complete' && t.results['staging-qa']?.outcome === 'passed'
        && /^[a-f0-9]{40}$/i.test(t.commit) && (!t.production?.since || Date.parse(t.production.since) > cutoff);
}

/** Tickets the Office verified on staging and is still following, first seen within the last 30 days. */
export function isFollowed(t: Ticket, now: Date): boolean {
    return !t.production?.doneAt && withinFollowWindow(t, now);
}

function followed(store: Store): Ticket[] {
    const now = store.clock.now();
    return store.state.tickets.filter(ticket => isFollowed(ticket, now));
}

/** Those not yet seen deployed to production. */
export const awaitingProduction = (store: Store): Ticket[] => followed(store).filter(t => !t.production?.deployedAt);

/** Those whose Jira status may still need to follow: every followed ticket that has a production record. */
export function awaitingJiraStatus(store: Store): Ticket[] {
    const now = store.clock.now();
    return store.state.tickets.filter(ticket => ticket.production && withinFollowWindow(ticket, now) &&
        (!ticket.production.doneAt || pendingProductionMoves(store, ticket).length > 0));
}
