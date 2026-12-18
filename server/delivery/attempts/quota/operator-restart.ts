import { z } from 'zod';
import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { openJobOwner, verifyOwnedIssueStatus } from '../../intake/open-job-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { remoteRefs } from '../../publication/marker-publication';
import { verifyConflictTarget } from '../../recovery/conflict-target';
import { salvageWorktree } from '../salvage-worktree';
import { readQuotaCandidate } from './candidate';
import { expiredRefusal } from './expired-refusal';
import { quotaLinkedPR } from './linked-pr';

const identity = { job: z.uuid(), worker: z.uuid() };
const input = z.discriminatedUnion('decision', [
    z.strictObject({ decision: z.literal('preview'), ...identity }),
    z.strictObject({ decision: z.literal('restart'), ...identity, proof: z.string().regex(/^[a-f0-9]{64}$/) }),
]);

async function clearOwnership(delivery: GitHubDelivery, job: TicketJob) {
    for (const key of [job.key, 'GH-' + job.pr]) {
        const visible = await delivery.engine.implementationOwnership(key);
        if (!visible.fresh || !visible.complete || visible.ownership?.status !== 'clear')
            throw Error('Fresh, complete and clear issue and PR ownership required');
    }
}

async function publishedConflict(delivery: GitHubDelivery, job: TicketJob, lane: ReturnType<typeof expiredRefusal>['lane']) {
    const {store, execute} = delivery;
    const linked = await quotaLinkedPR(delivery, job);
    const candidate = await readQuotaCandidate(delivery, job, linked);
    const pr = await delivery.verifyPR(job, true);
    const {sha: target} = await delivery.api('commits/' + encodeURIComponent(store.project.target));
    if (pr.number !== job.pr || pr.html_url !== job.prUrl || pr.draft !== false || pr.mergeable !== false ||
        pr.mergeable_state !== 'dirty' || pr.head.sha !== job.head || pr.head.ref !== job.branch ||
        pr.head.repo?.full_name !== store.project.repository || pr.state !== 'open' || pr.merged_at !== null ||
        !/^[a-f0-9]{40}$/.test(target)) throw Error('Open conflict no longer matches the original candidate');
    await verifyConflictTarget(delivery, job, pr, target);
    const refs = await remoteRefs(execute, candidate, store.project.target);
    if (refs.target !== target || refs.candidate !== job.head || !await openJobOwner(store, execute, job, true) ||
        !await verifyOwnedIssueStatus(store, execute, job, {...lane.route, option:lane.option}, lane.revision))
        throw Error('Published refs, admitted owner or original stopped card changed');
    return {base: pr.base.sha as string, target: target as string};
}

/** Local operator action only. A preview carries no authority. Rebuild its proof before spending the decision once. */
export async function quotaRestartDecision(delivery: GitHubDelivery, key: string, raw: unknown, fenced = () => false) {
    const intent = input.parse(raw), {store, engine, execute} = delivery;
    const job = store.state.coordination?.jobs?.find(j => j.key === key && j.id === intent.job);
    if (!job || store.project.provider !== 'github') throw Error('Original GitHub job required');
    const prior = job.writerRestarts?.find(r => r.workId === intent.worker)?.quotaDecision;
    if (prior && intent.decision === 'restart' && prior.proof === intent.proof) return {queued:true, ...prior};
    if (fenced() || !job.worktree || job.stage !== 'update-base' || !job.pr) throw Error('Cannot check this base update');
    await clearOwnership(delivery, job);
    const login = await engine.agents.quota?.account(execute, store.project.repo, store.clock.now());
    if (!login) throw Error('The active subscription is unavailable');
    const read = () => expiredRefusal(delivery, job, intent.worker, login);
    const {binding, lane, claim, originalStop, transcript} = read();
    const check = () => {
        if (fenced() || read().binding !== binding) throw Error('Original quota evidence changed');
    };
    const remote = await publishedConflict(delivery, job, lane);
    const fingerprint = (target: typeof remote) => digest([store.project.id, store.project.repository, key, binding, target]);
    const proof = fingerprint(remote);
    const decision = {proof, claim, originalStop, transcript, ...remote};
    check();
    if (intent.decision === 'restart') {
        if (proof !== intent.proof) throw Error('The approved stop, subscription or target changed');
        if (fingerprint(await publishedConflict(delivery, job, lane)) !== proof)
            throw Error('The approved conflict changed during verification');
    }
    const saved = await salvageWorktree(execute, {worktree:job.worktree, branch:job.branch, accepted:job.head,
        ref:'refs/office/salvage/' + job.id + '/' + intent.worker, unchangedOnly:true}, check);
    check();
    if (intent.decision === 'preview') return {queued:false, ...decision, head:job.head, pr:job.pr};
    await clearOwnership(delivery, job);
    return store.transaction(() => {
        check();
        (job.writerRestarts ??= []).push({workId:intent.worker, stage:job.stage, accepted:job.head, ...saved,
            at:store.clock.now().toISOString(), quotaDecision:decision});
        delete job.writerRestartReadError;
        delete job.stop;
        job.status = 'queued';
        job.detail = 'Operator approved one restart of the expired quota refusal. Return the original stopped card before the base update.';
        store.emit('writer-restarted', job.key + ': ' + job.detail, 'developer', job.key);
        return {queued:true, ...decision};
    });
}
