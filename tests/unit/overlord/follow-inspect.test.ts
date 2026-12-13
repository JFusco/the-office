import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { publicationEvidence } from '../../../server/overlord/automated-publication';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import { authorizeRepair } from '../../../server/overlord/authorize-repair';
import { branchQualityFixture } from './branch-quality-fixture';
import { repairAction } from '../../../server/overlord/repair-action';
import { followAction } from '../../../server/overlord/follow-action';
import { inspectRepair } from '../../../server/overlord/follow-inspect';
import type { Follow } from '../../../server/overlord/follow-repair';
import { database, project } from '../../../server/overlord/read-checkpoint';
import { digest } from '../../../server/overlord/repair-case';
import { reviewedRepair } from '../../../server/overlord/reviewed-repair';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';
import { APP as bot } from '../github/identity/support/route-fixture';
import { recordedRoutes } from './follow-routes-fixture';
import { admission, fixing, proof } from './repair-fixture';

vi.mock('../../../server/overlord/automated-publication', () => ({ publicationEvidence: vi.fn() }));

function fixture(stage: 'new' | 'issue' | 'ready' | 'merged' = 'new') {
    const a = stage === 'new' ? admission() : fixing(), { incident, claim, source } = a;
    const { candidate, review, branch, tree, head } = proof(a);
    const data = mkdtempSync(join(tmpdir(), 'office-inspect-')), dir = join(data, 'overlord');
    mkdirSync(dir, { mode: 0o700 });
    const store = new Store(database(dir), project, dir, { now: () => a.now, monotonic: () => 0 });
    onTestFinished(() => { store.close(); rmSync(data, { recursive: true, force: true }); vi.resetAllMocks(); });
    const row: Follow = { id: incident.id, key: claim, source, stage: 'diagnose', verified: {}, reason: '',
        policy: digest('policy'), instance: 'fixture' };
    const user = { id: bot.botId, login: bot.botLogin }, repo = { id: bot.repositoryId, full_name: project.repository };
    const labels = ['bug', 'area:ui'].map(name => ({ name })), merged = stage === 'merged', commit = '9'.repeat(40);
    const issue = { number: 38, state: merged ? 'closed' : 'open', title: row.id, body: claim, labels, user };
    const pull = { number: 58, title: 'fix(ui): restore display', created_at: '2026-11-24T00:00:00Z',
        body: '## Checklist\n- [x] `pnpm run verify:ci` passes.', state: merged ? 'closed' : 'open', user, head: { ref: branch, sha: head, repo }, base: { ref: 'main', repo },
        merged, merged_by: user, merge_commit_sha: commit, draft: false, mergeable_state: 'clean' };
    const revision = { sha: commit, commit: { tree: { sha: tree } }, parents: [{ sha: source }, { sha: head }] };
    const open: unknown[][] = [[]], refs: unknown[][] = [[]], pulls: unknown[][] = [[]];
    const intent = (kind: string, input: object) => digest([claim, kind, input]);
    if (stage !== 'new') {
        row.stage = 'prepare'; row.issue = issue.number;
        row.verified.issue = intent('issue', { claim, labels: ['area:ui', 'bug'] });
        if (!merged) open[0].push(issue);
    }
    if (stage === 'ready' || merged) {
        row.pr = pull.number; row.candidate = candidate; row.review = review; row.stage = 'deliver';
        row.verified.push = intent('push', { branch, head });
        row.verified.draft = intent('draft', { issue: issue.number, branch, head });
        row.verified.ready = intent('ready', { pr: row.pr, head });
        if (merged) row.verified.merge = intent('merge', { pr: row.pr, ...reviewedRepair(candidate, review, claim, source, branch)! });
        refs[0].push({ name: branch, commit: { sha: head } });
        pulls[0].push(pull);
    }
    const linked = { number: pull.number, state: merged ? 'MERGED' : 'OPEN', headRefName: branch, headRefOid: head,
        repository: { databaseId: repo.id } };
    const links = { nodes: row.pr ? [linked] : [], totalCount: row.pr ? 1 : 0, pageInfo: { hasNextPage: false } };
    const graphIssue = { number: issue.number, state: merged ? 'CLOSED' : 'OPEN', closedByPullRequestsReferences: links };
    const graphRepository = { databaseId: repo.id, issue: graphIssue };
    const graph: Record<string, unknown> = { data: { repository: graphRepository } };
    const editedAt = '2026-11-24T00:01:00Z';
    const createdAt = '2026-11-24T00:00:00Z';
    const edit = { id: 'quality-edit', createdAt: editedAt, editedAt, deletedAt: null as string | null,
        editor: { login: OPERATOR_LOGIN, id: 'operator-node', __typename: 'User' } as
            { login: string; id: string; __typename?: string; databaseId?: number } | null };
    const history = { number: pull.number, url: 'https://github.com/' + project.repository + '/pull/' + pull.number,
        state: 'OPEN', baseRefName: 'main', headRefName: branch, headRefOid: head, title: 'fix(ui): restore display',
        body: pull.body, createdAt, lastEditedAt: editedAt, includesCreatedEdit: true,
        userContentEdits: { totalCount: 2, nodes: [edit, { ...edit, id: 'original', editedAt: createdAt,
            editor: { login: bot.botLogin.replace(/\[bot\]$/, ''), id: 'app-node', __typename: 'Bot', databaseId: bot.botId } }],
            pageInfo: { hasNextPage: false } } };
    const pages: Record<string, unknown> = {
        '': repo, 'git/ref/heads/main': { ref: 'refs/heads/main', object: { type: 'commit', sha: merged ? commit : source } },
        'labels?per_page=100': [labels], 'issues?state=open&per_page=100': open, 'branches?per_page=100': refs,
        'issues/38': issue, 'pulls/58': pull, ['commits/' + commit]: revision,
        ['pulls?state=all&per_page=100&head=' + encodeURIComponent(project.repository.split('/')[0] + ':' + branch)]: pulls,
    };
    const read = vi.fn(async () => structuredClone(incident));
    const current = vi.fn(() => true);
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        expect(program).toBe('gh');
        expect(options?.readOnly).toBe(true);
        expect(args[0]).toBe('api');
        if (args[1] === 'graphql') {
            const [owner, name] = project.repository.split('/');
            if (args[2] === '--input') {
                expect(args.slice(2)).toEqual(['--input', '-']);
                const { query, variables } = JSON.parse(options!.input!);
                expect(query).toContain('userContentEdits');
                expect(query).toContain('__typename ... on Bot{databaseId}');
                expect(variables).toEqual({ owner, name, number: pull.number });
                return JSON.stringify({ data: { repository: { nameWithOwner: project.repository, pullRequest: history } } });
            }
            expect(args.slice(2)).toEqual(['-f', expect.stringContaining('closedByPullRequestsReferences'), '-f', 'owner=' + owner,
                '-f', 'name=' + name, '-F', 'number=' + issue.number]);
            return JSON.stringify(graph);
        }
        const prefix = 'repos/' + project.repository;
        expect(args[1].startsWith(prefix)).toBe(true);
        const path = args[1].slice(prefix.length).replace(/^\//, '');
        expect(Object.hasOwn(pages, path)).toBe(true);
        expect(args.slice(2)).toEqual(Array.isArray(pages[path]) ? ['--paginate', '--slurp'] : []);
        return JSON.stringify(pages[path]);
    });
    const evidence = { base: source, branch, testedCommit: 'd'.repeat(40), testedTree: tree };
    vi.mocked(publicationEvidence).mockResolvedValue(evidence);
    const input: Parameters<typeof inspectRepair>[0] = { data, dir, row, store, bot, current, incident: read,
        policy: { version: 1, mode: 'diagnose', repo: dir, checks: '/fixture', sha256: digest('checks'), executables: {},
            repositoryId: bot.repositoryId, hook: digest('hook') } };
    return { row, pages, read, current, execute, open, refs, pulls, pull, revision, incident, issue, branch, evidence, input,
        graph, graphRepository, graphIssue, links, linked, store, history, edit, routes: () => recordedRoutes(store, data, input.policy.hook),
        owner: (data: unknown) => writeFileSync(join(dir, 'owners.json'), JSON.stringify(data), { mode: 0o600 }),
        inspect: () => inspectRepair(input, execute) };
}

