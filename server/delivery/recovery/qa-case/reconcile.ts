import { digest } from '../../../store/readback-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { captureLearning } from '../../../knowledge/learning-events';
import { captureWorkerKnowledge } from '../../../knowledge/outcomes/worker-result';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { deliveryNextStage } from '../../pipeline/delivery-next-stage';
import { casePacket } from './eligibility';
import { caseProvider } from './provider';
import { readerStage, caseAssessment, readCaseAssessment } from './reader';
import type { HarnessRequest } from '../../../../src/shared';

/** A single Riley read-back can adopt the original QA result. Every provider read and model invocation precedes the atomic local transition. */
export async function reconcileQACase(delivery: GitHubDelivery, request: HarnessRequest) {
    const {store} = delivery, job = delivery.jobs.find(j => j.key === request.key && j.status !== 'cancelled');
    if (!job || !request.qaCaseSelection) throw new Error('The selected original QA case is missing');
    const last = job.qaCaseReadback;
    if (last && last.request !== request.id) throw new Error('The original reserved validation request is required');
    if (last?.verdict) {
        const originalRequest = store.state.coordination?.requests?.find(r => r.id === last.request);
        if (last.original !== request.head || digest(originalRequest?.qaCaseSelection ?? null) !== digest(request.qaCaseSelection))
            throw new Error('A different attestation already owns this job');
        if (originalRequest?.status !== 'completed') throw new Error('The original attestation has no settled request');
        request.status = 'completed'; request.detail = originalRequest.detail; store.save();
        return;
    }
    const before = await caseProvider(delivery,job,request);
    const source = casePacket(store,job,request);
    const packet = digest([source.hash,before]), selection = request.qaCaseSelection;
    const claim = currentAssignment()!.claim;
    if (!last) {
        if (store.state.workLog?.some(w => w.requestId === job.id && w.stage === readerStage))
            throw new Error('A prior Riley attestation has no matching reservation');
        job.qaCaseReadback = {original:request.head,request:request.id,claim:claim.id,packet};
        store.save();
        const instructions = `As Riley, independently read the recorded original QA case, its actual retained logs and the current issue scope. This is a read-only attestation of a single original passing case. Do not change, rerun or publish anything, use nested workers, or inspect session transcripts. For each selected current-head check determine if that log independently demonstrates the case's expected behavior on this head. Separately determine if the real direct-parent artifact demonstrates the intended negative control. Explain each conclusion. A missing, unverified or insufficient comparison, evidence, or changed scope must be blocked. Preserve every original case and verdict. Return packet ${packet} and caseSha256 ${digest(source.original.qaCase)}. Bound input: ${JSON.stringify({selection, original:request.head, claim:source.original.claim.id, qaCase:source.original.qaCase, report:source.original.report.path, files:source.original.result.evidence.map((e,i) => ({id:e.id,commit:e.commit,path:e.path,sha256:source.original.files[i].sha256})), providerScope:before.scope})}`;
        await delivery.engine.agents.run('qa',instructions,caseAssessment,{readOnly:true,cwd:job.worktree,stage:readerStage,ticket:job.key,requestId:job.id});
    }
    const reservation = job.qaCaseReadback!;
    if (reservation.original !== request.head || reservation.packet !== packet) throw new Error('The reserved validation inputs or artifacts changed');
    const reader = readCaseAssessment(store,job,request,source.original);
    const after = await caseProvider(delivery,job,request);
    if (digest(after) !== digest(before)) throw new Error('The issue, board, checkout or refs changed during attestation');
    store.transaction(() => {
        const current = casePacket(store,job,request);
        if (job.qaCaseReadback !== reservation || reservation.verdict || digest([current.hash,after]) !== packet ||
            digest(readCaseAssessment(store,job,request,current.original)) !== digest(reader))
            throw new Error('The source, reserved reader or current evidence changed before acceptance');
        const { result, worker } = current.original, now = store.clock.now().toISOString();
        Object.assign(reservation,{verdict:reader.verdict.outcome,summary:reader.verdict.summary,reader:reader.id,readerProof:reader.proof});
        if (reader.verdict.outcome === 'confirmed') {
            const subject = {kind:'job',id:job.id} as const;
            const knowledge = captureWorkerKnowledge(store,subject,job.key,'validate','qa',new Set(),result,job.qaGateRefusal!.workerKnowledge);
            job.steps.push({stage:'validate',workerId:worker.id,nativeResultSha256:digest(result),result:structuredClone(result)});
            if (job.repairCycle) job.repairCycle.pendingFindingIds = [];
            captureLearning(store,subject,job.key,'validate',String(job.steps.length),result,result.summary,'work',false,knowledge);
            job.stage = deliveryNextStage(job);
            job.status = 'queued';
            job.detail = 'Riley verified the saved parent comparison and both candidate checks. The original QA report passed.';
            job.updatedAt = now;
            request.status = 'completed'; request.detail = job.detail;
        } else {
            request.status = 'completed'; request.detail = 'Riley held the saved QA case: '+reader.verdict.summary;
        }
        store.emit('qa-case-attested',job.key+': '+request.detail,'qa',job.key);
        store.save();
    });
}
