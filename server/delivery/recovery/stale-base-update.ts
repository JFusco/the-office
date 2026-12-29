import { publisherDispatch } from './publisher/verify';
import { METADATA_FINDING } from '../publication/metadata-admission';
import { harnessDelivers } from '../harness/scope';
import { pendingWikiMerge } from './wiki-base/pending-merge';
import { stoppedWriter } from './wiki-base/stopped-writer';
import { verifyOwnershipCard } from './wiki-base/ownership-card';
import { wikiBinding } from './wiki-base/decision';
import { originalWikiChecks } from './wiki-base/checks';
import { assertWikiOwners, settledWikiEffects, verifyWikiRefs } from './wiki-base/verify';
import { QuotaWriterProof } from '../../workers/quota/writer-proof';
import { digest } from '../../store/readback-evidence';
import { verifyConflictTarget } from './conflict-target';
import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { currentAssignment } from '../../workers/assignment-context';
import { completedExecution } from '../../workers/worker-completion';
import { containedFile } from '../../jira-azure/workflow';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { unsettledFor } from '../attempts/draft-retry';
import { assertQuotaEffectsSettled } from '../attempts/quota/recover-completed';
import { salvageWorktree } from '../attempts/salvage-worktree';
import type { Store } from '../../store/store';
import { assessDeliveryEligibility, requireDeliveryAuthority } from '../harness/delivery-authority';
import { retiredStageClaim } from '../harness/retired-stage-claim';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { MAX_BASE_UPDATES } from '../repairs/refresh-conflicted';
import { conflictRefreshesUsed } from '../repairs/conflict-refresh-budget';
import { continuationWorkerProof, assertContinuationWorker } from './implementation/continuation-evidence';
import type { HarnessRequest, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

const sha = /^[a-f0-9]{40}$/;

type WikiSelection = NonNullable<HarnessRequest['wikiBase']>['selection'];

export function savedStaleBaseWriter(store: Store, job: TicketJob, selected?: WikiSelection) {
    const workers = (store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-update-base');
    const worker = workers.at(-1), step = job.steps.at(-1), result = step?.result;
    if (job.stage !== 'update-base' || !['blocked', 'interrupted'].includes(job.status) || job.repairReason !== 'conflicts' ||
        !job.pr || !job.worktree || !job.branch || !job.stop || job.parked || job.mergeAttempt || job.mergeCommit ||
        job.repairCycle || job.baseBoardPreflight || job.baseRefreshResume ||
        !worker || (selected ? conflictRefreshesUsed(job) !== MAX_BASE_UPDATES || selected.worker !== worker.id ||
            selected.job !== job.id || selected.local !== result?.commit || selected.published !== job.head ||
            selected.episode !== job.stoppedCard?.id : conflictRefreshesUsed(job) >= MAX_BASE_UPDATES) ||
        worker.quotaWriter && (!step?.quotaWriter || step.workerId !== worker.id || !worker.quotaSettingsSha256 ||
            !worker.writerRouteSha256 || step.boundWriterSha256 !== worker.writerRouteSha256 || step.nativeResultSha256 !== digest(result)) ||
        worker.role !== 'developer' || worker.status !== 'completed' || !completedExecution(store, worker) ||
        step?.stage !== 'update-base' || step.workerId && step.workerId !== worker.id || result?.outcome !== 'passed' ||
        !sha.test(result.commit) || result.commit === job.head || result.prId !== job.pr ||
        result.branch !== job.branch || result.worktree !== job.worktree)
        return;
    return { worker, result };
}

export async function readStaleCandidate(delivery: GitHubDelivery, job: TicketJob, workerId: string, selected?: WikiSelection) {
    const { store } = delivery;
    const savedCandidate = savedStaleBaseWriter(store, job, selected);
    if (!savedCandidate || savedCandidate.worker.id !== workerId)
        throw new Error('A stopped, finished conflict update with an unused refresh allowance and a saved local result is required');
    const { worker, result } = savedCandidate;
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (!result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit && containedFile(e.path, root)))
        throw new Error('Saved checks for the local merge are missing');
    if (job.boardUpdates?.some(u => u.status !== 'verified' || u.readBack) ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('An original write still needs read-back');
    // The exact operator path retains a passed writer's PR metadata finding for harness publication and readiness.
    if (result.findings.some(f => f.status === 'open' && f.id !== 'draft-blocks-merge' && f.advisory !== true &&
        !(selected && f.id === METADATA_FINDING && harnessDelivers(store,job))))
        throw new Error('Resolve the prior result’s blocking findings before another base refresh');
    retiredStageClaim(store, job, 'update-base', worker.claimId);
    const scope = worker.quotaWriter ? await QuotaWriterProof.read(worker, delivery.engine.agents.quota?.observations) : undefined;
    const proof = continuationWorkerProof(store, job, worker, false, job.worktree, 'delivery', scope);
    if (scope && (proof.assignment.writerBinding.head !== job.head || !isDeepStrictEqual(proof.result, result)))
        throw Error('Original sealed quota writer or published head differs');
    const saved = proof.result as typeof result;
    if (saved.outcome !== 'passed' || saved.commit !== result.commit || saved.worktree !== result.worktree ||
        saved.branch !== result.branch || saved.prId !== result.prId || !isDeepStrictEqual(saved.evidence, result.evidence) ||
        !isDeepStrictEqual(saved.receipts, result.receipts))
        throw new Error('The saved result disagrees with the completed writer');
    return { proof, scope, head: result.commit };
}

/** Resume on the original local merge. The published head remains the reference for all provider reads. */
export async function resumeStaleBaseUpdate(delivery: GitHubDelivery, request: HarnessRequest, job: TicketJob) {
    const { store } = delivery, claim = currentAssignment()?.claim, snapshot = structuredClone(job);
    if (!claim || claim.work.kind !== 'reconciliation' || claim.work.projectId !== store.project.id ||
        claim.work.id !== request.id || claim.stage !== 'reconcile-base-update' || claim.status !== 'running' ||
        claim.lane !== 'delivery' || request.lane !== 'delivery' || request.key !== job.key || request.action !== claim.stage)
        throw new Error('An exact scheduler claim for the original base update is required');
    const wiki = structuredClone(request.wikiBase);
    const { proof, scope, head } = await readStaleCandidate(delivery, job, request.head, wiki?.selection);
    const guard = () => {
        if (!isDeepStrictEqual(wiki,request.wikiBase) || wiki && (wiki.binding !== digest([wikiBinding(delivery,job,wiki.selection,proof,request),wiki.tree,wiki.originalChecks]) ||
            request.head !== wiki.selection.worker || !sha.test(wiki.tree))) throw Error('The original wiki grant changed');
        if (!isDeepStrictEqual(currentAssignment()?.claim, claim) ||
            !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) || request.status !== 'working' ||
            !store.state.coordination?.requests?.includes(request) || !isDeepStrictEqual(snapshot, job) ||
            !assessDeliveryEligibility(store, job, { request }).eligible)
            throw new Error('The original base update changed or no longer owns its recovery request');
        if (wiki) assertWikiOwners(delivery, job, request.id);
        const current = delivery.sessionBridge?.forProject(store, job.key, request.id);
        if (!current?.fresh || !current.complete || current.project !== store.project.id || current.key !== job.key || current.ownership.status !== 'clear')
            throw new Error('Fresh, clear original ticket ownership is required to resume the base update');
        if (!completedExecution(store, proof.worker)) throw new Error('Original worker completion changed');
        assertContinuationWorker(store, proof, job);
        if (scope) {
            const worker = store.state.workLog!.find(w => w.id === proof.worker.id)!;
            assertQuotaEffectsSettled(delivery, job, worker);
            if (!isDeepStrictEqual(continuationWorkerProof(store, job, worker, false, job.worktree, 'delivery', scope), proof))
                throw Error('Original sealed quota writer proof changed');
        }
    };
    await delivery.sessionBridge?.refresh();
    guard();
    const pr = await delivery.verifyPR(job, true);
    const target = await delivery.api('commits/' + store.project.target);
    if (wiki && target.sha !== wiki.selection.target) throw Error('The approved wiki target moved');
    if (pr.state !== 'open' || pr.draft || pr.merged_at || pr.head?.sha !== job.head ||
        pr.head?.ref !== job.branch || scope && pr.head?.repo?.full_name !== store.project.repository ||
        pr.base?.ref !== store.project.target || !pr.base?.sha ||
        !sha.test(target.sha || ''))
        throw new Error('The open PR or its target changed during read-back');
    await verifyConflictTarget(delivery, job, pr, target.sha);
    const read = async (...args: string[]) => (await delivery.execute('git', args, {
        cwd: job.worktree, readOnly: true, timeout: 15000, env: { GIT_OPTIONAL_LOCKS: '0', GIT_ALLOW_PROTOCOL: '' },
    })).trim();
    const preservedRef = salvageRef(job, proof.worker.id);
    const preserved = await read('rev-parse', '--revs-only', '--end-of-options', preservedRef + '^{commit}');
    const checkedHead = await read('rev-parse', 'HEAD');
    if (checkedHead !== head && (checkedHead !== job.head || preserved !== head) || preserved && preserved !== head)
        throw new Error('The clean checkout and its preserved merge no longer match the original result');
    await verifyLocalBase(delivery, job, checkedHead);
    await read('merge-base', '--is-ancestor', job.head, head);
    const localTarget = await read('rev-parse', '--revs-only', '--end-of-options', target.sha + '^{commit}');
    if (localTarget !== target.sha && (localTarget || await read('rev-parse', '--is-shallow-repository') !== 'false'))
        throw new Error('Incomplete local history cannot establish a stale base');
    if (localTarget === target.sha && await read('merge-base', target.sha, head) === target.sha) {
        if (wiki) throw Error('A wiki update requires a stale local merge');
        if (pr.base.sha !== target.sha) throw Error('A historical PR base cannot authorize ordinary reconciliation');
        if (checkedHead !== head) throw new Error('The saved candidate was already preserved by an earlier recovery');
        return false;
    }
    await delivery.sessionBridge?.refresh();
    const end = await delivery.verifyPR(job, true);
    if (end.state !== pr.state || end.draft !== pr.draft || end.head?.sha !== pr.head.sha ||
        end.head?.ref !== pr.head.ref || scope && end.head?.repo?.full_name !== store.project.repository ||
        end.base?.sha !== pr.base.sha || end.base?.ref !== pr.base.ref)
        throw new Error('The published head or current target changed during recovery');
    await verifyConflictTarget(delivery, job, end, target.sha);
    await verifyLocalBase(delivery, job, checkedHead);
    if (wiki) await verifyWikiRefs(delivery,job,wiki.selection,'stopped',request.id);
    guard();
    const saved = await salvageWorktree(delivery.execute, {
        worktree: job.worktree, branch: job.branch, accepted: job.head, ref: preservedRef, expectedAbandoned: head,
    }, guard);
    if (saved.abandoned !== head || saved.ref !== preservedRef)
        throw new Error('The original merge could not be preserved before restarting the base update');
    store.transaction(() => {
        guard();
        job.baseRefreshResume = { localHead: head, publishedHead: job.head, requestId: request.id, ...(wiki && {wikiBase:wiki}) };
        job.status = 'queued';
        job.detail = 'Office preserved the finished local merge and queued a fresh base update of the same PR with new checks.';
        request.status = 'completed';
        request.detail = job.detail;
        store.emit('stale-base-update-resumed', job.detail, 'developer', job.key);
    });
    return true;
}

export function salvageRef(job: TicketJob, workerId: string) {
    return 'refs/office/salvage/' + job.id + '/' + workerId;
}

export async function verifyLocalBase(delivery: GitHubDelivery, job: TicketJob, head: string) {
    await delivery.engine.maintenance.verifyCandidate({
        issue: Number(job.key.slice(3)), worktree: job.worktree, branch: job.branch, head, summary: 'Read back the saved local base update',
    });
}


export async function verifyResumedBaseUpdate(delivery: GitHubDelivery, job: TicketJob) {
    const resume = structuredClone(job.baseRefreshResume);
    if (!resume) return;
    if (resume.publisherDecision || delivery.store.state.coordination?.requests?.some(r => r.id === resume.requestId && r.publisherBase))
        return publisherDispatch(delivery, job);
    await verifyResume(delivery, job, resume, 'returned');
    if (!resume.wikiBase) return;
    // The normal lane move can advance the return revision. Check the same decision again after preparation.
    return async () => {
        await verifyResume(delivery, job, resume, 'result');
        requireDeliveryAuthority(delivery.store, job);
    };
}

async function verifyResume(delivery: GitHubDelivery, job: TicketJob, resume: NonNullable<TicketJob['baseRefreshResume']>,
    phase: 'returned' | 'result') {
    const requests = delivery.store.state.coordination?.requests?.filter(r => r.id === resume.requestId) ?? [];
    const [admission] = requests;
    if (!isDeepStrictEqual(resume.wikiBase,admission?.wikiBase)) throw Error('The resumed wiki decision changed');
    const recheck = resume.wikiBase?.revalidation;
    const resumed = structuredClone(admission?.wikiOwnershipReturn);
    const checkReturn = () => {
        if (!isDeepStrictEqual(resumed,admission?.wikiOwnershipReturn)) throw Error('The ownership return changed');
        if (recheck && admission) {
            stoppedWriter(delivery.store,job,admission,recheck);
            return;
        }
        if (!resumed) return;
        if (!resume.wikiBase || resumed.binding !== digest(resume) ||
            job.stoppedCard?.stop !== JSON.stringify(['update-base',job.head,resumed.stop]))
            throw Error('The ownership return no longer matches the preserved work');
        verifyOwnershipCard(delivery.store,job,resume.wikiBase.selection.episode,resumed.episode,true);
    };
    checkReturn();
    if (resume.wikiBase) {
        const selected = resume.wikiBase.selection;
        const episode = recheck?.episode ?? resumed?.episode ?? selected.episode;
        await verifyWikiRefs(delivery,job,{...selected,episode},phase,job.id);
    }
    if (resume.publishedHead !== job.head || requests.length !== 1 ||
        admission.action !== 'reconcile-base-update' || admission.status !== 'completed' || admission.key !== job.key ||
        !job.steps.some(s => s.stage === 'update-base' && s.result.commit === resume.localHead))
        throw new Error('The resumed base update lost its original local result, published head or recovery request');
    await delivery.sessionBridge?.refresh();
    if (resume.wikiBase) assertWikiOwners(delivery,job,job.id);
    const owner = delivery.sessionBridge?.forProject(delivery.store, job.key, job.id);
    if (!owner?.fresh || !owner.complete || owner.project !== delivery.store.project.id ||
        owner.key !== job.key || owner.ownership.status !== 'clear')
        throw new Error('Fresh, clear original ticket ownership is required to dispatch the base update');
    if (recheck) await pendingWikiMerge(delivery,job,resume.wikiBase!,recheck.tree);
    else await verifyLocalBase(delivery, job, resume.publishedHead);
    const preserved = await delivery.execute('git', ['rev-parse', '--verify', salvageRef(job, admission.head)], {
        cwd: job.worktree, readOnly: true, timeout: 15000,
    });
    if (preserved.trim() !== resume.localHead) throw new Error('The preserved local merge changed');
    if (resume.wikiBase) {
        checkReturn();
        assertWikiOwners(delivery,job,job.id);
        if (!isDeepStrictEqual(job.baseRefreshResume,resume) || !isDeepStrictEqual(admission.wikiBase,resume.wikiBase) ||
            !delivery.store.state.coordination?.requests?.includes(admission) || admission.status !== 'completed' ||
            admission.head !== resume.wikiBase.selection.worker || job.head !== resume.publishedHead)
            throw Error('The resumed wiki decision changed');
        if (!recheck && originalWikiChecks(delivery.store,job,resume.localHead) !== resume.wikiBase.originalChecks)
            throw Error('The original wiki checks changed before dispatch');
        settledWikiEffects(delivery.store,job,[admission.id,currentAssignment()?.claim.id || '']);
    }
}