test.each([['new', 'issue'], ['issue', 'reproduce'], ['ready', 'merge'], ['merged', 'bind']] as const)(
    'authorizes only the next step from %s with read-only evidence', async (state, next) => {
        const f = fixture(state), routes = f.routes();
        routes.all();
        const result = await f.inspect();
        expect(result?.claim).toBe(f.row.key);
        expect(result?.publication).toEqual(new Set(['issue', 'push', 'draft', 'ready', 'merge']));
        expect(routes.token).not.toHaveBeenCalled();
        expect(authorizeRepair(result!).step).toBe(next);
        expect(f.read).toHaveBeenCalledTimes(2);
        expect(publicationEvidence).toHaveBeenCalledTimes(state === 'ready' ? 1 : 0);
    });

test('only verified, current activations qualify, including at the end of a long inspection', async () => {
    const f = fixture(), routes = f.routes();
    routes.promote('issue');
    const partial = (await f.inspect())!;
    expect(partial.publication).toEqual(new Set(['issue']));
    expect(authorizeRepair(partial)).toEqual({ step: 'wait', reason: 'App route unavailable' });
    for (const kind of ['push', 'draft', 'ready', 'merge'] as const) routes.promote(kind);
    expect(authorizeRepair((await f.inspect())!).step).toBe('issue');
    f.read.mockResolvedValueOnce(f.incident).mockImplementationOnce(async () => {
        routes.revoke('merge');
        return f.incident;
    });
    const revoked = (await f.inspect())!;
    expect(revoked.publication.has('merge')).toBe(false);
    expect(authorizeRepair(revoked).step).toBe('wait');
    expect(routes.token).not.toHaveBeenCalled();
});

