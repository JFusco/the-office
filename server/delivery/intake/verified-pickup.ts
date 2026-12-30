import { assertCheckoutOwner, CheckoutHold, currentCheckoutOwner, recordCheckoutHold } from '../candidate/checkout-ownership';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import type { AssignedIssue } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { IntakeContext } from './admission';
import { admitReadyCards } from './admission';
import { automaticLane, firstBacklog } from './automatic-lane';
import { pickupBlocker, pickupOwners } from './pickup-owners';
import { promoteBacklog } from './backlog-promotion';
import { promotionIntent } from './backlog-promotion-ledger';

/** Each candidate settles independently so one unverified assignment cannot starve the remaining inventory. */
export async function admitVerifiedCards(context: IntakeContext, delivery: GitHubDelivery, issues: AssignedIssue[], now: Date, linked: Set<string>) {
    const ordered = issues.filter(i => (automaticLane(context, i) || firstBacklog(context, i)) && !linked.has(i.key))
        .sort((a,b) => Number(a.pickupStatus !== 'Ready') - Number(b.pickupStatus !== 'Ready') || Number(a.key.slice(3)) - Number(b.key.slice(3)));
    for (const issue of ordered) {
        if (!(context.state.triage?.enabled ?? context.pickup.enabled) || !context.state.enabled || context.store.state.paused || context.store.state.draining) return;
        const backlog = firstBacklog(context, issue);
        if (pickupBlocker(context, issue, 0, false, backlog)) continue;
        try {
            const current = currentCheckoutOwner(delivery, issue.key);
            if (!pendingIssueAssignment(context.store, Number(issue.key.slice(3))))
                await assertCheckoutOwner(context.store, delivery.execute, issue, current);
            if (backlog) {
                await promoteBacklog(context, delivery, issue);
                continue;
            }
            const verified = await pickupOwners(context, delivery, issue);
            if (!verified?.owners.length) continue;
            await assertCheckoutOwner(context.store, delivery.execute, issue, current);
            context.store.transaction(() => {
                if (pickupBlocker(context, issue) || pendingIssueAssignment(context.store, Number(issue.key.slice(3)))) return;
                issue.assignees = verified.owners;
                issue.assignee = verified.owners[0];
                admitReadyCards(context, delivery, [issue], now);
            });
        } catch (error) {
            if (error instanceof CheckoutHold) { recordCheckoutHold(context.store, issue.key, error); continue; }
            if (backlog && promotionIntent(context.store, issue.key).saved?.dispatchedAt) continue;
            const kind = backlog ? 'pickup-promotion-held' : 'pickup-assignment-held';
            const detail = `${issue.key} ${backlog ? 'Backlog-to-Ready promotion' : 'pickup assignment'} waits: ${String(error)}`;
            if (!context.store.state.events.some(event => event.kind === kind && event.message === detail))
                context.store.emit(kind, detail, 'pm', issue.key);
        }
    }
}
