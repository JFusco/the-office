import { basename } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest, StageResult } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { WriterAttribution } from '../../../telemetry/writer-attribution';
import { ResultSchema } from '../../../workers/agents';
import { readBoundResult } from '../../attempts/bound-result';
import { deliveryNextStage, type GitHubDelivery } from '../../pipeline/github-delivery';
import { continuationWorkerProof, assertContinuationWorker } from '../implementation/continuation-evidence';
import { adoptionIdentity, originalAdoption } from './receipt';
import { observeOriginalWriter } from './provider';
import { originalWriter, attributionRefusal } from './subject';
import { original, attributedRequest } from './original';

type Ownership = (refresh?: boolean) => Promise<{complete:boolean;fresh:boolean;project:string;key:string;ownership?:{status:string}}>;

export async function adoptAttributedWriter(delivery: GitHubDelivery, request: HarnessRequest, ownership: Ownership) {
    const {store} = delivery;
    const job = delivery.jobs.find(j => j.key === request.key && j.id === original.job);
    if (!attributedRequest(store.project.id,request)) {
        if (request.head === original.worker || job?.stage === 'update-base' && job.status === 'blocked' && job.detail === attributionRefusal)
            throw new Error('Reconciliation requires the original completed worker ID');
        return false;
    }
    if (!job) throw new Error('The original bound writer job is missing');
    const previous = originalAdoption(store,request);
    if (previous === request) return true;
    const worker = originalWriter(store,job,request);
    const atStart = digest({job,worker,project:store.project,request});
    const guard = () => {
        if (worker !== originalWriter(store,job,request) || digest({job,worker,project:store.project,request}) !== atStart)
            throw new Error('The original writer adoption changed during read-back');
    };
    const ownerGuard = async (refresh = true) => {
        const owner = await ownership(refresh);
        if (!owner?.complete || !owner.fresh || owner.project !== store.project.id || owner.key !== job.key || owner.ownership?.status !== 'clear')
            throw new Error('Fresh, complete and clear original-issue ownership is required');
        guard();
    };
    await ownerGuard();
    const attribution = await WriterAttribution.read(worker,original);
    const proof = continuationWorkerProof(store,job,worker,false,job.worktree,'delivery','accessibility',attribution);
    if (!isDeepStrictEqual(Object.fromEntries(proof.files.map(f=>[basename(f.path),f.sha256])),original.files))
        throw new Error('Original assignment, capability or completed result bytes changed');
    const result: StageResult = proof.result;
    if (!isDeepStrictEqual(ResultSchema.parse(result),result) || digest(result) !== original.resultSha256 || result.outcome !== 'passed' ||
        result.prId !== job.pr || result.commit !== original.head || result.paidRuns !== 0 || result.prerequisites?.length ||
        result.resolution || result.receipts.some(r=>r.uncertain || !r.verified)) throw new Error('A certain completed original result is required');
    const provider = await observeOriginalWriter(delivery,job);
    const step = await readBoundResult(delivery,job,result,worker,true,attribution);
    await ownerGuard();
    const finalAttribution = await WriterAttribution.read(worker,original);
    assertContinuationWorker(store,proof,job);
    await readBoundResult(delivery,job,result,worker,true,finalAttribution);
    await ownerGuard();
    if (!isDeepStrictEqual(await observeOriginalWriter(delivery,job),provider)) throw new Error('Provider ownership or original revision changed');
    await ownerGuard(false);
    store.transaction(() => {
        guard();
        assertContinuationWorker(store,proof,job);
        continuationWorkerProof(store,job,worker,false,job.worktree,'delivery','accessibility',finalAttribution);
        job.steps.push({stage:'update-base',result,...step,attributedWriterAdoption:adoptionIdentity(request.id,currentAssignment()!.claim.id)});
        job.head = result.commit;
        const next = deliveryNextStage(job);
        if (next !== 'review') throw new Error('The original focused source review must remain next');
        job.stage = next;
        job.status = 'queued';
        request.status = 'completed';
        job.detail = 'Original completed update and exact-head checks verified. Sam’s focused review is queued on the recovered head.';
        store.emit('bound-writer-result-reconciled',job.detail,'pm',job.key);
    });
    return true;
}
