import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { HarnessRequest, TicketJob, WorkTime } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { jobMayRun } from '../../../triage/work-authority';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { harnessDelivers } from '../../harness/scope';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { settledOriginalBoard } from '../owner-completion/settled-writes';
import { assertContinuationWorker, type continuationWorkerProof } from '../implementation/continuation-evidence';
import { originalWikiChecks } from './checks';
import { settledWikiEffects } from './verify';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
export const selection = z.strictObject({job:z.uuid(),worker:z.uuid(),published:sha,local:sha,target:sha,episode:z.uuid(),graphBlob:sha});

/** Capture the sealed result, original stop and claims. The scheduler must see the same evidence before each local write. */
export function wikiBinding(delivery: GitHubDelivery, job: TicketJob, selected: z.infer<typeof selection>,
    proof: ReturnType<typeof continuationWorkerProof>, request?: HarnessRequest) {
    const {store} = delivery, {coordination} = store.state, work: WorkTime = proof.worker;
    const card = job.stoppedCard, result = job.steps.at(-1)!.result;
    assertFeatureGate(store,job.key);
    if (!coordination?.enabled || !jobMayRun(coordination,job) || !harnessDelivers(store,job) || !stoppedCardEligible(store,job) ||
        !assessDeliveryEligibility(store,job,{request}).eligible || job.existingPR || job.mergeApprovalRequired || job.mergeIntentId ||
        job.prerequisites?.length || job.repairRelease || !card?.route || card.id !== selected.episode ||
        card.stage !== job.stage || card.stop !== stoppedAt(job) ||
        work.id !== selected.worker || work.quotaWriter || job.id !== selected.job || job.head !== selected.published ||
        result.commit !== selected.local || !isDeepStrictEqual(proof.result,result) ||
        !isDeepStrictEqual(proof.assignment.candidate,{head:job.head,branch:job.branch,worktree:job.worktree}) ||
        coordination.jobs?.some(j => j !== job && j.status !== 'cancelled' &&
            (j.key === job.key || j.pr === job.pr || j.branch === job.branch || j.worktree === job.worktree)) ||
        coordination.requests?.some(r => r !== request && r.key === job.key &&
            (r.wikiBase || r.head === selected.worker || ['working','queued'].includes(r.status))) ||
        store.state.workLog?.some(w => w.requestId === job.id && ['running','stopping'].includes(w.status)))
        throw Error('The exact stopped wiki update must still have exclusive delivery authority');
    assertContinuationWorker(store,proof,job);
    const claim = retiredStageClaim(store,job,'update-base',work.claimId);
    settledOriginalBoard(store,job,'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3));
    const effects = settledWikiEffects(store,job,[work.id,claim.id]);
    if (claim.status !== 'completed')
        throw Error('The original claim and all subject writes must be settled');
    return digest([store.project.id,store.project.repository,store.project.target,selected,claim,proof,job.stop,job.steps,
        job.pr,job.prUrl,card,originalWikiChecks(store,job,selected.local),effects]);
}
