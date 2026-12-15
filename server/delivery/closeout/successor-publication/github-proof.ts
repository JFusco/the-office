import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { PublisherRecoveryRequest } from '../../../../src/contracts/publisher-recovery';
import { projectPolicy } from '../../../office/project-policy';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const time = z.iso.datetime();
const file = z.object({ filename: z.string(), previous_filename: z.string().optional() });
const workflow = '.github/workflows/release.yml';
const run = z.object({
    id: z.int().positive(), workflow_id: z.int().positive(), head_sha: sha,
    head_branch: z.string(), path: z.string(), event: z.string(), status: z.string(),
    conclusion: z.string().nullable(), run_attempt: z.int().positive(), run_started_at: time, updated_at: time,
    repository: z.object({ full_name: z.string() }), head_repository: z.object({ full_name: z.string() }),
});
const runs = z.object({ total_count: z.int().nonnegative().max(100), workflow_runs: z.array(run).max(100) });
const safeComparison = (file: string) => file === 'scripts/wiki/graph/data/graph.json' ||
    /^wiki\/(?:[\w.-]+\/)*[\w.-]+\.md$/.test(file) && !file.includes('..');

export async function verifySuccessorRun(delivery: GitHubDelivery, job: TicketJob, request: PublisherRecoveryRequest) {
    const { store } = delivery, { repository, target } = store.project;
    if (projectPolicy(store.project).npmPublisher !== 'push' || !job.mergeCommit)
        throw new Error('Successor publication recovery requires the configured push publisher and original merge');
    const pr = await delivery.verifyPR(job, true);
    if (pr.state !== 'closed' || !pr.merged_at || pr.head?.sha !== job.head || pr.merge_commit_sha !== job.mergeCommit)
        throw new Error('The merged PR no longer matches the original delivery');
    const bind = (data: unknown, id: number, attempt: number, conclusion: string) => {
        const exact = run.parse(data);
        if (exact.id !== id || exact.run_attempt !== attempt || exact.conclusion !== conclusion ||
            exact.status !== 'completed' || exact.path !== workflow || exact.event !== 'push' ||
            exact.head_branch !== target || exact.repository.full_name !== repository || exact.head_repository.full_name !== repository)
            throw new Error('Exact publisher workflow and attempt could not be verified');
        return exact;
    };
    const inventory = runs.parse(await delivery.api('actions/runs?head_sha=' + job.mergeCommit + '&per_page=100'));
    if (inventory.total_count !== inventory.workflow_runs.length || new Set(inventory.workflow_runs.map(r => r.id)).size !== inventory.total_count ||
        inventory.workflow_runs.some(r => r.head_sha !== job.mergeCommit || r.head_branch !== target ||
            r.repository.full_name !== repository || r.status !== 'completed' ||
            (r.id !== request.failedRun && !['success', 'neutral', 'skipped'].includes(r.conclusion || ''))) ||
        !inventory.workflow_runs.some(r => r.id === request.failedRun) ||
        !inventory.workflow_runs.some(r => r.path === '.github/workflows/quality.yml' && r.event === 'push' && r.conclusion === 'success'))
        throw new Error('Unrelated original merge checks are incomplete or did not pass');
    const failed = bind(inventory.workflow_runs.find(r => r.id === request.failedRun), request.failedRun, request.failedAttempt, 'failure');
    if (!isDeepStrictEqual(bind(await delivery.api('actions/runs/' + failed.id + '/attempts/' + failed.run_attempt),
        failed.id, failed.run_attempt, 'failure'), failed))
        throw new Error('Original release attempt evidence changed');
    const successor = bind(await delivery.api('actions/runs/' + request.successorRun), request.successorRun, request.successorAttempt, 'success');
    if (successor.workflow_id !== failed.workflow_id || successor.head_sha === job.mergeCommit || successor.run_started_at <= failed.run_started_at ||
        !isDeepStrictEqual(bind(await delivery.api('actions/runs/' + successor.id + '/attempts/' + successor.run_attempt),
            successor.id, successor.run_attempt, 'success'), successor))
        throw new Error('The claimed successor is unrelated or its attempt changed');
    const compare = z.object({ status: z.literal('ahead'), ahead_by: z.int().positive().max(30),
        total_commits: z.int().positive(), merge_base_commit: z.object({ sha }),
        commits: z.array(z.object({ sha })), files: z.array(file).max(299) }).parse(
        await delivery.api('compare/' + job.mergeCommit + '...' + successor.head_sha));
    if (compare.merge_base_commit.sha !== job.mergeCommit || compare.commits.at(-1)?.sha !== successor.head_sha ||
        compare.commits.length !== compare.ahead_by || compare.ahead_by !== compare.total_commits ||
        compare.files.some(item => !safeComparison(item.filename) || item.previous_filename && !safeComparison(item.previous_filename)))
        throw new Error('The successor contains changes outside the verified wiki reconciliation');
    return successor;
}

export async function verifySuccessorTag(delivery: GitHubDelivery, version: string, source: string, startedAt: string, completedAt: string) {
    const tag = 'v' + version, repo = 'https://github.com/' + delivery.store.project.repository;
    const object = z.object({ type: z.enum(['tag', 'commit']), sha });
    const ref = z.object({ ref: z.literal('refs/tags/' + tag), object }).parse(await delivery.api('git/ref/tags/' + tag));
    const target = ref.object.type === 'tag' ? z.object({ tag: z.literal(tag), object }).parse(
        await delivery.api('git/tags/' + ref.object.sha)).object : ref.object;
    const releaseUrl = repo + '/releases/tag/' + tag;
    const release = z.object({ tag_name: z.literal(tag), draft: z.literal(false), prerelease: z.literal(false),
        published_at: time, html_url: z.literal(releaseUrl) }).parse(await delivery.api('releases/tags/' + tag));
    if (target.type !== 'commit' || release.published_at < startedAt || release.published_at > completedAt)
        throw new Error('The release is not bound to the successor run window and commit');
    const releaseCommit = z.object({ sha: z.literal(target.sha), parents: z.array(z.object({ sha: z.literal(source) })).length(1),
        commit: z.object({ message: z.string() }), files: z.array(file).max(5) }).parse(await delivery.api('commits/' + target.sha));
    if (releaseCommit.commit.message.split('\n')[0] !== 'chore(release): ' + version + ' [skip ci]' ||
        !releaseCommit.files.some(item => item.filename === 'package.json') ||
        releaseCommit.files.some(item => item.previous_filename || item.filename !== 'package.json' && item.filename !== 'CHANGELOG.md'))
        throw new Error('The tag commit does not match an ordinary release of the successor source');
    const manifest = async (ref: string) => {
        const data = z.object({ encoding: z.literal('base64'), content: z.string().max(128 * 1024),
            path: z.literal('package.json') }).parse(await delivery.api('contents/package.json?ref=' + ref));
        return z.object({ name: z.string(), version: z.string() }).passthrough().parse(JSON.parse(Buffer.from(data.content, 'base64').toString()));
    };
    const before = await manifest(source), after = await manifest(target.sha);
    if (after.version !== version || !isDeepStrictEqual({ ...before, version }, after))
        throw new Error('The release manifest changed outside its version');
    return { name: after.name, commit: target.sha, release: releaseUrl };
}
