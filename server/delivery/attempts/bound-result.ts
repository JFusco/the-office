import type { WriterAttribution } from '../../telemetry/writer-attribution';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, StageResult, WorkTime } from '../../../src/shared';
import { LOCAL_BINDINGS } from '../../office/config';
import { originalWriterStage } from '../../workers/writer-route-config';
import { currentAssignment } from '../../workers/assignment-context';
import { artifact, digest } from '../../store/readback-evidence';
import { assessDeliveryEligibility, requireDeliveryAuthority } from '../harness/delivery-authority';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';
import { retiredStageClaim } from '../recovery/published-target/retired-claim';

/** Confirm the original remote and sealed evidence before an ordinary result can advance a candidate. */
export async function readBoundResult(delivery: GitHubDelivery, job: TicketJob, result: StageResult, worker: WorkTime, recovery: boolean, attribution?: WriterAttribution) {
    const store = delivery.store;
    const writerScope = async () => worker.quotaWriter
        ? (await import('../../workers/quota/writer-proof')).QuotaWriterProof.read(worker,delivery.engine.agents.quota?.observations)
        : 'accessibility' as const;
    let scope = await writerScope();
    function inspect() {
        const proof = continuationWorkerProof(store,job,worker,false,job.worktree,'delivery',scope,attribution);
        const binding = proof.assignment.writerBinding;
        if (!binding || !store.state.workLog?.includes(worker) || binding.head !== (job.head || job.candidateBase) || worker.stage !== 'github-' + job.stage ||
            !isDeepStrictEqual(proof.result,result) || store.state.coordination?.jobs?.find(j => j.id === job.id) !== job ||
            !recovery && worker.claimId !== currentAssignment()?.claim.id)
            throw new Error('The approved original writer or candidate changed');
        if (recovery) {
            retiredStageClaim(store,job,job.stage,worker.claimId);
            const claim = currentAssignment()?.claim;
            const request = store.state.coordination?.requests?.find(r => r.id === claim?.work.id);
            if (!claim || claim.work.kind !== 'reconciliation' || claim.work.projectId !== store.project.id ||
                claim.stage !== 'reconcile-base-update' || claim.lane !== 'delivery' ||
                !store.activeClaims().some(c => isDeepStrictEqual(c,claim)) || !request ||
                request.key !== job.key || request.action !== claim.stage || request.status !== 'working' ||
                !['blocked','interrupted'].includes(job.status) || !assessDeliveryEligibility(store,job,{request}).eligible)
                throw new Error('The original ordinary base-update recovery must still own this assignment');
        } else requireDeliveryAuthority(store,job);
        return binding;
    }
    const binding = inspect();
    if (result.outcome === 'passed') {
        if (result.branch !== binding.branch || result.worktree !== binding.cwd || !/^[a-f0-9]{40}$/.test(result.commit))
            throw new Error('The original writer must return its exact private candidate');
        await delivery.execute('git',['merge-base','--is-ancestor',binding.head,result.commit],{cwd:binding.cwd,readOnly:true,timeout:10000});
        inspect();
    }
    if (binding.route.pr) {
        const remote = await delivery.verifyPR(job,true);
        if (remote.state !== 'open' || remote.number !== binding.route.pr || remote.head.repo?.full_name !== store.project.repository ||
            remote.head.ref !== binding.branch || remote.head.sha !== binding.route.acceptedHead || remote.merged_at)
            throw new Error('The original bound pull request or its accepted remote head changed');
        inspect();
    }
    if (worker.quotaWriter) {
        scope = await writerScope();
        inspect();
    }
    const proposal = binding.route.stage === 'implement' && result.evidence.find(e => e.kind === 'pr');
    return {workerId:worker.id,nativeResultSha256:digest(result),boundWriterSha256:worker.writerRouteSha256,...(worker.quotaWriter ? {quotaWriter:true as const} : {}),...(proposal ? {writerProposalSha256:artifact(store,proposal.path).sha256} : {})};
}

export function currentBoundWorker(delivery: GitHubDelivery, job: TicketJob, previous: Set<string>) {
    if (!['implement','update-base'].includes(job.stage)) return;
    const workers = (delivery.store.state.workLog || []).filter(w => !previous.has(w.id) && w.requestId === job.id && w.stage === 'github-' + job.stage);
    if (delivery.store.project.id !== 'accessibility-standards' && originalWriterStage(job.id,job.stage)) return;
    const configured = LOCAL_BINDINGS.delivery?.writerRoutes?.some(r => r.job === job.id && r.stage === job.stage);
    if (!configured && !workers.some(w => w.provider === 'codex' || w.writerRouteSha256)) return;
    if (workers.length !== 1) throw new Error('The original bound worker must be unique');
    return workers[0];
}

export async function readBoundRecovery(delivery: GitHubDelivery, job: TicketJob, step: TicketJob['steps'][number]) {
    const workers = (delivery.store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-update-base');
    const worker = workers.find(w => w.id === step.workerId);
    if (delivery.store.project.id !== 'accessibility-standards') {
        if (originalWriterStage(job.id,'update-base')) return;
        const selected = worker ?? workers.at(-1);
        if (!step.quotaWriter && !step.boundWriterSha256 && !selected?.quotaWriter && selected?.provider !== 'codex') return;
    }
    if (!step.boundWriterSha256 && !workers.some(w => w.writerRouteSha256 || w.provider === 'codex')) return;
    if (!worker || !!worker.quotaWriter !== !!step.quotaWriter || !step.boundWriterSha256 || step.boundWriterSha256 !== worker.writerRouteSha256 || step.nativeResultSha256 !== digest(step.result)) throw new Error('The original bound update step requires its sealed worker');
    await readBoundResult(delivery,job,step.result,worker,true);
}
