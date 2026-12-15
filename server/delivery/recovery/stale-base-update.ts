import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { currentAssignment } from '../../workers/assignment-context';
import { completedExecution } from '../../workers/worker-completion';
import { containedFile } from '../../jira-azure/workflow';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { unsettledFor } from '../attempts/draft-retry';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { retiredStageClaim } from '../harness/retired-stage-claim';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { MAX_BASE_UPDATES } from '../repairs/refresh-conflicted';
import { conflictRefreshesUsed } from '../repairs/conflict-refresh-budget';
import { continuationWorkerProof, assertContinuationWorker } from './implementation/continuation-evidence';
import type { HarnessRequest, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

const sha = /^[a-f0-9]{40}$/;

function candidate(delivery: GitHubDelivery, job: TicketJob, workerId: string) {
    const { store } = delivery;
    const workers = (store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-update-base');
    const worker = workers.at(-1), step = job.steps.at(-1), result = step?.result;
    if (job.stage !== 'update-base' || !['blocked', 'interrupted'].includes(job.status) || job.repairReason !== 'conflicts' ||
        !job.pr || !job.worktree || !job.branch || !job.stop || job.parked || job.mergeAttempt || job.mergeCommit ||
        job.repairCycle || job.baseBoardPreflight || job.baseRefreshResume ||
        conflictRefreshesUsed(job) >= MAX_BASE_UPDATES || !worker || worker.id !== workerId || worker.quotaWriter ||
        worker.role !== 'developer' || worker.status !== 'completed' || !completedExecution(store, worker) ||
        step?.stage !== 'update-base' || step.workerId && step.workerId !== workerId || result?.outcome !== 'passed' ||
        !sha.test(result.commit) || result.commit === job.head || result.prId !== job.pr ||
        result.branch !== job.branch || result.worktree !== job.worktree)
        throw new Error('A stopped, finished conflict update with an unused refresh allowance and a saved local result is required');
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (!result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit && containedFile(e.path, root)))
        throw new Error('Saved checks for the local merge are missing');
    if (job.boardUpdates?.some(u => u.status !== 'verified' || u.readBack) ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('An original write still needs read-back');
    if (result.findings.some(f => f.status === 'open' && f.id !== 'draft-blocks-merge' && f.advisory !== true))
        throw new Error('Resolve the prior result’s blocking findings before another base refresh');
    retiredStageClaim(store, job, 'update-base', worker.claimId);
    const proof = continuationWorkerProof(store, job, worker, false, job.worktree);
    const saved = proof.result as typeof result;
    if (saved.outcome !== 'passed' || saved.commit !== result.commit || saved.worktree !== result.worktree ||
        saved.branch !== result.branch || saved.prId !== result.prId || !isDeepStrictEqual(saved.evidence, result.evidence) ||
        !isDeepStrictEqual(saved.receipts, result.receipts))
        throw new Error('The saved result disagrees with the completed writer');
    return { proof, head: result.commit };
}

/** Resume on the original local merge. The published head remains the reference for all provider reads. */
export async function resumeStaleBaseUpdate(delivery: GitHubDelivery, request: HarnessRequest, job: TicketJob) {
    const { store } = delivery, claim = currentAssignment()?.claim, snapshot = structuredClone(job);
    if (!claim || claim.work.kind !== 'reconciliation' || claim.work.projectId !== store.project.id ||
        claim.work.id !== request.id || claim.stage !== 'reconcile-base-update' || claim.status !== 'running' ||
        claim.lane !== 'delivery' || request.lane !== 'delivery' || request.key !== job.key || request.action !== claim.stage)
        throw new Error('An exact scheduler claim for the original base update is required');
    const { proof, head } = candidate(delivery, job, request.head);
    const guard = () => {
        if (!isDeepStrictEqual(currentAssignment()?.claim, claim) ||
            !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) || request.status !== 'working' ||
            !store.state.coordination?.requests?.includes(request) || !isDeepStrictEqual(snapshot, job) ||
            !assessDeliveryEligibility(store, job, { request }).eligible)
            throw new Error('The original base update changed or no longer owns its recovery request');
        const current = delivery.sessionBridge?.forProject(store, job.key, request.id);
        if (!current?.fresh || !current.complete || current.project !== store.project.id || current.key !== job.key || current.ownership.status !== 'clear')
            throw new Error('Fresh, clear original ticket ownership is required to resume the base update');
        if (!completedExecution(store, proof.worker)) throw new Error('Original worker completion changed');
        assertContinuationWorker(store, proof, job);
    };
    await delivery.sessionBridge?.refresh();
    guard();
    const pr = await delivery.verifyPR(job, true);
    const target = await delivery.api('commits/' + store.project.target);
    if (pr.state !== 'open' || pr.draft || pr.merged_at || pr.head?.sha !== job.head ||
        pr.head?.ref !== job.branch || pr.base?.ref !== store.project.target || pr.base?.sha !== target.sha ||
        !sha.test(target.sha || ''))
        throw new Error('The open PR or its target changed during read-back');
    await verifyLocalBase(delivery, job, head);
    const read = async (...args: string[]) => (await delivery.execute('git', args, {
        cwd: job.worktree, readOnly: true, timeout: 15000, env: { GIT_OPTIONAL_LOCKS: '0', GIT_ALLOW_PROTOCOL: '' },
    })).trim();
    await read('merge-base', '--is-ancestor', job.head, head);
    const localTarget = await read('rev-parse', '--revs-only', '--end-of-options', target.sha + '^{commit}');
    if (localTarget !== target.sha && (localTarget || await read('rev-parse', '--is-shallow-repository') !== 'false'))
        throw new Error('Incomplete local history cannot establish a stale base');
    if (localTarget === target.sha && await read('merge-base', target.sha, head) === target.sha)
        throw new Error('The saved candidate already includes current main. Use ordinary result reconciliation.');
    await delivery.sessionBridge?.refresh();
    const end = await delivery.verifyPR(job, true);
    if (end.state !== pr.state || end.draft !== pr.draft || end.head?.sha !== pr.head.sha ||
        end.head?.ref !== pr.head.ref || end.base?.sha !== target.sha || end.base?.ref !== pr.base.ref)
        throw new Error('The published head or current target changed during recovery');
    await verifyLocalBase(delivery, job, head);
    store.transaction(() => {
        guard();
        job.baseRefreshResume = { localHead: head, publishedHead: job.head, requestId: request.id };
        job.status = 'queued';
        job.detail = 'Office read back the finished local merge. The same PR is queued for a fresh base update starting from that merge and new checks.';
        request.status = 'completed';
        request.detail = job.detail;
        store.emit('stale-base-update-resumed', job.detail, 'developer', job.key);
    });
}

async function verifyLocalBase(delivery: GitHubDelivery, job: TicketJob, head: string) {
    await delivery.engine.maintenance.verifyCandidate({
        issue: Number(job.key.slice(3)), worktree: job.worktree, branch: job.branch, head, summary: 'Read back the saved local base update',
    });
}


export async function verifyResumedBaseUpdate(delivery: GitHubDelivery, job: TicketJob) {
    const resume = job.baseRefreshResume;
    if (!resume) return;
    const requests = delivery.store.state.coordination?.requests?.filter(r => r.id === resume.requestId) ?? [];
    const [admission] = requests;
    if (resume.publishedHead !== job.head || requests.length !== 1 ||
        admission.action !== 'reconcile-base-update' || admission.status !== 'completed' || admission.key !== job.key ||
        job.steps.at(-1)?.stage !== 'update-base' || job.steps.at(-1)?.result.commit !== resume.localHead)
        throw new Error('The resumed base update lost its original local result, published head or recovery request');
    await verifyLocalBase(delivery, job, resume.localHead);
}
