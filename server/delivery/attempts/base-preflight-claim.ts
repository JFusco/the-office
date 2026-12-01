import { isDeepStrictEqual } from 'node:util';
import type { DeliveryRetryBinding, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { activeRetry } from './retry-binding';

/** Only the scheduler's persisted, running delivery assignment can enter this retry. */
export function liveBasePreflightClaim(store: Store, job: TicketJob) {
    const assignment = currentAssignment(), claim = assignment?.claim;
    if (!claim || assignment.lane !== 'delivery' || claim.status !== 'running' || claim.lane !== 'delivery'
        || claim.stage !== 'update-base' || job.stage !== claim.stage || claim.work.kind !== 'delivery'
        || claim.work.projectId !== store.project.id || claim.work.id !== job.id) return;
    return store.activeClaims().some(saved => isDeepStrictEqual(saved, claim)) ? claim : undefined;
}

/** Capture the claim at entry to the read or stage. Each retains its own stop (startWorking clears it). */
export function basePreflightClaim(store: Store, job: TicketJob, binding: DeliveryRetryBinding) {
    const expected = structuredClone(binding), stop = structuredClone(job.stop);
    const claim = structuredClone(currentAssignment()?.claim);
    return () => !!claim && claim.id === expected.claim && job.status === 'working'
        && store.state.coordination?.jobs?.find(j => j.id === job.id) === job
        && activeRetry(job) === binding && isDeepStrictEqual(binding, expected) && isDeepStrictEqual(job.stop, stop)
        && isDeepStrictEqual(liveBasePreflightClaim(store, job), claim);
}
