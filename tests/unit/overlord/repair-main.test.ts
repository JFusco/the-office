import { mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import type { Follow } from '../../../server/overlord/follow-repair';
import { generatedUpdates } from '../../../server/overlord/generated-updates';
import { repairMain } from '../../../server/overlord/repair-main';
import { repo, TrialGitHub, web } from '../../../server/overlord/trial-github';
import { OPERATOR_LOGIN } from '../../../server/github/identity/office-authors';
import type { command } from '../../../server/workers/process';
import { APP } from '../github/identity/support/route-fixture';
import { repairTipFixture } from '../release/repair-tip-fixture';
import { fixture } from './fixture';

function setup(wikiCommittedAt?: number) {
    const cwd = realpathSync(fixture().dir);
    mkdirSync(join(cwd, '.git'));
    const git = repairTipFixture();
    const root = { merge: git.merge, pr: 100, head: git.plan.head, branch: 'codex/12-repair-012345abcdef' };
    const wiki = git.add(root.merge, 101, 100, { committedAt: wikiCommittedAt });
    const map = git.add(wiki.merge, 102, undefined, { base: root.merge });
    const second = git.add(map.merge, 103, 102);
    const updates = [wiki, map, second];
    const row = { merge: root.merge, pr: root.pr, candidate: { head: root.head, branch: root.branch } } as Follow;
    const same = { id: APP.repositoryId, full_name: repo, fork: false };
    const actor = { id: 10, login: OPERATOR_LOGIN, type: 'User' };
    const commits = [root.merge, wiki.merge, map.merge, second.merge];
    const api: Record<string, any> = {};
    const opened = '2026-12-13T05:53:50Z', completed = '2026-12-13T05:54:00Z';
    const key = (sha: string) => 'actions/runs?head_sha=' + sha + '&per_page=100';
    let counter = 1;
    function run(head: string, branch: string, workflow: string, event = 'pull_request') {
        const page = (api[key(head)] ??= { total_count: 0, workflow_runs: [] });
        page.total_count++;
        const producer = workflow === 'wiki-sync' || workflow === 'graphify-refresh';
        page.workflow_runs.push({ id: ++counter, run_number: counter, run_attempt: 1, head_sha: head, head_branch: branch,
            event, path: '.github/workflows/' + workflow + '.yml', status: 'completed', conclusion: 'success',
            repository: same, head_repository: same, pull_requests: [],
            created_at: producer ? '2026-12-13T05:53:00Z' : '2026-12-13T05:55:00Z',
            updated_at: producer ? completed : '2026-12-13T05:56:00Z' });
    }
    for (const { pr, head, branch } of [root, ...updates])
        api['commits/' + head + '/pulls?per_page=100'] = [{ number: pr, state: 'closed', merged_at: '2026-12-13T05:57:00Z',
            base: { ref: 'main', repo: same }, head: { ref: branch, sha: head, repo: same } }];
    run(root.head, root.branch, 'wiki-sync');
    run(root.merge, 'main', 'graphify-refresh', 'push');
    run(map.head, map.branch, 'wiki-sync');
    for (const [i, update] of updates.entries()) {
        const { pr, head, branch, merge } = update;
        api['pulls/' + pr] = { number: pr, state: 'closed', merged: true, merge_commit_sha: merge,
            base: { sha: commits[i], ref: 'main', repo: same }, head: { sha: head, ref: branch, repo: same },
            user: actor, merged_by: actor, created_at: opened,
            body: i === 1 ? 'Automated Graphify refresh from merged Office source. The graph report identifies the source revision.' :
                'Automated, reviewable wiki reconciliation for merged PR #' + (pr - 1) + '.' };
        api['commits/' + merge] = { sha: merge, commit: { verification: { verified: true, reason: 'valid' } },
            author: actor, committer: { login: 'web-flow' }, parents: [{ sha: commits[i] }, { sha: head }] };
        for (const file of ['commitlint', 'quality', 'wiki-check']) run(head, branch, file);
    }
    const main = second.merge;
    const state = { main, fetched: main, origin: web, current: true };
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        if (program !== 'git' || options?.cwd !== cwd) throw Error('Unexpected command');
        if (args[0] === 'fetch') return '';
        if (options.readOnly !== true) throw Error('Write refused');
        if (args[0] === 'remote') return state.origin;
        if (args[0] === 'branch') return root.branch;
        if (args[0] === 'status') return '';
        if (args[0] === 'rev-parse' && args[1] === 'HEAD') return root.head;
        if (args[0] === 'rev-parse' && args[2]?.startsWith('FETCH_HEAD')) return state.fetched;
        return git.execute(program, args, { ...options, cwd: git.repo });
    });
    const github = new TrialGitHub({} as never, APP, cwd, execute);
    vi.spyOn(github, 'get').mockImplementation(async path => api[path]);
    vi.spyOn(github, 'branchHead').mockImplementation(async () => state.main);
    return { row, github, updates, root, state, api, key, wiki, map, execute,
        allowed: () => repairMain(github, row, main, () => state.current) };
}

test('the same generated-only chain must pass Git, provider and final tip read-back', async () => {
    const f = setup();
    await expect(generatedUpdates(f.github, f.root, f.updates)).resolves.toBeUndefined();
    expect(await f.allowed()).toBe(true);
    expect(f.row.merge).toBe(f.root.merge);
    expect(f.execute.mock.calls.filter(([, args]) => args[0] === 'fetch')).toHaveLength(1);
});

test('successful PR checks cannot qualify a head committed after its producer finished', async () => {
    const f = setup(Date.parse('2026-12-13T05:54:01Z'));
    expect(await f.allowed()).toBe(false);
    expect(f.github.get).toHaveBeenCalledWith(f.key(f.root.head));
});

test.each(['operator', 'signature', 'fork', 'missing producer', 'failed gate', 'partial', 'another PR', 'ambiguous PR', 'rerun', 'moved ref', 'origin', 'new fetch', 'pause'])(
    'a generated update cannot authorize deployment after %s drift', async fault => {
        const f = setup();
        if (fault === 'operator') f.api['pulls/101'].merged_by = { ...f.api['pulls/101'].user, login: 'other' };
        if (fault === 'signature') f.api['commits/' + f.wiki.merge].commit.verification.verified = false;
        if (fault === 'fork') f.api['pulls/102'].head.repo = { id: 1, full_name: 'fork/office' };
        if (fault === 'missing producer') delete f.api[f.key(f.root.head)];
        if (fault === 'failed gate') f.api[f.key(f.wiki.head)].workflow_runs[1].conclusion = 'failure';
        if (fault === 'another PR') f.api[f.key(f.wiki.head)].workflow_runs[0].pull_requests = [{ number: 102 }];
        if (fault === 'ambiguous PR') f.api['commits/' + f.root.head + '/pulls?per_page=100'].push({ number: 104 });
        if (fault === 'rerun') f.api[f.key(f.map.head)].workflow_runs[1].run_attempt = 2;
        if (fault === 'partial') f.api[f.key(f.map.head)].total_count++;
        if (fault === 'moved ref') f.state.main = 'e'.repeat(40);
        if (fault === 'origin') f.state.origin = 'https://example.org/elsewhere';
        if (fault === 'new fetch') f.state.fetched = f.root.merge;
        if (fault === 'pause') f.state.current = false;
        expect(await f.allowed()).toBe(false);
    });
