import type { AssignedIssue } from '../../../src/shared';
import type { IntakeContext } from './admission';
import { handsOff } from '../harness/scope';

/** Backlog is a starting lane only for an issue the Office has never taken on. */
export function automaticLane({ store, state, pickup }: IntakeContext, issue: AssignedIssue): boolean {
    const lane = issue.pickupStatus ?? issue.status;
    if (!pickup.enabled) return false;
    if (!handsOff(store)) return lane === pickup.status;
    const history = state.jobs?.filter(job => job.key === issue.key) ?? [];
    if (lane === 'Backlog') return !history.length;
    if (lane !== 'Ready') return false;
    const prior = history.at(-1);
    if (!prior || prior.status !== 'cancelled' || prior.backlogRetired === true) return true;
    const cleanup = prior.candidateCleanup;
    if (!cleanup || !prior.detail.startsWith(`Card moved to Backlog; retired at ${prior.stage} with no PR. ${cleanup.detail} Moving it to the pickup lane starts fresh. Earlier: `)) return false;
    const message = `${issue.key}: ${prior.detail}`.slice(0, 1500);
    return !!store.db.prepare(`SELECT 1 FROM events WHERE json_extract(body,'$.kind') = 'delivery-retired'
        AND json_extract(body,'$.ticket') = ? AND json_extract(body,'$.at') >= ? AND json_extract(body,'$.message') = ?
        GROUP BY json_extract(body,'$.message') HAVING count(*) = 1`).get(issue.key, prior.requestedAt, message);
}
