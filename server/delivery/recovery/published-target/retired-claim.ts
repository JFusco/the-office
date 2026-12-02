import { workKey, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';

export function retiredStageClaim(store: Pick<Store, 'db' | 'project'>, job: TicketJob, stage: string, id?: string) {
    const row = id && store.db.prepare('SELECT status,body,work_key FROM work_claims WHERE id=?').get(id) as
        { status: string; body: string; work_key: string } | undefined;
    const claim: WorkClaim | undefined = row ? JSON.parse(row.body) : undefined;
    if (!row || !claim || claim.id !== id || claim.status !== row.status || !['completed','interrupted'].includes(row.status) ||
        !claim.endedAt || claim.stage !== stage || claim.lane !== 'delivery' || claim.work.kind !== 'delivery' ||
        claim.work.projectId !== store.project.id || claim.work.id !== job.id || workKey(claim.work) !== row.work_key) {
        throw new Error('A retired original delivery claim is required for ' + stage);
    }
    return claim;
}