test('a corrupted trial under an active marker prevents delivery', async () => {
    const f = fixture('ready'), routes = f.routes();
    routes.all();
    const proof = f.store.getEffect('trial-draft')!;
    proof.qualification!.actor.id = 123;
    f.store.putEffect(proof);
    const result = (await f.inspect())!;
    expect(result.publication.has('draft')).toBe(false);
    expect(authorizeRepair(result).step).toBe('wait');
    expect(routes.token).not.toHaveBeenCalled();
});

test.each(['pause', 'owner', 'mention', 'competing-branch', 'decision', 'revision', 'changed-case'])('defers to %s', async fault => {
    const f = fixture();
    if (fault === 'pause') f.current.mockReturnValue(false);
    if (fault === 'owner') f.owner({ [f.row.id]: 'owner' });
    if (fault === 'mention') {
        f.open[0].push(...Array.from({ length: 100 }, (_, n) => ({ title: 'Other work', body: null, number: n + 100 })));
        f.open.push([{ title: 'Other work', body: f.incident.fingerprint, number: 11 }]);
    }
    if (fault === 'competing-branch') f.refs[0].push({ name: f.branch, commit: { sha: 'f'.repeat(40) } });
    if (fault === 'decision') f.current.mockReturnValueOnce(true).mockReturnValue(false);
    if (fault === 'revision') f.read.mockResolvedValueOnce(f.incident).mockResolvedValue({ ...f.incident, revision: f.incident.revision + 1 });
    if (fault === 'changed-case') f.row.key = digest('other');
    expect(await f.inspect()).toBeNull();
    if (fault === 'pause' || fault === 'changed-case') expect(f.execute).not.toHaveBeenCalled();
});

test('a missing page is not an empty ownership result', async () => {
    const f = fixture();
    f.pages['issues?state=open&per_page=100'] = [];
    await expect(f.inspect()).rejects.toThrow();
    f.pages['issues?state=open&per_page=100'] = [[], []];
    await expect(f.inspect()).rejects.toThrow();
});
test('invalid owner data or a new owner during inspection stops admission', async () => {
    const f = fixture();
    f.owner([]);
    await expect(f.inspect()).rejects.toThrow();
    expect(f.execute).not.toHaveBeenCalled();
    f.owner({});
    f.read.mockResolvedValueOnce(f.incident).mockImplementation(async () => {
        f.owner({ [f.row.id]: 'reviewer' });
        return f.incident;
    });
    expect(await f.inspect()).toBeNull();
});
test('a same-revision replacement cannot inherit this case', async () => {
    const f = fixture();
    f.read.mockResolvedValueOnce(f.incident).mockResolvedValue({ ...f.incident, id: 'inc-0123456789abcdef' });
    expect(await f.inspect()).toBeNull();
});

