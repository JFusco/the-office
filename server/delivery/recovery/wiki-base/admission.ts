import { originalWikiChecks } from './checks';
import { digest } from '../../../store/readback-evidence';
import { isDeepStrictEqual } from 'node:util';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { readStaleCandidate, verifyLocalBase } from '../stale-base-update';
import { selection, wikiBinding } from './decision';
import { wikiMergeTree } from './merge';
import { verifyWikiRefs } from './verify';

/** Operator-only selection. A retry reads the same request, including any later refusal. */
export async function admitWikiBase(delivery: GitHubDelivery, key: string, raw: unknown,
    enqueue: typeof import('../../../scheduling/requests').enqueueRequest, fenced: () => boolean) {
    const {store} = delivery, selected = selection.parse(raw);
    const job = store.state.coordination?.jobs?.find(j => j.key === key && j.id === selected.job);
    if (!job || store.project.provider !== 'github' || fenced()) throw Error('An available original GitHub job is required');
    const prior = store.state.coordination?.requests?.find(r => r.wikiBase?.selection.job === job.id);
    if (prior) {
        if (prior.key !== key || !isDeepStrictEqual(prior.wikiBase?.selection,selected)) throw Error('The operator decision has already been used');
        return {id:prior.id,status:prior.status};
    }
    const {proof} = await readStaleCandidate(delivery,job,selected.worker,selected);
    const binding = wikiBinding(delivery,job,selected,proof);
    await verifyLocalBase(delivery,job,selected.local);
    const tree = await wikiMergeTree(delivery,job,selected);
    await verifyLocalBase(delivery,job,selected.local);
    await verifyWikiRefs(delivery,job,selected,'stopped');
    return store.transaction(() => {
        if (fenced() || binding !== wikiBinding(delivery,job,selected,proof)) throw Error('The original wiki update changed');
        const request = enqueue(store,'reconcile-base-update',key,selected.worker);
        const originalChecks = originalWikiChecks(store,job,selected.local);
        request.wikiBase = {selection:selected,binding:digest([binding,tree,originalChecks]),tree,originalChecks};
        store.save();
        return {id:request.id,status:request.status};
    });
}
