import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { RepairAction } from './repair-action';
import { positive, repo, requireProof, type TrialGitHub, web } from './trial-github';

type Issue = Extract<RepairAction, { kind: 'issue' }>;
const prefix = web + '/issues/';

const query = `query($owner:String!, $name:String!, $endCursor:String) {
    repository(owner:$owner, name:$name) {
        databaseId
        issues(first:100, after:$endCursor, orderBy:{field:CREATED_AT, direction:ASC}) {
            totalCount pageInfo { hasNextPage endCursor } nodes { number title }
        }
    }
}`;
const page = z.object({
    totalCount: z.int().nonnegative(),
    pageInfo: z.object({ hasNextPage: z.boolean(), endCursor: z.string().nullable() }),
    nodes: z.array(z.object({ number: z.int().positive(), title: z.string() })).max(100),
});

/** Read only issue titles and numbers, including closed issues. Search indexing cannot establish absence. */
async function matches(github: TrialGitHub, action: Issue) {
    const [owner, name] = repo.split('/');
    const pages = await github.read('graphql', ['--paginate', '--slurp', '-f', 'query=' + query, '-f', 'owner=' + owner, '-f', 'name=' + name]);
    requireProof(Array.isArray(pages) && pages.length > 0);
    const numbers = new Set<number>(), found: number[] = [];
    let total: number | undefined;
    for (const [index, response] of pages.entries()) {
        const repository = response.data?.repository;
        requireProof(!response.errors?.length && repository?.databaseId === github.bot.repositoryId);
        const { totalCount, pageInfo, nodes } = page.parse(repository.issues);
        total ??= totalCount;
        requireProof(totalCount === total && pageInfo.hasNextPage === (index < pages.length - 1) &&
            (!pageInfo.hasNextPage || pageInfo.endCursor && nodes.length === 100));
        for (const item of nodes) {
            requireProof(!numbers.has(item.number));
            numbers.add(item.number);
            if (item.title === action.title) found.push(item.number);
        }
    }
    requireProof(numbers.size === total);
    return found;
}

export async function beforeIssue(github: TrialGitHub, action: Issue) {
    const labels = await github.pages('labels?per_page=100');
    requireProof(new Set(action.labels).size === action.labels.length && action.labels.some(name => name.startsWith('area:')) &&
        action.labels.some(name => !name.startsWith('area:')) &&
        action.labels.every(name => !name.includes(',') && labels.filter(row => row.name === name).length === 1));
    requireProof(!(await matches(github, action)).length);
    return { absent: true };
}

export async function createIssue(github: TrialGitHub, action: Issue) {
    const url = (await github.write('gh', ['issue', 'create', '--repo', repo, '--title', action.title, '--body-file', '-',
        ...action.labels.flatMap(label => ['--label', label])], action.body)).trim();
    requireProof(url.startsWith(prefix) && /^[1-9]\d*$/.test(url.slice(prefix.length)) && positive(Number(url.slice(prefix.length))));
    return url;
}

export async function readIssue(github: TrialGitHub, action: Issue, dispatchedAt: string) {
    const found = await matches(github, action);
    requireProof(found.length === 1);
    const issue = await github.get('issues/' + found[0]);
    requireProof(issue.number === found[0] && issue.html_url === prefix + found[0] && !issue.pull_request &&
        issue.state === 'open' && issue.title === action.title && issue.body === action.body &&
        Array.isArray(issue.labels) && isDeepStrictEqual(issue.labels.map((l: any) => l.name).sort(), [...action.labels].sort()));
    github.observed(issue.user, issue.created_at, dispatchedAt);
    return issue.html_url as string;
}
