import { z } from 'zod';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { issueAssignees } from '../../../github/identity/issue-assignees';
import { publishedClosingIssues } from '../../intake/closing-issues';
import { matchingOwner } from '../../intake/admitted-assignees';
import { deliveryAdmission } from '../../harness/delivery-admission';
import { isSha } from '../../publication/original-git';
import { publicationReadArgs } from '../../publication/read-command';
import type { ProviderRead, ReadGap } from '../workflow-audit/transport';

const repoName = z.string().regex(/^[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/);
const sha = z.string().regex(/^[a-f0-9]{40}$/);
const ref = z.object({ ref: z.string(), url: z.string(), object: z.object({ type: z.literal('commit'), sha }) });
const issue = z.object({
    number: z.number(), html_url: z.string(), state: z.enum(['open', 'closed']),
    assignees: z.unknown(), pull_request: z.unknown().optional(),
});
const pr = z.object({
    number: z.number(), html_url: z.string(), state: z.enum(['open', 'closed']), draft: z.boolean(),
    merged_at: z.string().nullable(), mergeable: z.boolean().nullable().optional(),
    head: z.object({ sha, ref: z.string(), repo: z.object({ full_name: z.string() }).nullable() }),
    base: z.object({ sha, ref: z.string(), repo: z.object({ full_name: z.string() }) }),
});
const relation = z.object({
    url: z.string(), base: sha, mergeBase: sha, tip: sha.nullable(), status: z.string(),
    ahead: z.number().int().nonnegative(), behind: z.number().int().nonnegative(),
    total: z.number().int().nonnegative(), returned: z.number().int().nonnegative(),
});
const linkPage = z.object({
    errors: z.array(z.unknown()).optional(),
    data: z.object({ repository: z.object({
        nameWithOwner: z.string(),
        pullRequest: z.object({
            number: z.number(), url: z.string(),
            closingIssuesReferences: z.object({
                nodes: z.array(z.object({ number: z.number(), url: z.string() })),
                pageInfo: z.object({ hasNextPage: z.boolean(), endCursor: z.string().nullable() }),
            }),
        }),
    }) }),
});
const linkFirst = z.object({ number: z.number(), url: z.string(), closingIssuesReferences: z.array(z.object({ url: z.string() })) });
const compareFields = '{url,base:.base_commit.sha,mergeBase:.merge_base_commit.sha,tip:.commits[-1].sha,status,ahead:.ahead_by,behind:.behind_by,total:.total_commits,returned:(.commits|length)}';
type Read = (argv: string[]) => Promise<ProviderRead<unknown>>;
type Observation = 'source' | 'target' | 'pr' | 'link' | 'ownership' | 'checkedTarget' | 'stopObject';
const unpagedCommitLimit = 250;
export type TargetRelationship = 'unchanged' | 'advanced' | 'non-descendant' | 'indeterminate';

const sameRepo = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

function resource(value: string, host: string, repository: string, suffix: string) {
    try {
        const url = new URL(value);
        const path = decodeURIComponent(url.pathname);
        const prefix = host === 'api.github.com' ? '/repos/' : '/';
        const base = prefix + repository;
        return url.protocol === 'https:' && url.host === host && !url.username && !url.password && !url.search && !url.hash &&
            path.startsWith(prefix) && sameRepo(path.slice(prefix.length, base.length), repository) && path.slice(base.length) === '/' + suffix;
    } catch {
        return false;
    }
}

export function registeredPull(repository: string, job: TicketJob) {
    const prefix = 'https://github.com/', suffix = '/pull/' + job.pr;
    if (typeof job.prUrl !== 'string' || !job.prUrl.startsWith(prefix) || !job.prUrl.endsWith(suffix)) return false;
    const savedRepo = job.prUrl.slice(prefix.length, -suffix.length);
    return repoName.safeParse(savedRepo).success && sameRepo(savedRepo, repository);
}

export function canonicalProvider(store: Store, job: TicketJob, repository: string, read: Read) {
    const number = Number(job.key.slice(3));
    const target = store.project.target;
    const valid = repoName.safeParse(repository).success && !repository.split('/').some(part => part === '.' || part === '..') &&
        repository === store.project.repository;
    const branch = job.branch;
    const gaps: Partial<Record<Observation, ReadGap>> = {};
    async function observe(observation: Observation, argv: string[]) {
        const result = await read(argv);
        if ('reason' in result) {
            gaps[observation] ??= result.reason;
            return null;
        }
        return result.value;
    }
    const get = (observation: Observation, path: string, select?: string) => valid
        ? observe(observation, ['api', '--hostname', 'github.com', '--method', 'GET', 'repos/' + repository + '/' + path, ...(select ? ['--jq', select] : [])])
        : null;
    const matches = (url: string, suffix: string) => resource(url, 'github.com', repository, suffix);

    async function exactRef(observation: 'source' | 'target', branch: string) {
        if (!branch || branch.split('/').some(part => !part || part === '.' || part === '..')) return null;
        const result = ref.safeParse(await get(observation, 'git/ref/heads/' + encodeURIComponent(branch)));
        return result.success && result.data.ref === 'refs/heads/' + branch &&
            resource(result.data.url, 'api.github.com', repository, 'git/refs/heads/' + branch)
            ? result.data.object.sha : null;
    }

    async function pull() {
        if (!registeredPull(repository, job)) return null;
        const result = pr.safeParse(await get('pr', 'pulls/' + job.pr));
        if (!result.success || result.data.number !== job.pr || !matches(result.data.html_url, 'pull/' + job.pr)) return null;
        const p = result.data;
        return {
            fields: {
                head: p.head.sha, base: p.base.sha, state: p.merged_at ? 'merged' : p.state, draft: p.draft,
                sourceBound: p.head.repo !== null && p.head.ref === branch && sameRepo(p.head.repo.full_name, repository),
                targetBound: p.base.ref === target && sameRepo(p.base.repo.full_name, repository),
            },
            snapshotConflict: p.mergeable == null ? null : !p.mergeable,
        };
    }

    async function ownership() {
        const result = issue.safeParse(await get('ownership', 'issues/' + number));
        if (!result.success || result.data.number !== number || result.data.pull_request ||
            !matches(result.data.html_url, 'issues/' + number)) return null;
        const owners = issueAssignees(result.data.assignees);
        const admitted = deliveryAdmission(store, job);
        if (!owners || !admitted) return null;
        return result.data.state === 'open' && matchingOwner(job, result.data.assignees) ? 'matching' : 'changed';
    }

    async function linked() {
        if (!valid || !registeredPull(repository, job)) return null;
        const first = publicationReadArgs(repository, 'issue-links', job.pr);
        first[first.indexOf('--repo') + 1] = 'github.com/' + repository;
        first[first.indexOf('--json') + 1] += ',number,url';
        const initial = await read(first);
        const result = linkFirst.safeParse('value' in initial ? initial.value : null);
        if (result.success && result.data.number === job.pr && matches(result.data.url, 'pull/' + job.pr) &&
            result.data.closingIssuesReferences.some(link => matches(link.url, 'issues/' + number))) return true;

        const pages = z.array(linkPage).safeParse(await observe('link', [
            ...publicationReadArgs(repository, 'issue-links-pages', job.pr), '--hostname', 'github.com',
        ]));
        if (!pages.success) {
            if ('reason' in initial) gaps.link ??= initial.reason;
            return null;
        }
        try {
            const normalized = pages.data.map(page => {
                const node = page.data.repository, p = node.pullRequest;
                if (!sameRepo(node.nameWithOwner, repository) || !matches(p.url, 'pull/' + job.pr)) throw new Error('Unbound page');
                node.nameWithOwner = repository;
                p.url = 'https://github.com/' + repository + '/pull/' + job.pr;
                for (const link of p.closingIssuesReferences.nodes) {
                    if (matches(link.url, 'issues/' + link.number)) link.url = 'https://github.com/' + repository + '/issues/' + link.number;
                }
                return page;
            });
            return publishedClosingIssues(normalized, repository, job.pr).has('https://github.com/' + repository + '/issues/' + number);
        } catch {
            return null;
        }
    }

    async function compare(observation: 'checkedTarget' | 'stopObject', base: string | undefined, tip: string | null): Promise<TargetRelationship> {
        if (!isSha(base) || !isSha(tip)) return 'indeterminate';
        if (base === tip) return 'unchanged';
        const path = 'compare/' + base + '...' + tip;
        const result = relation.safeParse(await get(observation, path, compareFields));
        if (!result.success || !resource(result.data.url, 'api.github.com', repository, path) || result.data.base !== base)
            return 'indeterminate';
        const r = result.data;
        if (r.status === 'behind' && r.ahead === 0 && r.behind > 0 && r.mergeBase === tip &&
            r.total === 0 && r.returned === 0 && r.tip === null) return 'non-descendant';
        if (r.ahead === 0 || r.total !== r.ahead || r.returned !== Math.min(r.total, unpagedCommitLimit) || r.tip !== tip) return 'indeterminate';
        if (r.status === 'ahead' && r.behind === 0 && r.mergeBase === base) return 'advanced';
        if (r.status === 'diverged' && r.behind > 0 && r.mergeBase !== base && r.mergeBase !== tip) return 'non-descendant';
        return 'indeterminate';
    }

    return {
        async readPass() {
            const [source, tip, remotePR, link, owner] = await Promise.all([
                exactRef('source', branch), exactRef('target', target), pull(), linked(), ownership(),
            ]);
            return { source, tip, remotePR, link, owner };
        },
        compare, gaps,
    };
}
