import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../store/store';
import type { BoardUpdate, TicketJob } from '../../src/shared';
import { activeEffectId } from '../delivery/harness/active-effect-id';
import { laneEffectKey } from '../delivery/board/lane-operation';
import { queuedRetry, bindingChanged } from '../delivery/attempts/retry-binding';
import { unsettledEffects } from '../operations/unsettled-effects';
import { touchesUnsettled } from '../operations/stale-records';

/** The original draft move is the only write this recovery may inspect, including after a grant ends. */
export function draftCardIntent(store:Store,job:TicketJob,update:BoardUpdate) {
    if (!job.improvementId?.startsWith('employee-') || job.stage!=='draft' || update.stage!=='draft' ||
        update.status!=='uncertain' || job.head!==update.head || update.readBack ||
        !store.state.knowledge?.improvements?.some(i=>i.id===job.improvementId && i.origin==='initiative' &&
            i.providerId===job.key && i.repository===store.project.repository && i.destination===store.project.id)) return;
    const {project,item,field,option,head}=update;
    const key=laneEffectKey({id:'draft:'+head+':in-review'},item);
    const intent=store.getEffect(activeEffectId(store,'harness:'+job.id+':'+key));
    if (intent?.dispatchedAt && intent.operation==='github-project-status' && intent.target===project+':'+item &&
        intent.authorization==='office-harness' && intent.attemptId===job.id && intent.work.id===job.id &&
        intent.work.kind==='delivery' && intent.work.projectId===store.project.id &&
        isDeepStrictEqual(intent.expectedState,{key}) && isDeepStrictEqual(intent.payload,{project,item,field,option,head}) &&
        ['uncertain','dispatching','verified'].includes(intent.status)) return intent;
}

export function onlyDraftCards(store:Store,job:TicketJob) {
    const open=job.boardUpdates?.filter(u=>u.status!=='verified') ?? [];
    if (!open.length || !job.improvementId?.startsWith('employee-')) return false;
    const ids=new Set<string>();
    for (const card of open) {
        const intent=draftCardIntent(store,job,card);
        if (!intent || ids.has(intent.id)) return false;
        ids.add(intent.id);
    }
    const projectId=store.project.id;
    return !touchesUnsettled(unsettledEffects(store,ids),[
        {projectId,kind:'delivery',id:job.id}, {projectId,kind:'issue',id:job.key.slice(3)},
    ]);
}

/** Scheduler-only exception. Ordinary ticket intake and every mutation still require full authority. */
export function queuedCardRead(store:Store,job:TicketJob) {
    const binding=queuedRetry(job);
    return binding?.mode==='board' && !bindingChanged(job,binding) && onlyDraftCards(store,job) &&
        job.boardUpdates!.every(u=>u.status==='verified' || binding.updates?.some(s=>
            s.item===u.item && s.field===u.field && s.option===u.option && s.at===u.at));
}
