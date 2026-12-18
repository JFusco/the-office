import { queueReassessment } from './reassessment';
import type { Decision } from './contract';
import { referInvestigation } from '../../knowledge/blocker-followups';
import { enqueueRequest } from '../../scheduling/requests';
import { latest, record } from '../investigation/journal';
import { sourceFacts } from '../investigation/sources';
import { adviceDigest, reserve } from '../investigation/wake';
import { available, short, type Choice } from './inbox';

/** Apply one freshly observed option. The caller cannot provide a ticket, worker, provider operation or approval. */
export function intervene(choices: Choice[], value: Decision, release: string) {
    const matches = choices.filter(c => c.revision === value.revision);
    if (matches.length !== 1) throw Error('Supervision selection changed');
    const { store, lead } = matches[0];
    return store.transaction(() => {
        const last = latest(store).find(e => e.id === lead.id);
        const current = available(store, lead, last);
        if (!current || current.revision !== value.revision || value.action !== 'wait' && current.action !== value.action)
            throw Error('Supervision evidence changed');
        const entry = reserve({ store, lead, last, read: () => [lead] }, release);
        if (!entry) throw Error('The investigation already has an owner');
        const { follow, job } = sourceFacts(store, lead.work, lead);
        entry.finding = short(value.finding);
        entry.next = short(value.next);
        let receipt: string | undefined;
        if (value.action === 'reassess' && job && current.assessment) {
            receipt = queueReassessment(store, job, current.assessment);
        } else if (value.action === 'reconcile' && job && current.worker) {
            const action = job.stage === 'implement' ? 'reconcile-implementation' : 'reconcile-base-update';
            const request = enqueueRequest(store, action, job.key, current.worker.worker);
            request.supervisedWriter = current.worker;
            store.save();
            receipt = request.id;
        } else if (value.action === 'brief' && follow) {
            const advice = entry.finding + '\n' + entry.next;
            const material = adviceDigest(advice);
            if (entry.referredAdvice?.includes(material)) throw Error('This advice already has a receipt');
            receipt = referInvestigation(store, follow, advice);
            entry.referredAdvice = [...(entry.referredAdvice ?? []), material];
            entry.handoffId = receipt;
        } else if (value.action === 'wait') receipt = entry.claim;
        if (!receipt) throw Error('No intervention was admitted');
        entry.intervention = { episode: lead.episode, evidence: lead.evidence, action: value.action, receipt, revision: value.revision };
        entry.state = 'waiting';
        entry.nextAt = new Date(store.clock.now().getTime() + 30 * 60000).toISOString();
        record(store, entry);
        store.finishClaim(entry.claim, 'completed');
        return { action: value.action, receipt };
    });
}
