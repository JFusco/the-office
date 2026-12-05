import { isDeepStrictEqual } from 'node:util';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';
import type { Store } from '../../store/store';
import type { StageResult, TicketJob, WorkClaim } from '../../../src/shared';

/** The PM decision must belong to the worker and completed claim that produced the accepted update. */
export function acceptedConflictUpdate(store: Store, job: TicketJob, index: number, decisionAt: string): boolean {
    const { result, workerId } = job.steps[index], at = Date.parse(decisionAt);
    const workers = (store.state.workLog ?? []).filter(worker => worker.requestId === job.id && worker.ticket === job.key &&
        worker.role === 'developer' && worker.stage === 'github-update-base' && worker.status === 'completed' &&
        (!workerId || worker.id === workerId) && !!worker.endedAt && Date.parse(worker.endedAt) <= at);
    return workers.filter(worker => {
        try {
            const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(worker.claimId!) as { body: string } | undefined;
            const claim = row && JSON.parse(row.body) as WorkClaim;
            if (!claim || claim.work.projectId !== store.project.id || claim.work.kind !== 'delivery' || claim.work.id !== job.id ||
                claim.stage !== 'update-base' || claim.lane !== 'delivery' || claim.status !== 'completed' ||
                Date.parse(claim.claimedAt) > Date.parse(worker.startedAt) || !(at <= Date.parse(claim.endedAt ?? ''))) return false;
            const native = continuationWorkerProof(store, job, worker, false, job.worktree).result as StageResult;
            return (['outcome', 'commit', 'worktree', 'branch', 'prId', 'findings', 'evidence', 'receipts'] as const)
                .every(key => isDeepStrictEqual(native[key], result[key]));
        } catch { return false; }
    }).length === 1;
}
