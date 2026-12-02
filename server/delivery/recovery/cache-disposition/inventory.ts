import { canonicalDigest } from '../../../github/identity/route-entry';
import { workKey, type TicketJob } from '../../../../src/shared';
import type { WorkflowCacheDisposition } from '../../../../src/contracts/workflow-cache-disposition';
import type { Store } from '../../../store/store';
import { subjectEffects } from '../dashboard/subject-effects';

export type CacheStore = Pick<Store, 'project' | 'state' | 'db' | 'clock' | 'activeClaims'>;
type LedgerRow = { id: string; work_key: string; status: string; body: string };

/** Decision-time history is independent of the later request. Freeze the rows as well as the serialized evidence. */
export function historyInventory(store: CacheStore, job: TicketJob) {
    const workers = (store.state.workLog || []).filter(w => w.requestId === job.id || w.ticket === job.key).sort((a,b) => a.id.localeCompare(b.id));
    const requests = (store.state.coordination?.requests || []).filter(r => r.key === job.key);
    const aliases = [job.prUrl, job.head, store.project.repository + ':' + job.branch, ...requests.map(r => r.id),
        ...workers.flatMap(w => [w.id, w.claimId, w.sessionId, w.requestId])].filter((s): s is string => !!s);
    const related = subjectEffects(store, job, aliases, { populatedOnly: true, boardAliases: false, boardHeadAlias: false });
    const row = store.db.prepare('SELECT id,work_key,status,body FROM effects WHERE id=?');
    const effects = related.map(e => {
        const r = row.get(e.id) as LedgerRow | undefined;
        if (!r || r.status !== 'verified' || r.status !== e.status || r.work_key !== workKey(e.work))
            throw new Error('A related Effect still needs its originating read-back');
        return [r.id, r.work_key, r.status, e];
    });
    const claims = store.db.prepare('SELECT id,work_key,status,body FROM work_claims ORDER BY id').all() as LedgerRow[];
    const claimIds = new Set(workers.map(w => w.claimId)), requestIds = new Set([...aliases, job.id, job.key]);
    const boundClaims = claims.flatMap(r => {
        const body = JSON.parse(r.body);
        if (!claimIds.has(r.id) && !requestIds.has(body.work?.id) && r.work_key !== workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) return [];
        if (body.id !== r.id || body.status !== r.status || r.work_key !== workKey(body.work) || !body.endedAt)
            throw new Error('A related claim still needs its originating owner');
        return [[r.id, r.work_key, r.status, body]];
    });
    return canonicalDigest({ workers, requests, effects, claims: boundClaims });
}

/** An intent may be prepared before its writer adds a boardUpdates row. Match the durable target. */
export function hasUnsettledStatusEffect(store: CacheStore, board: WorkflowCacheDisposition['delivery']) {
    return !!store.db.prepare(`SELECT 1 FROM effects
        WHERE status IN ('prepared', 'dispatching', 'uncertain')
        AND json_extract(body, '$.work.projectId') = :projectId
        AND json_extract(body, '$.operation') = 'github-project-status'
        AND COALESCE(json_extract(body, '$.payload.project'), json_extract(body, '$.writer.binding.board'),
            CASE WHEN json_extract(body, '$.target') IN (:target, :item) THEN :board END) = :board
        AND COALESCE(json_extract(body, '$.payload.item'),
            CASE WHEN json_extract(body, '$.target') IN (:target, :item) THEN :item END) = :item
        AND COALESCE(json_extract(body, '$.payload.field'), json_extract(body, '$.writer.binding.field'),
            CASE WHEN json_extract(body, '$.target') IN (:target, :item) THEN :field END) = :field
        LIMIT 1`).get({ projectId: store.project.id, board: board.project, item: board.item, field: board.field,
        target: board.project + ':' + board.item });
}
