import { queueReassessment } from './reassessment';
import type { Decision } from './contract';
import { enqueueRequest } from '../../scheduling/requests';
import type { Entry } from '../investigation/journal';
import { sourceFacts } from '../investigation/sources';
import type { Choice } from './inbox';
import type { descriptionSuggestion } from './description';
import type { z } from 'zod';

/** Shared by the short supervisor and the full investigation, inside their
 * claim transaction. All selectors come from a new Office observation. */
export function admit(current: Choice, entry: Entry, action: Decision['action'], description?: z.infer<typeof descriptionSuggestion> | null) {
    const { store, lead } = current;
    if (current.action !== action || entry.id !== lead.id || entry.evidence !== lead.evidence ||
        description && action !== 'reassess') throw Error('Case operation changed');
    const { job } = sourceFacts(store, lead.work, lead);
    if (action === 'reassess' && job && current.assessment)
        return queueReassessment(store, job, current.assessment, description ?? undefined);
    if (action === 'reconcile' && job && current.worker) {
        const name = job.stage === 'implement' ? 'reconcile-implementation' : 'reconcile-base-update';
        const request = enqueueRequest(store, name, job.key, current.worker.worker);
        request.supervisedWriter = current.worker;
        store.save();
        return request.id;
    }
    if (action === 'refresh') return enqueueRequest(store, 'refresh').id;
    throw Error('Case operation is unavailable');
}
