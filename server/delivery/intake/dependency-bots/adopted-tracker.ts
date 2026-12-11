import type { AssignedIssue, DependabotAdoption } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { promotionEffects } from '../backlog-promotion-ledger';

type TrackerStore = Pick<Store, 'db' | 'project' | 'state'>;
const BOTS: readonly string[] = ['dependabot', 'pin-courier'];

function trackerAdoption(store: TrackerStore, issue: AssignedIssue, pr: number): DependabotAdoption | undefined {
    const state = store.state.coordination;
    if (!state?.triage?.enabled || !(pr > 0)) return;
    if (issue.pickupStatus !== 'In progress' || !issue.pickupBoard || !issue.assignees?.some(Boolean)) return;
    const records = state.adoptions?.filter(record => record.pr === pr || `GH-${record.issue}` === issue.key) ?? [];
    const [record] = records;
    if (records.length !== 1 || record.status !== 'adopted' || record.pr !== pr || !(record.issue > 0) ||
        `GH-${record.issue}` !== issue.key || !BOTS.includes(record.bot ?? 'dependabot')) return;
    if (state.jobs?.some(job => job.key === issue.key || job.pr === pr)) return;
    if (promotionEffects(store, 'attempted').some(effect => `GH-${effect.work.id}` === issue.key)) return;
    return record;
}

/**
 * Under triage, GitHub's "Pull request linked to issue" workflow moves an Office tracker from its Backlog placement to
 * In progress when the Office links the bot PR, so triage never sees it arrive. The Office's own adoption of that
 * Dependabot or pin-courier PR is then the tracker's handoff: the one adopted record for this exact issue and PR, a
 * current human owner on the configured board's In progress card, no earlier delivery of either, and no triage
 * promotion of the issue still being written or unconfirmed.
 */
export function adoptedTrackerHandoff(store: TrackerStore, issue: AssignedIssue, pr: number): boolean {
    return !!trackerAdoption(store, issue, pr);
}

/** Admission on that handoff also needs the PR's sole native closing issue to be the tracker, and no adoption write still unconfirmed. */
export function settledTrackerLink(store: TrackerStore, issue: AssignedIssue, pr: number, nativeLinks: ReadonlySet<string> | undefined): boolean {
    const record = trackerAdoption(store, issue, pr);
    return !!record && nativeLinks?.size === 1 && nativeLinks.has(issue.url) && !unsettledEffects(store).attempts.has(record.id);
}
