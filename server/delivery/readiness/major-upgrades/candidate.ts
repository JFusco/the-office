import { digest } from '../../../store/readback-evidence';
import { deliveryInputSha256 } from '../../../github/delivery-inputs';
import { majorBranch, majorTurn } from '../../intake/dependency-bots/major-lane';
import { adoptionFor } from '../../repairs/bot-redo/ledger';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

const oid = (sha: unknown): sha is string => typeof sha === 'string' && /^[a-f0-9]{40}$/.test(sha);

export function needsMajorReview(delivery: GitHubDelivery, job: TicketJob, pr?: any) {
    return majorBranch(job.branch) || majorBranch(pr?.head?.ref) ||
        !!delivery.store.state.coordination?.adoptions?.some(a => a.pr === job.pr && a.majorBranch) ||
        job.steps.some(step => step.major);
}

/** A saved major never falls through to ordinary or green-only merge when the live identity changes. */
export function majorOwner(delivery: GitHubDelivery, job: TicketJob, pr: any, bot: string | null) {
    if (!needsMajorReview(delivery, job, pr)) return;
    const { store, jobs } = delivery, record = adoptionFor(store, job);
    if (bot !== 'pin-courier' || !record || record.bot !== bot || !majorBranch(record.majorBranch) ||
        record.majorBranch !== pr.head.ref || job.branch && job.branch !== record.majorBranch ||
        !majorTurn(store.state.coordination!.adoptions!, jobs, job.pr))
        throw Error('Major upgrade needs its original Pin Courier adoption and the previous verified closeout');
    return record;
}

export type Candidate = Awaited<ReturnType<typeof majorCandidate>>;

/** GitHub's historical pull base alone cannot prove what would land on the target now. */
export async function majorCandidate(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const { store } = delivery, { repository, target } = store.project;
    const head = job.head, after = pr.merge_commit_sha;
    if (pr.number !== job.pr || pr.state !== 'open' || pr.draft !== false || pr.merged_at || pr.mergeable !== true ||
        !oid(head) || head !== pr.head.sha || !oid(after) || pr.base.ref !== target || pr.head.repo?.full_name !== repository)
        throw Error('Major upgrade needs a mergeable, exact candidate');
    const issue = await delivery.api('issues/' + job.key.slice(3));
    const merge = await delivery.api('git/commits/' + after);
    const base = (await delivery.api('commits/' + encodeURIComponent(target))).sha;
    const owner = majorOwner(delivery, job, pr, 'pin-courier');
    if (!owner || issue.state !== 'open' || issue.pull_request || !issue.updated_at || 'GH-' + issue.number !== job.key ||
        !oid(base) || merge.sha !== after || merge.parents?.length !== 2 ||
        merge.parents[0].sha !== base || merge.parents[1].sha !== head || job.head !== head)
        throw Error('Major upgrade target, linked issue or test merge changed');
    const candidate = digest([repository, target, job.id, job.key, job.pr, owner.id, owner.majorBranch, head, base, after,
        issue.title, issue.body, pr.title, pr.body, deliveryInputSha256(store, job.key)]);
    return { candidate, base, after, head };
}
