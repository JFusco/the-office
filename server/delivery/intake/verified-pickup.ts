import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import type { AssignedIssue } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { IntakeContext } from './admission';
import { admitReadyCards } from './admission';
import { automaticLane } from './automatic-lane';
import { pickupBlocker, pickupOwners } from './pickup-owners';

/** Each candidate settles independently so one unverified assignment cannot starve the remaining inventory. */
export async function admitVerifiedCards(context: IntakeContext, delivery: GitHubDelivery, issues: AssignedIssue[], now: Date, linked: Set<string>) {
    const ordered = issues.filter(i => automaticLane(context, i) && !linked.has(i.key))
        .sort((a,b) => Number(a.pickupStatus !== 'Ready') - Number(b.pickupStatus !== 'Ready') || Number(a.key.slice(3)) - Number(b.key.slice(3)));
    for (const issue of ordered) {
        if (!context.pickup.enabled || !context.state.enabled || context.store.state.paused || context.store.state.draining) return;
        if (pickupBlocker(context, issue)) continue;
        try {
            const verified = await pickupOwners(context, delivery, issue);
            if (!verified?.owners.length) continue;
            context.store.transaction(() => {
                if (pickupBlocker(context, issue) || pendingIssueAssignment(context.store, Number(issue.key.slice(3)))) return;
                issue.assignees = verified.owners;
                issue.assignee = verified.owners[0];
                admitReadyCards(context, delivery, [issue], now);
            });
        } catch (error) {
            const detail = `${issue.key} pickup waits for verified assignment: ${String(error)}`;
            if (!context.store.state.events.some(event => event.kind === 'pickup-assignment-held' && event.message === detail))
                context.store.emit('pickup-assignment-held', detail, 'pm', issue.key);
        }
    }
}