test.each(['same revision', 'revision race'])('reports an expired repair only after a stable Office read with %s', async change => {
    const f = fixture('issue'), caseDrift = f.input.caseDrift = vi.fn();
    f.incident.repair!.startedAt = '2000-01-01T00:00:00Z';
    if (change === 'revision race')
        f.read.mockResolvedValueOnce(f.incident).mockResolvedValue({ ...f.incident, revision: f.incident.revision + 1 });
    expect(await f.inspect()).toBeNull();
    expect(f.execute).not.toHaveBeenCalled();
    if (change === 'same revision') expect(caseDrift).toHaveBeenCalledExactlyOnceWith('changed or expired repair');
    else expect(caseDrift).not.toHaveBeenCalled();
});
test('a second matching PR or missing publication receipt cannot authorize a merge', async () => {
    const f = fixture('ready');
    f.routes().all();
    f.pulls[0].push({ number: 100 });
    expect(await f.inspect()).toBeNull();
    f.pulls[0].pop();
    vi.mocked(publicationEvidence).mockResolvedValue({});
    expect(authorizeRepair((await f.inspect())!).step).toBe('wait');
});

test.each(['issue', 'ready'] as const)('a competing closing PR without incident markers blocks %s', async stage => {
    const f = fixture(stage);
    f.open[0].push({ number: 63, title: 'Another approach', body: 'Closes #38', pull_request: {} });
    f.links.nodes = [{ ...f.linked, number: 63, headRefName: 'unrelated', headRefOid: 'e'.repeat(40) }];
    f.links.totalCount = 1;
    expect(await f.inspect()).toBeNull();
    expect(publicationEvidence).not.toHaveBeenCalled();
});

test.each(['errors', 'issue', 'repository', 'missing', 'truncated', 'count', 'unlinked', 'foreign', 'branch', 'head', 'state'])(
    'incomplete or conflicting closing PR evidence blocks admission for %s', async fault => {
        const f = fixture('ready');
        if (fault === 'errors') f.graph.errors = [{ message: 'partial response' }];
        if (fault === 'issue') f.graphIssue.number++;
        if (fault === 'repository') f.graphRepository.databaseId++;
        if (fault === 'missing') Reflect.deleteProperty(f.graphIssue, 'closedByPullRequestsReferences');
        if (fault === 'truncated') f.links.pageInfo.hasNextPage = true;
        if (fault === 'count') f.links.totalCount++;
        if (fault === 'unlinked') { f.links.nodes = []; f.links.totalCount = 0; }
        if (fault === 'foreign') f.linked.repository.databaseId++;
        if (fault === 'branch') f.linked.headRefName = 'other';
        if (fault === 'head') f.linked.headRefOid = 'e'.repeat(40);
        if (fault === 'state') f.linked.state = 'CLOSED';
        expect(await f.inspect()).toBeNull();
        expect(publicationEvidence).not.toHaveBeenCalled();
    });

test.each([{ testedCommit: undefined }, { testedCommit: 'unknown' }, { testedCommit: 'b'.repeat(40) },
    { testedTree: undefined }, { testedTree: 'f'.repeat(40) }])('never substitute a reviewed tree for missing CI proof %j', async patch => {
    const f = fixture('ready');
    f.routes().all();
    vi.mocked(publicationEvidence).mockResolvedValue({ ...f.evidence, ...patch });
    const result = await f.inspect();
    expect(result?.checks).toBeUndefined();
    expect(authorizeRepair(result!).step).toBe('wait');
});

test.each(['actor', 'head', 'base', 'tree', 'parents', 'unverified'])('rejects the wrong merge %s', async fault => {
    const f = fixture('merged');
    if (fault === 'actor') f.pull.merged_by = { ...f.pull.user, id: 10 };
    if (fault === 'head') f.pull.head.sha = 'd'.repeat(40);
    if (fault === 'base') f.pull.base.ref = 'other';
    if (fault === 'tree') f.revision.commit.tree.sha = 'f'.repeat(40);
    if (fault === 'parents') f.revision.parents.reverse();
    if (fault === 'unverified') delete f.row.verified.merge;
    await expect(f.inspect()).rejects.toThrow();
});

