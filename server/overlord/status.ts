import type { Checkpoint } from './read-checkpoint';

/** Summarize a saved decision only. A clock tick, status request or unchanged wake cannot refresh its time. */
export function savedDecision(last: Checkpoint | null) {
    if (last?.observation.reason !== 'observed') return null;
    const { rows } = last.observation;
    let subjects = 0, withoutActions = 0, harper = 0;
    for (const row of rows) {
        subjects += row.digests.length;
        // Older checkpoints preserve the incident but do not say what to do for each subject.
        const actions = new Map((row.actions ?? []).map(item => [item.digest, item]));
        for (const digest of row.digests) {
            const item = actions.get(digest);
            if (!item) withoutActions++;
            else if (item.harper) harper++;
        }
    }
    return { recordedAt: last.observedAt, incidents: rows.length, subjects, withoutActions, harper };
}
