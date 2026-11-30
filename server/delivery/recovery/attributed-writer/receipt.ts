import { workKey, type WorkClaim, type HarnessRequest } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest } from '../../../store/readback-evidence';
import { original, attributedRequest } from './original';

export function adoptionIdentity(request: string, claim: string) {
    return {request,claim,originalHead:original.oldHead,adoptedHead:original.head,evidenceSha256:digest(original)};
}

/** Historical read-back survives further review or publication without rewinding the job. */
export function originalAdoption(store: Store, request: Pick<HarnessRequest,'key'|'head'>) {
    if (!attributedRequest(store.project.id,{...request,action:'reconcile-base-update'})) return;
    const matches = store.state.coordination?.jobs?.filter(j => j.id === original.job && j.key === request.key) || [];
    if (matches.length !== 1) return;
    const steps = matches[0].steps.filter(s => s.workerId === original.worker || s.attributedWriterAdoption);
    const [step] = steps, receipt = step?.attributedWriterAdoption;
    if (steps.length !== 1 || !receipt || step.workerId !== original.worker || step.stage !== 'update-base' ||
        step.result.commit !== original.head || step.nativeResultSha256 !== original.resultSha256 || digest(step.result) !== original.resultSha256 ||
        step.boundWriterSha256 !== original.routeSha256 || digest(receipt) !== digest(adoptionIdentity(receipt.request,receipt.claim))) return;
    const row = store.db.prepare('SELECT work_key,status,body FROM work_claims WHERE id=?').get(receipt.claim) as
        {work_key:string;status:string;body:string} | undefined;
    const claim: WorkClaim | undefined = row && JSON.parse(row.body);
    if (!row || !claim || claim.id !== receipt.claim || claim.work.kind !== 'reconciliation' || claim.work.id !== receipt.request ||
        claim.work.projectId !== store.project.id || workKey(claim.work) !== row.work_key || row.status !== claim.status ||
        !['running','completed','interrupted'].includes(claim.status) || claim.stage !== 'reconcile-base-update' || claim.lane !== 'delivery') return;
    const requests = store.state.coordination?.requests?.filter(r => r.id === receipt.request && attributedRequest(store.project.id,r));
    return requests?.length === 1 ? requests[0] : undefined;
}
