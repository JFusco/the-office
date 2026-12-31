import { isDeepStrictEqual } from 'node:util';
import { projectPolicy } from '../../office/project-policy';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { trackAdoptedReview } from './track-adopted-review';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

const oid = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);
type Target = NonNullable<TicketJob['reviewContext']>['publisherTarget'];

/** A known non-clean state may warrant a check wait, but cannot prove the target. */
export class PublisherTargetNotClean extends Error {}

function requireClean(pr: any) {
    if (pr.mergeable_state === 'clean') return;
    const reason = 'Advanced publisher target lacks a clean same-repository pull request';
    if (['blocked', 'unstable'].includes(pr.mergeable_state)) throw new PublisherTargetNotClean(reason);
    throw Error(reason);
}

export const TEST_MERGE_MISMATCH = 'GitHub test merge does not bind the live target and candidate';

async function proveAdvance(delivery: GitHubDelivery, base: string, tip: string) {
    const ancestry = await delivery.api('compare/' + base + '...' + tip);
    if (ancestry.status !== 'ahead' || ancestry.base_commit?.sha !== base || ancestry.merge_base_commit?.sha !== base ||
        !Number.isSafeInteger(ancestry.ahead_by) || ancestry.ahead_by < 1 || ancestry.behind_by !== 0)
        throw Error('Publisher target is not a proven advance from the PR base');
}

/** A stale parent may request a refresh only. It is never a publisher target. */
export async function stalePublisher(delivery: GitHubDelivery, job: TicketJob, pr: any, major = false) {
    if (pr.merged_at !== null || !pr.updated_at || !job.branch || job.branch === delivery.store.project.target) return;
    const result = await inspectTarget(delivery, job, pr, true, major);
    return result?.stale ? result : undefined;
}

export async function publisherTarget(delivery: GitHubDelivery, job: TicketJob, pr: any): Promise<Target> {
    const result = await inspectTarget(delivery, job, pr, false);
    if (result?.stale) throw Error(TEST_MERGE_MISMATCH);
    if (result) return { tip: result.tip, merge: result.merge };
}

/** The PR's recorded base can lag its test merge. Leave the historical base intact for diffs. */
async function inspectTarget(delivery: GitHubDelivery, job: TicketJob, pr: any, recovery: boolean, major = false) {
    const project = delivery.store.project;
    if (!(recovery && major) && !projectPolicy(project).npmPublisher || job.mergeAttempt || job.mergeCommit ||
        pr.state !== 'open' || pr.draft !== false || pr.mergeable !== true || pr.base?.ref !== project.target ||
        !oid(pr.base.sha) || !oid(pr.merge_commit_sha) || !oid(job.head) || job.head !== pr.head?.sha) return;
    const { repository, target } = project;
    const { number, merge_commit_sha: merge } = pr, base = pr.base.sha, head = job.head;
    const branch = 'commits/' + encodeURIComponent(target);
    const tip = (await delivery.api(branch)).sha;
    if (tip === base && !major) return;
    const url = 'https://github.com/' + repository + '/pull/' + number;
    const valid = (pull: any) => pull?.number === job.pr && pull.number === number && pull.html_url === url && job.prUrl === url &&
        pull.state === 'open' && pull.draft === false && pull.merged === false && pull.mergeable === true &&
        pull.merge_commit_sha === merge &&
        pull.head?.repo?.full_name === repository && pull.head.ref === job.branch && pull.head.sha === head &&
        pull.base?.repo?.full_name === repository && pull.base.ref === target && pull.base.sha === base &&
        pull.updated_at === pr.updated_at;
    if (!oid(tip) || !Number.isSafeInteger(number) || number < 1 || !valid(pr))
        throw Error('Advanced publisher target lacks a clean same-repository pull request');
    requireClean(pr);
    if (tip !== base) await proveAdvance(delivery, base, tip);
    const test = await delivery.api('git/commits/' + merge);
    const ref = await delivery.api('git/ref/pull/' + number + '/merge');
    if (test.sha !== merge || !Array.isArray(test.parents) || test.parents.length !== 2 ||
        test.parents[1]?.sha !== head || ref.ref !== 'refs/pull/' + number + '/merge' ||
        ref.object?.type !== 'commit' || ref.object.sha !== merge)
        throw Error(TEST_MERGE_MISMATCH);
    const previous = test.parents[0]?.sha, stale = previous !== tip;
    if (stale) {
        if (!recovery || !oid(previous) || previous === head || tip === head) throw Error(TEST_MERGE_MISMATCH);
        if (previous !== base) {
            // A major's test merge can predate even the PR base. The only authorized
            // action is refreshing it when both commits are proven ancestors of the live tip.
            if (!major) await proveAdvance(delivery, base, previous);
            await proveAdvance(delivery, previous, tip);
        }
    }
    const fresh = await delivery.api('pulls/' + number);
    if (!valid(fresh) || stale && (fresh.merged_at !== null || fresh.body !== pr.body || fresh.user?.id !== pr.user?.id) || (await delivery.api(branch)).sha !== tip || job.head !== head)
        throw Error('Publisher target changed during verification');
    requireClean(fresh);
    return { tip, merge, stale, previous };
}

export async function publisherReviewStart(delivery: GitHubDelivery, job: TicketJob) {
    const pr = await delivery.verifyPR(job);
    if (currentAttestedRecheck(job) && (pr.mergeable === false || pr.head.sha !== job.head))
        throw new Error('The exact operator-selected head changed or now conflicts with its target');
    trackAdoptedReview(delivery.store, delivery.jobs, job, pr);
    return { ...pr, publisherTarget: await publisherTarget(delivery, job, pr) };
}

/** Reprove the exact Lead input on each check, including the Effect preflight. */
export async function publisherBase(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const context = job.reviewContext, proof = context?.publisherTarget;
    if (!proof) return pr.base?.sha;
    if (!isDeepStrictEqual(proof, await publisherTarget(delivery, job, pr)))
        throw Error('Publisher target requires fresh Lead review');
    const review = job.steps.filter(s => s.stage === 'lead-pr').at(-1);
    if (job.reviewContext !== context || context.head !== job.head || context.head !== pr.head?.sha ||
        context.baseSha !== pr.base?.sha || context.target !== pr.base?.ref ||
        !review || job.steps[context.step] !== review || review.result.outcome !== 'passed' ||
        review.result.commit !== job.head || review.result.branch !== job.branch || review.result.prId !== job.pr)
        throw Error('Publisher target requires fresh Lead review');
    return proof.tip;
}
