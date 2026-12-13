import type { TicketJob } from '../../src/shared';
import { queuedCardRead } from '../initiative/draft-card';
import { deliveryBlock, mergedCloseout } from '../initiative/candidate';
import { permitted } from '../initiative/authorization';
import type { Store } from '../store/store';
import { learningDigest } from './learning-events';
/** Unknown create identity fences new intake, never existing owned delivery. */
export function improvementIntakeGate(store: Store, key: string, scheduledDraft?:TicketJob) {
    const items = store.state.knowledge?.improvements || [];
    const version = learningDigest(items.map(item => [item.id, item.status, item.providerId, item.digest]));
    const employee = items.find(i => i.providerId === key && i.id.startsWith('employee-'));
    const closing = employee && store.state.coordination?.jobs?.find(job=>job.key===key &&
        job.improvementId===employee.id && ['queued','working'].includes(job.status) && mergedCloseout(job));
    if (closing && !deliveryBlock(store,closing)) return {allowed:true,reason:'',version};
    if (employee && scheduledDraft?.key===key && scheduledDraft.improvementId===employee.id &&
        store.state.coordination?.jobs?.includes(scheduledDraft) && queuedCardRead(store,scheduledDraft)) return {allowed:true,reason:'',version};
    if (employee && (employee.status !== 'open' || !permitted(store,employee))) return {allowed:false,reason:'Employee proposal needs current authority',version};
    const existing = store.state.coordination?.jobs?.some(job => job.key === key && job.status !== 'cancelled' && (job.steps?.length || 0) > 0) || store.state.tickets.some(ticket => ticket.key === key && ticket.pilot);
    if (existing) return { allowed: true, reason: '', version };
    const pending = items.find(item => ['reserved', 'publishing', 'uncertain'].includes(item.status) && (!item.providerId || item.providerId === key));
    return { allowed: !pending, reason: pending ? 'Morgan is reconciling Harper improvement publication before new admission' : '', version };
}
