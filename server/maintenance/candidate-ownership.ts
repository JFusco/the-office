import type { OfficeSnapshot } from '../../src/shared';

const SETTLED = ['cancelled', 'completed'];

/** Why delivery, not maintenance, owns this issue: a configured hold or an unsettled delivery job. Empty when maintenance may proceed. */
export function candidateOwner(state: Pick<OfficeSnapshot, 'coordination'>, holds: Record<string, string>, issue: number): string {
    if (!issue) return '';
    const key = `GH-${issue}`;
    if (holds[key]) return `${key} is held: ${holds[key]}`;
    const job = state.coordination?.jobs?.find(j => j.key === key && !SETTLED.includes(j.status));
    return job ? `${key} is owned by delivery job ${job.id} (${job.status} at ${job.stage})` : '';
}
