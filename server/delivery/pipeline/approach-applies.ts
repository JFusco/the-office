import type { StageResult, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { handsOff } from '../harness/scope';
import { keepsOwnContract } from './blocked-implement-refusal';

/**
 * Whether acceptance records the approach a result proposes and runs the approach guard on it. A blocked
 * implement does not: the developer delivered no candidate to review, and the guard would count that same
 * blocked run as failed work and replace the developer's reason with its own rejection. Every other stage
 * keeps the guard on a blocked result; a blocked repair diagnosis at review revises the approach on purpose.
 * One blocked implement keeps the guard too: one that names structured prerequisites, on a hands-off project,
 * for a job the refusal park takes. That park (`blocked-implement-refusal.ts`) starts from the guard's
 * rejection and is the only route that saves a blocked developer's prerequisites on the job.
 */
export function approachApplies(store: Pick<Store, 'project'>, job: TicketJob, result: Pick<StageResult, 'outcome' | 'prerequisites'>): boolean {
    if (result.outcome !== 'blocked' || job.stage !== 'implement') return true;
    return handsOff(store) && !keepsOwnContract(job) && !!result.prerequisites?.length;
}
