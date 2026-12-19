import { isDeepStrictEqual } from 'node:util';
import { workKey, type DailyCheckpoint, type MaintenanceRun, type WorkTime } from '../../src/shared';
import { unsettledEffects } from '../operations/unsettled-effects';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';

/** Verify the original worker and claim before reconciling an archived native run. */
export function nativeRecoveryAuthority(store: Store, run: MaintenanceRun, point: DailyCheckpoint, worker: WorkTime) {
    const { state, project } = store, c = state.coordination;
    if (!c?.enabled || state.paused || state.draining || !worker.claimId || worker.lane !== 'delivery' || worker.role !== 'pm' ||
        state.maintenance?.runs.filter(r => r.id === run.id || r.checkpointId === point.id).length !== 1 ||
        c.checkpoints.filter(p => p.id === point.id || p.runId === run.id).length !== 1 ||
        !state.maintenance.runs.includes(run) || !c.checkpoints.includes(point) ||
        run.retirement || run.blockerFollowup || point.continuationId || point.repairResume ||
        c.continuations?.some(row => row.checkpointId === point.id && row.status !== 'completed')) return;
    const ref = { projectId: project.id, kind: 'maintenance' as const, id: run.id };
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND work_key=? AND status='completed'")
        .get(worker.claimId, workKey(ref)) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (claim?.id !== worker.claimId || !isDeepStrictEqual(claim.work, ref) || claim.status !== 'completed' ||
        !claim.endedAt || claim.lane !== worker.lane || claim.stage !== worker.stage) return;
    const requests = c.requests?.filter(r => [run.id, point.id].includes(r.key)) ?? [];
    const ids = new Set([run.id, point.id, 'recovery:' + run.id, ...requests.map(r => r.id)]);
    const works = state.workLog?.filter(w => ids.has(w.requestId)) ?? [];
    if (requests.some(r => ['queued', 'working'].includes(r.status)) || !works.includes(worker) ||
        works.some(w => ['running', 'stopping'].includes(w.status)) || store.activeClaims().some(a => ids.has(a.work.id))) return;
    const effects = unsettledEffects(store);
    if (effects.workKeys.has(workKey(ref)) || effects.workKeys.has(workKey({ ...ref, kind: 'checkpoint', id: point.id })) ||
        [...ids].some(id => effects.attempts.has(id) || effects.workKeys.has(workKey({ ...ref, kind: 'reconciliation', id }))) ||
        works.some(w => effects.attempts.has(w.id))) return;
    return digest({ project: [project.id, project.repo, project.repository, project.target], run, point, claim, requests, works });
}
