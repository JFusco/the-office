import type { OfficeSnapshot } from '../../src/shared';

/**
 * No open pull request and no unfinished job: the GitHub refresh timer's idle rule (server/office/service-ticks.ts)
 * and the first condition of the assignment poll's (./assignment-poll-interval.ts).
 */
export function nothingInFlight(state: Pick<OfficeSnapshot, 'github' | 'coordination'>): boolean {
    return !state.github?.prs.some(pr => pr.state === 'open') &&
        !state.coordination?.jobs?.some(job => !['completed', 'cancelled'].includes(job.status));
}
