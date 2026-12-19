import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import { projectById } from '../../../server/office/projects';
import { verifyFailedCatalog, type FailedCatalog } from '../../../server/operations/failed-native-provider';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';

const page = <T>(...nodes: T[]) => ({ nodes, totalCount: nodes.length, pageInfo: { hasNextPage: false } });
const refusal = 'Failed native catalog evidence is incomplete or changed';

function fixture() {
    const root = mkdtempSync(join(realpathSync(tmpdir()), 'catalog-read-'));
    const project = { ...structuredClone(projectById('brain')), repo: root }, board = project.githubProject!;
    const store = new Store(':memory:', project, root);
    onTestFinished(() => { store.close(); rmSync(root, { force: true, recursive: true }); });
    const worktree = join(root, '.state/nightly/worktrees/97a2d982-fb61-4cbb-b27c-512398aa9c96-62');
    mkdirSync(worktree, { recursive: true });
    const url = 'https://github.com/' + project.repository + '/issues/62';
    const expected: FailedCatalog = { issue: 62, branch: 'codex/62-refresh', worktree, baseSha: 'a'.repeat(40),
        card: 'PVTI_fixture123', title: 'Refresh catalog', body: 'Check coverage.\n',
        comments: [{ url: url + '#issuecomment-120', body: 'Starting.\n' }, { url: url + '#issuecomment-142', body: 'Blocked.\n' }] };
    const author = { __typename: 'User', login: OPERATOR_LOGIN };
    const card = { id: expected.card, isArchived: false, fieldValueByName: { name: 'In progress' },
        project: { number: board.number, owner: { login: board.owner }, url: board.url } };
    const issue = { number: expected.issue, url, title: expected.title, body: expected.body, state: 'OPEN', author,
        assignees: page({ login: author.login }), labels: page({ name: 'documentation' }), projectItems: page(card),
        comments: page(...expected.comments.map(c => ({ ...c, isMinimized: false, author: { ...author } }))),
        closedByPullRequestsReferences: page<{ number: number }>() };
    const repository = { nameWithOwner: project.repository, ref: null as null | { id: string },
        pullRequests: page<{ number: number }>(), issue };
    const graph = { data: { repository }, errors: [] as unknown[] };
    const ref = 'refs/heads/' + expected.branch;
    const git = { listing: 'worktree ' + root + '\0HEAD ' + expected.baseSha + '\0branch refs/heads/main\0\0' +
        'worktree ' + worktree + '\0HEAD ' + expected.baseSha + '\0branch ' + ref + '\0\0',
        root: worktree, ref, head: expected.baseSha, status: '', after: '' };
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        expect(options?.readOnly).toBe(true);
        expect(options?.timeout).toBeLessThanOrEqual(30000);
        if (program === 'gh') {
            expect(args).toEqual(['api', 'graphql', '--hostname', 'github.com', '--input', '-']);
            expect(options?.cwd).toBe(root);
            const { query, variables } = JSON.parse(options!.input!);
            expect(query).toMatch(/^query\(/);
            expect(query).not.toContain('mutation');
            expect(query).toContain('states:[OPEN,CLOSED,MERGED]');
            expect(query).toContain('includeClosedPrs:true');
            expect(query).toContain('nodes { url body isMinimized author { __typename login } }');
            expect(variables).toEqual({ owner: OPERATOR_LOGIN, repo: project.repository.split('/')[1], issue: 62, branch: expected.branch, ref });
            git.status = git.after;
            return JSON.stringify(graph);
        }
        expect(program).toBe('git');
        expect(args.slice(0, 3)).toEqual(['--no-optional-locks', '-c', 'core.fsmonitor=false']);
        expect(options?.cwd).toBe(args[3] === 'worktree' ? root : worktree);
        switch (args.slice(3).join(' ')) {
            case 'worktree list --porcelain -z': return git.listing;
            case 'rev-parse --show-toplevel': return git.root + '\n';
            case 'symbolic-ref --quiet HEAD': return git.ref + '\n';
            case 'rev-parse --verify HEAD': return git.head + '\n';
            case 'status --porcelain=v1 -z --untracked-files=all --ignore-submodules=none': return git.status;
            default: throw Error('Unexpected command');
        }
    });
    return { expected, graph, repository, issue, card, git, execute, project,
        check: () => verifyFailedCatalog(store, expected, execute) };
}

