import { activeEffectId } from '../../harness/effect';
import { laneEffectKey } from '../../board/lane-effect';
import { verifiedDraftPush } from './published-refs';
import type { Execute } from '../../board/project-graphql';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

import { readStatusEffect as readFinalMove } from '../../board/read-status-effect';
import type { StatusTarget } from '../../board/status-write-receipt';
export { readFinalMove };

/** An interrupted process may have saved the mutation reply but no failure marker. Settle only the original Effect. */
export async function settleAttemptedReviewMove(store: Store, job: TicketJob, execute: Execute) {
    const saved = job.unsentDraftRecovery, route = saved?.card.route;
    if (!saved?.push || !route || saved.completedAt || !['blocked', 'interrupted'].includes(job.status)) return false;
    const operation = `draft:${saved.input.head}:in-review`;
    const key = laneEffectKey({ id: operation }, route.item);
    const effect = store.getEffect(activeEffectId(store, `harness:${job.id}:${key}`));
    if (!effect?.dispatchedAt) return false;
    const option = (effect.payload as Partial<StatusTarget>)?.option;
    if (saved.input.job !== job.id || saved.input.head !== job.head || saved.input.pr !== job.pr ||
        saved.project !== store.project.id || saved.repository !== store.project.repository || saved.branch !== job.branch ||
        !option || typeof option !== 'string') throw new Error('The registered review move changed identity');
    verifiedDraftPush(store, job);
    await readFinalMove(store, job, operation, { project: route.project, item: route.item, field: route.field, option }, execute);
    return true;
}