test('a green run still waits for the CI checklist and its confirmation cannot substitute for tested code', async () => {
    const f = fixture('ready');
    f.routes().all();
    const checked = f.pull.body;
    f.pull.body = '## Checklist\n- [ ] `pnpm run verify:ci` passes. Pending hosted PR Quality.';
    expect(authorizeRepair((await f.inspect())!)).toMatchObject({ step: 'wait', reason: expect.stringContaining('checklist') });
    f.pull.body = checked;
    expect(authorizeRepair((await f.inspect())!).step).toBe('merge');
    vi.mocked(publicationEvidence).mockResolvedValue({});
    expect(authorizeRepair((await f.inspect())!).step).toBe('wait');
});

test('matches the GraphQL creator to the exact REST bot and the confirmation to a User', async () => {
    const f = fixture('ready');
    f.routes().all();
    const original = f.history.userContentEdits.nodes[1];
    const actor = original.editor!;
    const step = async () => authorizeRepair((await f.inspect())!).step;
    expect(await step()).toBe('merge');
    actor.databaseId = bot.botId + 1;
    expect(await step()).toBe('wait');
    actor.databaseId = bot.botId;
    actor.login = 'different-app';
    expect(await step()).toBe('wait');
    actor.login = bot.botLogin;
    actor.__typename = 'User';
    expect(await step()).toBe('wait');
    original.editor = null;
    expect(await step()).toBe('wait');
});

test('accepts an omitted creation edit only when the history flag agrees', async () => {
    const f = fixture('ready');
    f.routes().all();
    const { userContentEdits } = f.history;
    f.history.includesCreatedEdit = false;
    expect(authorizeRepair((await f.inspect())!)).toMatchObject({ step: 'wait', reason: expect.stringContaining('checklist') });
    userContentEdits.nodes = [f.edit];
    userContentEdits.totalCount = 1;
    expect(authorizeRepair((await f.inspect())!).step).toBe('merge');
});

test.each([
    ['blank Bot node ID', 1, ' \t '],
    ['blank User node ID', 0, ' \t '],
    ['shared Bot and User node ID', 0, 'app-node'],
] as const)('rejects a %s', async (_fault, editorIndex, id) => {
    const f = fixture('ready');
    f.routes().all();
    f.history.userContentEdits.nodes[editorIndex].editor!.id = id;
    expect(authorizeRepair((await f.inspect())!)).toMatchObject({ step: 'wait', reason: expect.stringContaining('checklist') });
});

test('requires the same User node ID across operator edits', async () => {
    const f = fixture('ready');
    f.routes().all();
    const at = '2026-11-24T00:00:30Z';
    const earlier = { ...f.edit, id: 'earlier-edit', createdAt: at, editedAt: at, editor: { ...f.edit.editor! } };
    f.history.userContentEdits.nodes.push(earlier);
    f.history.userContentEdits.totalCount++;
    expect(authorizeRepair((await f.inspect())!).step).toBe('merge');
    earlier.editor.id = 'other-user-node';
    expect(authorizeRepair((await f.inspect())!)).toMatchObject({ step: 'wait', reason: expect.stringContaining('checklist') });
});

test.each(['Bot', undefined])('rejects an operator login with actor type %s', async type => {
    const f = fixture('ready');
    f.routes().all();
    f.edit.editor!.__typename = type;
    expect(authorizeRepair((await f.inspect())!).step).toBe('wait');
});

test.each(['different editor', 'missing editor', 'ambiguous edit', 'wrong PR', 'wrong head', 'wrong body', 'earlier foreign edit'])(
    'green Quality does not authorize a merge with %s', async fault => {
        const f = fixture('ready');
        f.routes().all();
        if (fault === 'different editor') f.edit.editor!.login = 'someone-else';
        if (fault === 'missing editor') f.edit.editor = null;
        if (fault === 'wrong PR') f.history.number++;
        if (fault === 'wrong head') f.history.headRefOid = 'e'.repeat(40);
        if (fault === 'wrong body') f.history.body += '\nDifferent';
        if (fault === 'ambiguous edit' || fault === 'earlier foreign edit') {
            const at = fault === 'ambiguous edit' ? f.edit.editedAt : '2026-11-24T00:00:30Z';
            f.history.userContentEdits.totalCount++;
            f.history.userContentEdits.nodes.push({ ...f.edit, id: 'other-edit', createdAt: at, editedAt: at,
                editor: { login: 'someone-else', id: 'other-node' } });
        }
        expect(authorizeRepair((await f.inspect())!)).toMatchObject({ step: 'wait', reason: expect.stringContaining('checklist') });
    });