test('a single bounded provider read between clean checkout checks produces a stable digest', async () => {
    const f = fixture();
    const proof = await f.check();
    expect(proof).toMatch(/^[a-f0-9]{64}$/);
    expect(f.execute.mock.calls.map(([program]) => program)).toEqual([...Array(5).fill('git'), 'gh', ...Array(5).fill('git')]);
    expect(await f.check()).toBe(proof);
    f.expected.body = f.issue.body = 'Other verified text';
    expect(await f.check()).not.toBe(proof);
});

test('missing or competing registration, a replaced checkout, or local drift always holds', async () => {
    const f = fixture();
    for (const change of [{ listing: '' }, { listing: f.git.listing + f.git.listing }, { listing: f.git.listing.slice(0, -1) },
        { listing: f.git.listing.replace('branch ' + f.git.ref, 'detached') }, { root: f.project.repo }, { ref: 'refs/heads/main' },
        { head: 'b'.repeat(40) }, { status: '?? new\0' }, { after: ' M modified\0' }]) {
        const original = { ...f.git };
        Object.assign(f.git, change);
        await expect(f.check()).rejects.toThrow(refusal);
        Object.assign(f.git, original);
    }
    expect(f.execute.mock.calls.filter(([program]) => program === 'gh')).toHaveLength(1);
    rmSync(f.expected.worktree, { recursive: true });
    symlinkSync(f.project.repo, f.expected.worktree);
    await expect(f.check()).rejects.toThrow(refusal);
});

test('foreign targets, duplicate comments and invalid branch identities fail before any command', async () => {
    const f = fixture();
    for (const change of [{ worktree: f.project.repo }, { branch: 'codex/63-other' }, { branch: 'codex/62-../other' },
        { comments: [f.expected.comments[0], f.expected.comments[0]] }, { comments: [] }, { card: '' }]) {
        const original = { ...f.expected };
        Object.assign(f.expected, change);
        await expect(f.check()).rejects.toThrow(refusal);
        Object.assign(f.expected, original);
    }
    f.project.repository = 'other/repo';
    await expect(f.check()).rejects.toThrow(refusal);
    expect(f.execute).not.toHaveBeenCalled();
});

test('every provider identity, complete connection and absence must be positively verified', async () => {
    const { check, repository, issue, card, graph } = fixture();
    const [first, second] = issue.comments.nodes;
    const pull = page({ number: 99 });
    for (const [target, changes] of [
        [graph, [{ errors: [{ message: 'partial' }] }]],
        [repository, [{ nameWithOwner: 'elsewhere/repo' }, { ref: undefined }, { ref: { id: 'branch' } }, { pullRequests: pull }]],
        [repository.pullRequests, [{ totalCount: 1 }, { pageInfo: { hasNextPage: true } }]],
        [issue, [{ number: 7 }, { state: 'CLOSED' }, { title: 'changed' }, { body: issue.body.trim() }, { url: 'wrong' },
            { labels: page({ name: 'bug' }) }, { assignees: page({ login: 'other' }) }, { closedByPullRequestsReferences: pull },
            { comments: page(second, first) }, { comments: page(first, second, first) }, { projectItems: page() }]],
        [issue.author, [{ login: 'other' }, { __typename: 'Bot' }]],
        [issue.comments, [{ pageInfo: { hasNextPage: true } }, { totalCount: 3 }]],
        [first, [{ url: second.url }, { body: 'changed' }, { isMinimized: true }, { isMinimized: undefined }]],
        [second, [{ isMinimized: true }, { isMinimized: undefined }]], [second.author, [{ login: 'other' }]],
        [card, [{ id: 'other' }, { isArchived: true }, { fieldValueByName: { name: 'Done' } }]],
        [card.project, [{ number: 0 }, { owner: { login: 'other' } }, { url: 'wrong' }]],
    ] as const) for (const patch of changes) {
        const previous = { ...target };
        Object.assign(target, patch);
        await expect(check()).rejects.toThrow(refusal);
        Object.assign(target, previous);
    }
    await expect(check()).resolves.toMatch(/^[a-f0-9]{64}$/);
});

test('a failed command never returns provider diagnostics or an absence proof', async () => {
    const f = fixture();
    f.execute.mockRejectedValueOnce(Error('private diagnostic'));
    await expect(f.check()).rejects.toEqual(Error(refusal));
});
