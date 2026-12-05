import { observeAssessmentAssignments } from '../features/handoff/observe-assignments';
import type { AssignedIssue } from '../../src/shared';
import { hasTriagePromotion } from '../delivery/intake/backlog-promotion-ledger';
import { admitVerifiedCards } from '../delivery/intake/verified-pickup';
import { closingCandidates, closingIssues } from '../delivery/intake/closing-issues';
import type { PullInventory } from '../delivery/intake/shared-pr-inventory';
import type { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import type { Coordinator } from '../scheduling/coordination';

/** Resolve all links before choosing a handoff, so inventory order cannot decide which PR wins. */
export async function triageGitHub(coordinator: Coordinator, delivery: GitHubDelivery, issues: AssignedIssue[], inventory: PullInventory, now: Date) {
    const { store, state } = coordinator;
    const settings = state.triage;
    if (!settings?.enabled || store.state.paused || store.state.draining) return;
    const ready = issues.filter(issue => hasTriagePromotion(store, issue) &&
        !state.jobs?.some(job => job.key === issue.key && job.status !== 'cancelled'));
    observeAssessmentAssignments(store, issues, coordinator.pickup, now);
    const before = new Set(state.jobs?.map(job => job.id));
    const withheld = new Set<string>();
    let wait = 0;
    if (ready.length) {
        const pulls = await inventory.read().catch(() => undefined);
        if (!pulls) {
            for (const issue of ready) withheld.add(issue.key);
            wait += ready.length;
        } else {
            const links = await Promise.allSettled(pulls.map(pull => closingIssues(store, delivery.execute, pull.number)));
            if (links.some(result => result.status === 'rejected')) {
                for (const issue of ready) withheld.add(issue.key);
                wait += ready.length;
            } else {
                const nativeLinks = links.map(result => result.status === 'fulfilled' ? result.value : new Set<string>());
                const matched = new Map(ready.map(issue => [issue.key, closingCandidates(pulls, nativeLinks, issue)]));
                for (const issue of ready) {
                    const choices = matched.get(issue.key)!;
                    if (choices.length) withheld.add(issue.key);
                    if (choices.length > 1 || choices[0] && !choices[0].native) wait++;
                }
                const { linkedPickup } = await import('../delivery/intake/linked-pickup');
                const authorize = linkedPickup(coordinator, delivery, issues, withheld);
                await delivery.discover(ready, inventory, async (key, pr, native, observed) => {
                    if (state.triage !== settings || !native || matched.get(key)?.length !== 1 || matched.get(key)?.[0]?.number !== pr) return false;
                    return authorize(key, pr, native, observed);
                }, nativeLinks);
            }
        }
    }
    if (state.triage !== settings) return;
    await admitVerifiedCards(coordinator, delivery, issues, now, withheld);
    const queued = state.jobs?.filter(job => !before.has(job.id)).length ?? 0;
    if (queued || wait) store.emit('triage-batch', `${ready.length} Ready candidates · ${queued} queued · ${wait} awaiting PR confirmation`, 'pm');
}
