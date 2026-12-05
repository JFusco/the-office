import { isDeepStrictEqual } from 'node:util';
import { currentAssignment } from '../../workers/assignment-context';
import { completedResult } from '../../workers/worker-completion';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';
import { currentAttestedRecheck } from './attested-metadata-state';
import { isAttestedMetadataFinding, retainsMetadataAdvisories } from './attested-metadata-advisories';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';

/** Bound recovery may neither reroute nor use a preliminary verdict to skip publication. */
export function readAttestedLeadResult(delivery: GitHubDelivery, job: TicketJob, result: StageResult, before: Set<string>) {
    const recheck = currentAttestedRecheck(job);
    if (job.stage !== 'lead-pr' || !recheck) return;
    const { store } = delivery, claim = currentAssignment()?.claim;
    const workers = (store.state.workLog ?? []).filter(worker => !before.has(worker.id) && worker.requestId === job.id &&
        worker.role === 'lead' && worker.stage === 'github-lead-pr' && worker.claimId === claim?.id);
    const worker = workers[0], completion = worker && completedResult(store, worker);
    if (workers.length !== 1 || !completion || !claim || claim.work.kind !== 'delivery' || claim.work.id !== job.id ||
        claim.stage !== 'lead-pr' || !store.activeClaims().some(current => isDeepStrictEqual(current, claim)) ||
        !isDeepStrictEqual(continuationWorkerProof(store, job, worker, true, job.worktree).result, result))
        throw new Error('A fresh native Lead result on the original delivery claim is required');
    const retained = retainsMetadataAdvisories(result.findings, recheck.advisoryIds);
    const allowed = recheck.consumedBy ? result.outcome === 'passed' || (
        ['blocked', 'failed'].includes(result.outcome) && result.resolution?.kind === 'provider-wait' && !result.resolution.release) :
        isAttestedMetadataFinding(job, result);
    return { workerId: worker.id, nativeResultSha256: completion.sha256,
        ...(retained && allowed ? {} : { hold: result.blocker || 'The independent review does not authorize the selected recovery to advance' }) };
}
