import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { acceptRefreshStage } from '../stale-draft/accept';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** Only the ordinary scheduler can adopt the completed native result. It never runs the prior worker again. */
export async function readFinishedWorker(delivery: GitHubDelivery, job: TicketJob) {
    const episode = job.publishedTargets?.at(-1);
    const saved = job.staleDraftRefresh!;
    const review = job.stage === 'review';
    const spent = review ? saved.reviewClaim : saved.writerClaim;
    if (!episode || !spent) return false;
    const current = currentAssignment()?.claim;
    const {store} = delivery;
    if (!current || current.stage !== job.stage || current.work.kind !== 'delivery' ||
        current.work.projectId !== store.project.id || current.work.id !== job.id || current.lane !== 'delivery' ||
        !store.activeClaims().some(c => c.id === current.id)) throw new Error('A current delivery read-back claim is required');
    retiredStageClaim(store,job,job.stage,spent);
    const workers = store.state.workLog?.filter(w => w.claimId === spent) || [];
    const worker = workers[0];
    if (workers.length !== 1 || worker.status !== 'completed' || worker.executionStatus !== 'completed' ||
        worker.stage !== 'github-' + job.stage || worker.role !== (review ? 'lead' : 'developer'))
        throw new Error('The spent worker has no unique completed native result');
    const proof = continuationWorkerProof(store,job,worker,review,job.worktree);
    episode.readbackClaim = {stage:job.stage,original:spent,current:current.id};
    store.save();
    const exclude = new Set(store.state.workLog!.filter(w => w.id !== worker.id).map(w => w.id));
    await acceptRefreshStage(delivery,job,proof.result,exclude,spent);
    return true;
}
