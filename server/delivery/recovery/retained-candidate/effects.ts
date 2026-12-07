import { subjectEffects } from '../../harness/subject-effects';
import { routeOf } from '../../../github/identity/write-inventory';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

export function retainedEffects(store: Store, job: TicketJob, head: string) {
    const workers = store.state.workLog?.filter(w => w.requestId === job.id) || [];
    const requests = store.state.coordination?.requests?.filter(r => r.key === job.key) || [];
    const route = job.stoppedCard?.route;
    return subjectEffects(store, job, [store.project.repository + ':' + job.branch, job.prUrl, head,
        route?.item, route && route.project + ':' + route.item, ...workers.flatMap(w => [w.id, w.claimId, w.sessionId]),
        ...requests.map(r => r.id)].filter((v): v is string => !!v));
}

/** Admit no later publication or field write except the reviewed head's named push and final board receipt. */
export function inspectRetainedEffects(store: Store, job: TicketJob, head: string, final?: { push: string; board: string }) {
    const admitted = Date.parse(job.staleDraftRefresh!.admittedAt);
    if (!Number.isFinite(admitted)) throw new Error('The recovery admission time is missing.');
    const effects = retainedEffects(store, job, head);
    for (const effect of effects) {
        if (effect.id === final?.board || effect.id === final?.push) continue;
        if (['prepared', 'uncertain', 'dispatching'].includes(effect.status))
            throw new Error('A related Effect requires its originating read-back: ' + effect.id);
        const route = routeOf(store.project, effect.operation, effect.payload);
        if (route && !['comment', 'workflow-dispatch', 'workflow-rerun'].includes(route.operation) &&
            (!Number.isFinite(Date.parse(effect.createdAt)) || effect.dispatchedAt && !Number.isFinite(Date.parse(effect.dispatchedAt)) ||
                effect.status === 'verified' && !effect.dispatchedAt || Date.parse(effect.createdAt) >= admitted ||
                Date.parse(effect.dispatchedAt) >= admitted || route.operation === 'push' && (effect.payload as { head?: string })?.head === head))
            throw new Error('A later publication or board Effect needs its original owner: ' + effect.id);
    }
    return effects;
}
