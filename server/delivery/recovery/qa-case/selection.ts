import { laneRefusal, retryCaseLaneReadback } from './retry-lane-readback';
import { z } from 'zod';
import { isDeepStrictEqual } from 'node:util';
import { enqueueRequest } from '../../../scheduling/requests';
import type { Store } from '../../../store/store';

const sha = z.string().regex(/^[a-f0-9]{64}$/);
const commit = z.string().regex(/^[a-f0-9]{40}$/);
const evidence = z.object({ id: z.string().min(1).max(3000), sha256: sha }).strict();
const selection = z.object({ head: commit, caseId: z.string().min(1).max(3000), parent: commit,
    resultSha256: sha, reportSha256: sha, control: evidence, checks: z.array(evidence).length(2) }).strict();

/** Only the operator packet opts an original completed worker into the attestation. A plain request keeps its existing route. */
export function enqueueCaseReadback(store: Store, key: string, original: string, input: unknown) {
    const selected = selection.parse(input);
    if (!original || selected.head === selected.parent ||
        new Set([selected.control, ...selected.checks].map(e => e.id)).size !== 3 ||
        new Set([selected.control, ...selected.checks].map(e => e.sha256)).size !== 3)
        throw new Error('An original worker and three distinct saved artifacts are required');
    return store.transaction(() => {
        const requests = store.state.coordination?.requests || [];
        const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
        const matches = requests.filter(r => r.action === 'reconcile-validation' && r.key === key && r.head === original);
        const prior = jobs[0]?.qaCaseReadback;
        if (prior) {
            const first = requests.find(r => r.id === prior.request);
            if (prior.original !== original || first?.action !== 'reconcile-validation' || first.key !== key ||
                first.head !== original || !isDeepStrictEqual(first.qaCaseSelection,selected))
                throw new Error('The reserved validation selection changed');
            if (['interrupted','blocked'].includes(first.status) && !prior.verdict) {
                if (store.activeClaims().some(c => c.work.kind === 'reconciliation' && c.work.id === first.id))
                    throw new Error('The original attestation request still has an active claim');
                first.status = 'queued';
                store.emit('qa-case-readback-queued',key+': read back the existing reserved Riley worker.', 'qa',key);
            }
            return first;
        }
        const laneRequest = matches.find(r => r.detail === laneRefusal);
        if (laneRequest) {
            if (matches.length !== 1) throw new Error('Several requests match the original validation worker');
            if (!isDeepStrictEqual(laneRequest.qaCaseSelection, selected)) throw new Error('The existing validation selection changed');
            if (['queued','working'].includes(laneRequest.status)) return laneRequest;
            if (jobs.length !== 1) throw new Error('A unique original QA job is required');
            return retryCaseLaneReadback(store, laneRequest, jobs[0]);
        }
        const existing = matches.find(r => ['queued','working','completed'].includes(r.status));
        if (existing && !isDeepStrictEqual(existing.qaCaseSelection, selected))
            throw new Error('The existing validation selection changed');
        const request = enqueueRequest(store, 'reconcile-validation', key, original);
        request.qaCaseSelection = selected;
        store.save();
        return request;
    });
}
