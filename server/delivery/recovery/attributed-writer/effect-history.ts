import { workKey, type TicketJob, type EffectIntent } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { subjectEffects } from '../dashboard/subject-effects';
import { original } from './original';

function effectIdentity(e: EffectIntent) {
    return [e.id,e.operation,e.target,e.payload,e.status,e.receipt,e.work,e.attemptId,e.dispatchedAt];
}

export function historicalEffects(store: Store, job: TicketJob, subsequent: ReadonlySet<string> = new Set()) {
    const requests = store.state.coordination?.requests?.filter(r => r.key === job.key) || [];
    const workers = store.state.workLog?.filter(w => w.requestId === job.id) || [];
    const aliases = [job.prUrl,original.oldHead,original.head,store.project.repository + ':' + job.branch,
        ...requests.map(r => r.id),...workers.flatMap(w => [w.id,...(w.claimId ? [w.claimId] : [])])];
    const scoped = subjectEffects(store,job,aliases).filter(effect =>
        !(effect.work.kind === 'delivery' && effect.work.id === job.id && subsequent.has(effect.id)));
    if (scoped.some(e => e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt))) throw new Error('A related Effect needs its original read-back');
    const foreign = scoped.filter(e => e.work.kind !== 'delivery' || e.work.id !== job.id);
    for (const effect of foreign) {
        const row = store.db.prepare('SELECT work_key,status FROM effects WHERE id=?').get(effect.id) as {work_key:string;status:string} | undefined;
        if (!row || row.work_key !== workKey(effect.work) || row.status !== effect.status) throw new Error('Related Effect storage identity changed');
    }
    if (digest(foreign.map(effectIdentity)) !== original.relatedEffects) throw new Error('A related operation changed the sealed subject history');
    const rows = store.db.prepare('SELECT id,body,status FROM effects WHERE work_key=? ORDER BY id')
        .all(workKey({projectId:store.project.id,kind:'delivery',id:job.id})) as {id:string;body:string;status:string}[];
    const facts = rows.filter(row => !subsequent.has(row.id)).map(row => {
        const e = JSON.parse(row.body) as EffectIntent;
        if (row.status !== 'verified' || e.status !== row.status || e.work.id !== job.id || e.work.kind !== 'delivery' ||
            e.work.projectId !== store.project.id || e.attemptId !== job.id || !e.dispatchedAt || !e.receipt)
            throw new Error('Original provider dispatch has no verified terminal receipt');
        return effectIdentity(e);
    });
    // Includes the original verified push, create, ready, board moves and stop; rejects a later push.
    if (digest(facts) !== original.effects) throw new Error('Original publication or board Effects changed');
}