test.each(['issue', 'push', 'draft', 'ready', 'merge'] as const)('a merged fix cannot bind after %s activation is revoked', async kind => {
    const f = fixture('merged'), routes = f.routes();
    routes.all();
    expect(authorizeRepair((await f.inspect())!).step).toBe('bind');
    routes.revoke(kind);
    expect(authorizeRepair((await f.inspect())!)).toEqual({ step: 'wait', reason: 'App route unavailable' });
    expect(routes.token).not.toHaveBeenCalled();
});

function automatic() {
    const f = fixture('ready'), { input, store, row, branch, history, pull } = f;
    const { head, tree } = row.candidate!, source = row.source;
    input.policy.mode = 'deliver';
    input.policy.checklist = 'branch-quality';
    f.routes().all();
    const remote = branchQualityFixture({ head, tree, source, branch });
    Object.assign(f.pages, remote.data);
    const create = (kind: 'draft' | 'push') => {
        const action = followAction(row, kind, { issueLabels: [], branchGate: { proof: remote.proof } });
        const { operation, target, payload, route } = repairAction(action);
        const id = row.verified[kind]!;
        const { dispatchedAt, observedAt } = kind === 'push' ? remote.pushWindow :
            { dispatchedAt: '2026-11-20T12:00:10.250Z', observedAt: '2026-11-20T12:00:11.000Z' };
        const record = kind === 'push' ? project.repository + ':' + branch + '@' + head :
            'https://github.com/' + project.repository + '/pull/' + row.pr;
        return { operation, id, target, payload, status: 'verified', authorization: 'office-repair', dispatchedAt, verifiedAt: observedAt,
            work: { projectId: store.project.id, kind: 'reconciliation', id: row.key },
            expectedState: { source, before: { kind, repositoryId: bot.repositoryId, base: source, absent: true,
                ...(kind === 'draft' ? { head } : {}) }, ...(kind === 'push' ? { pushHook: input.policy.hook } : {}) },
            writer: { ...bot, login: bot.botLogin, operation: route.operation, principal: 'app', projectId: store.project.id, repository: project.repository },
            receipt: { record }, qualification: { record, target, transition: kind === 'push' ? 'push:' + head : kind,
                observedAt, actor: { login: bot.botLogin, id: bot.botId } } };
    };
    const push = create('push'), draft = create('draft');
    const original = store.getEffect.bind(store);
    vi.spyOn(store, 'getEffect').mockImplementation(id => id === push.id ? push as never : id === draft.id ? draft as never : original(id));
    if (draft.payload.kind !== 'draft') throw Error('Missing draft');
    Object.assign(pull, { title: draft.payload.title, body: draft.payload.body, created_at: '2026-11-20T12:00:10Z' });
    Object.assign(history, { title: pull.title, body: pull.body, createdAt: pull.created_at, lastEditedAt: null, includesCreatedEdit: false,
        userContentEdits: { totalCount: 0, nodes: [], pageInfo: { hasNextPage: false } } });
    function beforeDraft() {
        delete row.pr; delete row.verified.draft; delete row.verified.ready;
        f.pulls[0] = []; f.links.nodes = []; f.links.totalCount = 0;
    }
    function beforeReady() { pull.draft = true; delete row.verified.ready; }
    return { ...f, remote, push, draft, beforeDraft, beforeReady };
}

test('before draft creation branch CI must cover the precise reviewed change and a verified App push', async () => {
    const f = automatic();
    f.beforeDraft();
    const a = (await f.inspect())!;
    expect(authorizeRepair(a).step).toBe('draft');
    const draft = followAction(f.row, 'draft', a);
    expect(draft).toEqual(f.draft.payload);
    expect(f.pull.body).toContain('/actions/runs/87/attempts/2');
    expect(f.pull.body).not.toContain('Pending hosted');
    f.remote.jobs[1].conclusion = 'skipped';
    expect(authorizeRepair((await f.inspect())!).step).toBe('wait');
    f.remote.jobs[1].conclusion = 'success';
    f.push.writer.login = 'someone-else';
    expect(authorizeRepair((await f.inspect())!).step).toBe('wait');
});

