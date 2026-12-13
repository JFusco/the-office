import { assertMayMutate } from '../harness/guards';
import { removeCandidate } from './remove-candidate';
import { maintenanceCandidate } from './maintenance-candidate';
import { recordCandidateCleanup } from './cleanup-status';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

/** A delivered job whose candidate removal the poll retries. */
export function cleanupDue(store: Pick<Store, 'project' | 'state'>, job: TicketJob): boolean {
    // A cleanup recorded before a maintenance run's candidate counted as the Office's own left that candidate behind: it is tried once more.
    const leftBehind = !!job.candidateCleanup && job.candidateCleanup.status !== 'pending' && !job.candidateCleanup.created && !!maintenanceCandidate(store, job);
    return job.status === 'completed' && (job.candidateCleanup?.status === 'pending' || leftBehind);
}

/** Retries a delivered job's pending candidate removal; closeout already finished and is never rerun. */
export async function retryCandidateCleanup(store: Store, execute: typeof command, jobs: TicketJob[]): Promise<void> {
    for (const job of jobs.filter(job => cleanupDue(store, job))) {
        const head = job.head;
        recordCandidateCleanup(store, job, await removeCandidate(store, execute, job, () => assertMayMutate(store, jobs, job, head), head).catch(error => error instanceof Error ? error : new Error(String(error))));
    }
}
