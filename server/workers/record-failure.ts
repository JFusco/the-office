import { CommandFailure } from './process';
import { sanitize } from '../office/security';
import type { Store } from '../store/store';
import type { WorkTime } from '../../src/shared';

/** Only the local contract gate can account for a failed worker with no process identity. */
export function stoppedAtContractGate(work: Pick<WorkTime, 'status' | 'processId' | 'failure'>): boolean {
    return work.status === 'failed' && work.processId === undefined &&
        work.failure?.dispatched === false && !!work.failure.contractId;
}

/** Retain a typed process failure for deterministic IT admission, not model-written outcomes. */
export function recordWorkerFailure(store: Store, id: string, error: unknown): void {
    const work = store.state.workLog?.find(work => work.id === id);
    if (work && error instanceof CommandFailure)
        work.failure = { ...(error.contractId ? { contractId: error.contractId } : {}), category: error.category, dispatched: error.dispatched, detail: sanitize(error.message).slice(0, 1000), ...(error.code ? { code: error.code } : {}), ...(error.retryAt ? { retryAt: error.retryAt } : {}) };
}