test.each([
    [{ status: 'in_progress', conclusion: null }, 'Waiting for full repair branch Quality at the reviewed head.'],
    [{ conclusion: 'failure' }, 'Repair branch Quality did not complete successfully. Inspect the latest run.'],
    [{ triggering_actor: { type: 'User', id: 1, login: 'operator' } },
        'Repair branch Quality is not from the Office App at the reviewed head. Inspect the push and run actor.'],
] as const)('branch Quality status %j explains why draft publication waits', async (patch, reason) => {
    const f = automatic();
    f.beforeDraft();
    Object.assign(f.remote.run, patch);
    expect(authorizeRepair((await f.inspect())!)).toEqual({ step: 'wait', reason });
});

test.each(['ready', 'merge'] as const)('conflicting REST descriptions refuse %s with unchanged GraphQL history', async step => {
    const f = automatic();
    if (step === 'ready') f.beforeReady();
    const decide = async () => authorizeRepair((await f.inspect())!).step;
    expect(await decide()).toBe(step);
    const title = f.pull.title;
    f.pull.title += ' changed';
    expect(await decide()).toBe('wait');
    f.pull.title = title;
    f.pull.body += '\n- An extra checklist item.';
    expect(f.pull.body).toContain('- [x] `pnpm run verify:ci` passes.');
    expect(await decide()).toBe('wait');
});

test.each(['push', 'draft'] as const)('an invalid original %s receipt prevents the next publication', async kind => {
    const f = automatic();
    if (kind === 'push') f.beforeDraft();
    const effect = f[kind], { qualification, dispatchedAt, verifiedAt } = effect;
    const next = async () => authorizeRepair((await f.inspect())!).step;
    expect(await next()).toBe(kind === 'push' ? 'draft' : 'merge');
    for (const bad of [undefined, { ...qualification, actor: { ...qualification.actor, id: bot.botId + 1 } },
        { ...qualification, target: 'other' }, { ...qualification, transition: 'other' }]) {
        Object.assign(effect, { qualification: bad });
        expect(await next()).toBe('wait');
    }
    effect.qualification = qualification;
    effect.dispatchedAt = 'sent';
    expect(await next()).toBe('wait');
    effect.dispatchedAt = dispatchedAt;
    effect.verifiedAt = 'verified';
    expect(await next()).toBe('wait');
    effect.verifiedAt = dispatchedAt;
    expect(await next()).toBe('wait');
    effect.verifiedAt = verifiedAt;
    expect(await next()).toBe(kind === 'push' ? 'draft' : 'merge');
});

test('a draft must agree across live reads and have been created after the branch push', async () => {
    const f = automatic();
    f.beforeReady();
    const next = async () => authorizeRepair((await f.inspect())!).step;
    expect(await next()).toBe('ready');
    f.history.createdAt = '2026-11-20T12:00:11Z';
    expect(await next()).toBe('wait');
    f.history.createdAt = f.pull.created_at = '2026-11-20T12:00:02Z';
    f.draft.dispatchedAt = '2026-11-20T12:00:02.250Z';
    f.draft.qualification.observedAt = '2026-11-20T12:00:02.750Z';
    expect(await next()).toBe('wait');
});

test.each(['original', 'edited', 'reverted', 'new-attempt', 'different-source', 'missing-merge-result', 'changed-draft'])(
    'the original branch proof and full merge result must still match with %s', async condition => {
        const f = automatic();
        if (condition === 'edited') f.history.body = f.pull.body += ' added';
        if (condition === 'reverted') f.history.lastEditedAt = f.edit.editedAt;
        if (condition === 'new-attempt') f.remote.run.run_attempt++;
        if (condition === 'different-source') f.remote.commit.parents[0].sha = 'f'.repeat(40);
        if (condition === 'missing-merge-result') f.evidence.testedTree = 'f'.repeat(40);
        if (condition === 'changed-draft') f.draft.receipt.record += '1';
        const result = (await f.inspect())!;
        expect(authorizeRepair(result).step).toBe(condition === 'original' ? 'merge' : 'wait');
    });
