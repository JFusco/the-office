import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import { currentAssignment } from '../../../workers/assignment-context';
import { quotaLinkedPR } from '../../attempts/quota/linked-pr';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { remoteRefs } from '../../publication/marker-publication';
import { isSha } from '../../publication/original-git';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { readReviewStopComment } from '../technical-review/stopped-card';
import { readGitHubValidationIssue } from '../validation/validation-provider-context';
import { originalCitation } from './original';

/** Establish current authority independently of the operation cited by the historical reviewer. */
async function currentCandidate(delivery: GitHubDelivery, job: TicketJob) {
    const { store, execute } = delivery, context = job.reviewContext!;
    const issue = await readGitHubValidationIssue(delivery, job.key);
    if (!Number.isFinite(Date.parse(context.issueUpdatedAt)))
        throw Error('The original issue revision is unavailable');
    const stopComment = job.stoppedCard?.phase === 'commented' ? await readReviewStopComment(delivery, job, issue) : undefined;
    if (stopComment === undefined && issue.issue.updated_at !== context.issueUpdatedAt)
        throw Error('Issue changed after the stopped review');
    const linked = await quotaLinkedPR(delivery, job);
    if (linked?.pr !== job.pr || linked.url !== job.prUrl || linked.head !== job.head || linked.branch !== job.branch)
        throw Error('The open issue, admitted owner and unique linked PR must still match');
    await verifyRepairCandidate(store.project, job, execute);
    const refs = await remoteRefs(execute, job, store.project.target);
    const pr = await delivery.verifyPR(job, true);
    if (refs.candidate !== job.head || !isSha(refs.target) || pr.state !== 'open' || pr.merged_at !== null ||
        pr.number !== job.pr || pr.html_url !== job.prUrl || pr.draft !== false || pr.head.sha !== job.head ||
        pr.head.ref !== job.branch || pr.head.repo?.full_name !== store.project.repository || !isSha(pr.base.sha) ||
        typeof pr.updated_at !== 'string' || !Number.isFinite(Date.parse(pr.updated_at)))
        throw Error('The published PR or target no longer matches the required candidate and branch');
    // Mergeability is computed asynchronously. Repository counters and synthetic
    // merge commits can change between reads without changing this review subject.
    const { number, html_url, state, draft, merged_at, updated_at, title, body, head, base } = pr;
    return { issue, stopComment, refs, pr: { number, html_url, state, draft, merged_at, updated_at, title, body,
        head: { sha: head.sha, ref: head.ref, repository: head.repo.full_name, id: head.repo.id },
        base: { sha: base.sha, ref: base.ref, repository: base.repo.full_name, id: base.repo.id },
    } };
}

export function completedReviewCitation(store: Store, key: string, reviewer: string) {
    const state = store.state.coordination;
    const records = state?.jobs?.filter(job => job.key === key)
        .flatMap(job => job.steps?.flatMap(s => s.reviewCitation?.reviewer === reviewer ? [s.reviewCitation] : []) ?? []) ?? [];
    const [record] = records;
    if (!record) return;
    const requests = state?.requests?.filter(r => r.id === record.request) ?? [];
    const [request] = requests;
    if (records.length !== 1 || requests.length !== 1 || request.action !== 'reconcile-review' || request.key !== key ||
        request.head !== reviewer || request.lane !== 'delivery' || request.status !== 'completed')
        throw Error('The original reconciliation request is missing or changed');
    return request;
}

export async function reconcileReviewCitation(delivery: GitHubDelivery, job: TicketJob, reviewer: string) {
    const { store, sessionBridge } = delivery;
    const request = store.state.coordination?.requests?.find(r => r.id === currentAssignment()?.claim.work.id);
    if (!request || request.head !== reviewer) throw Error('The exact reviewer recovery request is required');
    const read = () => {
        if (!delivery.observableJobs().includes(job) || request.head !== reviewer)
            throw Error('Review recovery subject changed');
        return originalCitation(store, job, request);
    };
    const clear = () => {
        for (const key of [job.key, 'GH-' + job.pr]) {
            const owner = sessionBridge?.forProject(store, key, request.id);
            if (!owner?.fresh || !owner.complete || owner.ownership.status !== 'clear' ||
                owner.project !== store.project.id || owner.key !== key)
                throw Error('Complete fresh clear ownership is required on the original issue and PR');
        }
    };
    const before = read().binding;
    await sessionBridge?.refresh();
    clear();
    const candidate = await currentCandidate(delivery, job);
    await sessionBridge?.refresh();
    clear();
    if (!isDeepStrictEqual(await currentCandidate(delivery, job), candidate))
        throw Error('The current issue, comments, PR or published refs changed during recovery');
    const detail = 'Historical citation reconciled. The original verdict remains unaccepted. A fresh independent PR review is queued.';
    store.transition('pr-review-citation-reconciled', job.key + ': ' + detail, () => {
        const current = read();
        clear();
        if (current.binding !== before) throw Error('Review, settlement or request changed during read-back');
        const step = job.steps.at(-1)!, at = store.clock.now().toISOString();
        step.reviewCitation = { ...current, reviewer, request: request.id, at, original: structuredClone(step.result),
            stop: job.stop!, detail: job.detail };
        // Keep the old step index and all findings. Only the separate audit record contains the cited receipt.
        step.result = { ...step.result, outcome: 'blocked', summary: detail, receipts: [] };
        delete job.stop;
        delete job.reviewContext;
        delete job.reviewInputSha256;
        job.status = 'queued';
        job.detail = detail;
        request.status = 'completed';
        request.detail = detail;
    }, 'lead', job.key);
}
