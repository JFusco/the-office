import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, StageResult, WorkTime } from '../../../src/shared';
import { currentAssignment } from '../../workers/assignment-context';
import { artifact, digest } from '../../store/readback-evidence';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';
import { retiredStageClaim } from '../recovery/published-target/retired-claim';

/** Confirm the original remote and sealed evidence before an ordinary result can advance a candidate. */
export async function readBoundResult(delivery: GitHubDelivery, job: TicketJob, result: StageResult, worker: WorkTime, recovery: boolean) {
    const store = delivery.store;
    function inspect() {
        const proof = continuationWorkerProof(store,job,worker,false,job.worktree,'delivery','accessibility');
        const binding = proof.assignment.writerBinding;
        if (!binding || binding.head !== (job.head || job.candidateBase) || worker.stage !== 'github-' + job.stage ||
            !isDeepStrictEqual(proof.result,result) || store.state.coordination?.jobs?.find(j => j.id === job.id) !== job ||
            !recovery && worker.claimId !== currentAssignment()?.claim.id)
            throw new Error('The approved Accessibility writer or candidate changed');
        if (recovery) retiredStageClaim(store,job,job.stage,worker.claimId);
        else requireDeliveryAuthority(store,job);
        return binding;
    }
    const binding = inspect();
    if (binding.route.pr) {
        const remote = await delivery.verifyPR(job,true);
        if (remote.state !== 'open' || remote.number !== binding.route.pr || remote.head.repo?.full_name !== store.project.repository ||
            remote.head.ref !== binding.branch || remote.head.sha !== binding.route.acceptedHead || remote.merged_at)
            throw new Error('The original bound pull request or its accepted remote head changed');
        inspect();
    }
    const proposal = binding.route.stage === 'implement' && result.evidence.find(e => e.kind === 'pr');
    return {workerId:worker.id,nativeResultSha256:digest(result),...(proposal ? {writerProposalSha256:artifact(store,proposal.path).sha256} : {})};
}

export function currentBoundWorker(delivery: GitHubDelivery, job: TicketJob, previous: Set<string>) {
    if (delivery.store.project.id !== 'accessibility-standards' || !['implement','update-base'].includes(job.stage)) return;
    const workers = (delivery.store.state.workLog || []).filter(w => !previous.has(w.id) && w.requestId === job.id && w.stage === 'github-' + job.stage);
    if (!workers.some(w => w.provider === 'codex' || w.writerRouteSha256)) return;
    if (workers.length !== 1) throw new Error('The original bound worker must be unique');
    return workers[0];
}

export async function readBoundRecovery(delivery: GitHubDelivery, job: TicketJob, step: TicketJob['steps'][number]) {
    if (delivery.store.project.id !== 'accessibility-standards') return;
    const workers = (delivery.store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-update-base');
    const worker = workers.find(w => w.id === step.workerId);
    if (!workers.some(w => w.writerRouteSha256 || w.provider === 'codex')) return;
    if (!worker || step.nativeResultSha256 !== digest(step.result)) throw new Error('The original bound update step requires its sealed worker');
    await readBoundResult(delivery,job,step.result,worker,true);
}
