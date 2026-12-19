import { ok as requireProof } from 'node:assert/strict';
import { realpathSync } from 'node:fs';
import { basename, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { canonicalDigest } from '../github/identity/route-entry';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import { dailyCheckpointRoute } from '../office/daily-checkpoint-route';
import { projectById } from '../office/projects';
import type { Store } from '../store/store';
import { command } from '../workers/process';

const positive = (id: unknown): id is number => Number.isSafeInteger(id) && Number(id) > 0;
const sha = (s: unknown): s is string => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);

export interface FailedCatalog {
    issue: number; branch: string; baseSha: string; worktree: string; card: string;
    title: string; body: string; comments: { url: string; body: string }[];
}

const query = `query($owner:String!, $repo:String!, $issue:Int!, $branch:String!, $ref:String!) {
  repository(owner:$owner, name:$repo) {
    nameWithOwner ref(qualifiedName:$ref) { id }
    pullRequests(first:1, headRefName:$branch, states:[OPEN,CLOSED,MERGED]) { totalCount pageInfo { hasNextPage } nodes { number } }
    issue(number:$issue) {
      number url state title body author { __typename login }
      assignees(first:2) { totalCount pageInfo { hasNextPage } nodes { login } }
      labels(first:2) { totalCount pageInfo { hasNextPage } nodes { name } }
      comments(first:3) { totalCount pageInfo { hasNextPage } nodes { url body isMinimized author { __typename login } } }
      closedByPullRequestsReferences(first:1, includeClosedPrs:true) { totalCount pageInfo { hasNextPage } nodes { number } }
      projectItems(first:20, includeArchived:true) { totalCount pageInfo { hasNextPage } nodes {
        id isArchived project { number url owner { ...on User { login } ...on Organization { login } } }
        fieldValueByName(name:"Status") { ...on ProjectV2ItemFieldSingleSelectValue { name } }
      } }
    }
  }
}`;

const page = (...nodes: unknown[]) => ({ totalCount: nodes.length, pageInfo: { hasNextPage: false }, nodes });

/** Both the registration in the primary repository and the checkout itself must still identify the failed attempt. */
async function checkout(execute: typeof command, root: string, { branch, baseSha, worktree }: FailedCatalog) {
    const git = async (cwd: string, ...args: string[]) => {
        const result = await execute('git', ['--no-optional-locks', '-c', 'core.fsmonitor=false', ...args], {
            cwd, readOnly: true, timeout: 15000, env: { GIT_NO_LAZY_FETCH: '1' },
            envRemove: ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE', 'GIT_OBJECT_DIRECTORY'],
        });
        requireProof(Buffer.byteLength(result) <= 1024 * 1024);
        return result;
    };
    requireProof(realpathSync(worktree) === worktree);
    const listing = await git(root, 'worktree', 'list', '--porcelain', '-z');
    const path = 'worktree ' + worktree, ref = 'branch refs/heads/' + branch;
    requireProof(listing.endsWith('\0\0'));
    const entries = listing.split('\0\0').map(item => item.split('\0')).filter(lines => lines.includes(path) || lines.includes(ref));
    requireProof(isDeepStrictEqual(entries, [[path, 'HEAD ' + baseSha, ref]]) &&
        (await git(worktree, 'rev-parse', '--show-toplevel')).trimEnd() === worktree &&
        (await git(worktree, 'symbolic-ref', '--quiet', 'HEAD')).trimEnd() === 'refs/heads/' + branch &&
        (await git(worktree, 'rev-parse', '--verify', 'HEAD')).trimEnd() === baseSha &&
        await git(worktree, 'status', '--porcelain=v1', '-z', '--untracked-files=all', '--ignore-submodules=none') === '');
    return { worktree, branch, head: baseSha, clean: true };
}

/** Current provider state is corroboration for a failed run. It cannot establish historical command completion. */
export async function verifyFailedCatalog(store: Store, expected: FailedCatalog, execute: typeof command = command): Promise<string> {
    try {
        const project = store.project, configured = projectById(project.id), board = project.githubProject;
        requireProof(project.provider === 'github' && dailyCheckpointRoute(project) === 'brain' && board &&
            project.repository === configured.repository && project.target === configured.target &&
            isDeepStrictEqual(board, configured.githubProject));
        const input = structuredClone(expected);
        const { issue, branch, baseSha, worktree, title, body, card, comments } = input;
        const directory = basename(worktree), suffix = '-' + issue;
        requireProof(positive(issue) && sha(baseSha) && /^codex\/[1-9]\d*-[a-z][a-z0-9-]{0,48}$/.test(branch) &&
            branch.startsWith('codex/' + issue + '-') && directory.endsWith(suffix) &&
            z.string().uuid().safeParse(directory.slice(0, -suffix.length)).success &&
            worktree === join(project.repo, '.state/nightly/worktrees', directory));
        const [owner, repo] = project.repository.split('/'), url = 'https://github.com/' + project.repository + '/issues/' + issue;
        const author = { __typename: 'User', login: OPERATOR_LOGIN };
        requireProof(owner === OPERATOR_LOGIN && title.trim() && body.trim() && /^PVTI_[A-Za-z0-9_-]+$/.test(card) &&
            comments.length === 2 && comments[0].url !== comments[1].url && comments.every(c =>
                c.body.trim() && c.url.startsWith(url + '#issuecomment-') && /^[1-9]\d*$/.test(c.url.slice((url + '#issuecomment-').length))));
        const variables = { owner, repo, issue, branch, ref: 'refs/heads/' + branch };
        return await withWriteCredential(operatorRollbackCredential(), async () => {
            const local = await checkout(execute, project.repo, input);
            const raw = await execute('gh', ['api', 'graphql', '--hostname', 'github.com', '--input', '-'], {
                cwd: project.repo, input: JSON.stringify({ query, variables }), readOnly: true, timeout: 30000, probeGitHubQuota: false,
            });
            requireProof(Buffer.byteLength(raw) <= 1024 * 1024);
            const graph = JSON.parse(raw), repository = graph.data?.repository;
            requireProof((graph.errors === undefined || isDeepStrictEqual(graph.errors, [])) && isDeepStrictEqual(repository, {
                nameWithOwner: project.repository, ref: null, pullRequests: page(),
                issue: { number: issue, url, state: 'OPEN', title, body, author, assignees: page({ login: OPERATOR_LOGIN }),
                    labels: page({ name: 'documentation' }),
                    comments: page(...comments.map(c => ({ url: c.url, body: c.body, isMinimized: false, author }))),
                    closedByPullRequestsReferences: page(), projectItems: page({ id: card, isArchived: false,
                        project: { number: board.number, url: board.url, owner: { login: board.owner } },
                        fieldValueByName: { name: 'In progress' } }) },
            }));
            requireProof(isDeepStrictEqual(local, await checkout(execute, project.repo, input)));
            return canonicalDigest({ local, variables, repository });
        });
    } catch { throw Error('Failed native catalog evidence is incomplete or changed'); }
}
