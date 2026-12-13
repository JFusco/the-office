import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { currentPrincipal, currentWriteCredential } from '../../../server/github/identity/write-credential-scope';
import { pushHookChain } from '../../../server/github/identity/push-destination';
import type { InstallationTokens } from '../../../server/github/identity/installation-token';
import { database, project } from '../../../server/overlord/read-checkpoint';
import type { RepairAction } from '../../../server/overlord/repair-action';
import { appTrial } from '../../../server/overlord/app-trial';
import { trialProvider } from '../../../server/overlord/trial-provider';
import type { command } from '../../../server/workers/process';
import { Store } from '../../../server/store/store';

export const head = 'a'.repeat(40), base = 'b'.repeat(40), merged = 'c'.repeat(40), branch = 'codex/12-change';
export const integration = 'd'.repeat(40), tree = 'e'.repeat(40);
const title = 'fix(ui): preserve display', body = 'Reviewed\n\nCloses #12';
export const actions = {
    issue: { kind: 'issue', title, body, labels: ['area:ui', 'bug'] },
    push: { kind: 'push', branch, head, force: false },
    draft: { kind: 'draft', branch, base: 'main', head, draft: true, title, body },
    ready: { kind: 'ready', head, pr: 13, ready: true },
    merge: { kind: 'merge', head, pr: 13, method: 'merge' },
} satisfies Record<RepairAction['kind'], RepairAction>;

export const repo = project.repository, web = 'https://github.com/' + repo;
export const sent = '2026-11-26T12:00:00Z';
const clock = { now: () => new Date('2026-11-26T12:00:00.120Z'), monotonic: () => 42 };

export async function providerFixture(kind: RepairAction['kind'], candidate = branch) {
    const branch = candidate, ref = 'refs/heads/' + branch;
    const dir = mkdtempSync(join(tmpdir(), 'trial-checkpoint-'));
    const store = new Store(database(dir), project, dir, clock);
    onTestFinished(() => { store.close(); rmSync(dir, { force: true, recursive: true }); });
    const repository = { id: APP.repositoryId, full_name: repo };
    const actor = { login: APP.botLogin, id: APP.botId, type: 'Bot' };
    const issue = { number: 12, html_url: web + '/issues/12', title, body, state: 'open', user: actor, created_at: sent,
        labels: actions.issue.labels.map(name => ({ name })) };
    const pull = { number: 13, html_url: web + '/pull/13', title, body, user: actor, created_at: sent,
        auto_merge: null, head: { ref: branch, sha: head, repo: repository }, base: { ref: 'main', sha: base, repo: repository },
        state: 'open', draft: kind !== 'merge', merged: false, merged_at: sent, merged_by: actor, merge_commit_sha: merged,
        mergeable: true, mergeable_state: 'clean' };
    const runs = ['quality.yml', 'wiki-check.yml', 'commitlint.yml'].map((name, i) => ({
        id: i + 1, path: '.github/workflows/' + name, run_number: 2, run_attempt: 1, event: 'pull_request',
        head_sha: head, head_branch: branch, repository, head_repository: repository, pull_requests: [pull],
        status: 'completed', conclusion: 'success',
    }));
    const jobs = [['verification scope', 'build', 'unit tests (macOS)', 'quality'], ['check'], ['commitlint']]
        .map((names, i) => ({ total_count: names.length, jobs: names.map(name => ({
            name, run_id: i + 1, run_attempt: 1, head_sha: head, status: 'completed', conclusion: i === 2 ? 'skipped' : 'success',
            steps: name === 'build' ? [{ name: 'Run pnpm build for PR 13 at ' + integration, conclusion: 'success' }] :
                name === 'unit tests (macOS)' ? [{ name: 'Run pnpm test for PR 13 at ' + integration, conclusion: 'success' }] : [],
        })) }));
    const graph: any = {
        headRefOid: head, headRefName: branch, baseRefOid: base, baseRefName: 'main', state: 'OPEN', isDraft: false,
        autoMergeRequest: null, mergeable: 'MERGEABLE', mergeStateStatus: 'CLEAN', reviewDecision: null,
        latestReviews: { nodes: [], pageInfo: { hasNextPage: false } }, reviewThreads: { nodes: [], pageInfo: { hasNextPage: false } },
        commits: { nodes: [{ commit: { oid: head, statusCheckRollup: { state: 'SUCCESS' } } }] },
    };
    const activity = { id: 21, ref, actor, activity_type: 'branch_creation', timestamp: sent, before: '0'.repeat(40), after: head };
    const event = { id: 34, event: 'ready_for_review', actor, created_at: sent, commit_id: null };
    const inventory = { totalCount: 0, nodes: [] as { number: number; title: string }[],
        pageInfo: { hasNextPage: false, endCursor: null } };
    const data: Record<string, any> = {
        inventory: [{ data: { repository: { databaseId: APP.repositoryId, issues: inventory } } }],
        user: { login: 'JFusco' }, ['repos/' + repo]: repository, 'labels?per_page=100': [issue.labels],
        'issues/12': issue,
        ['git/matching-refs/heads/' + branch]: [], ['git/ref/heads/' + branch]: { ref, object: { type: 'commit', sha: head } },
        'git/ref/heads/main': { ref: 'refs/heads/main', object: { type: 'commit', sha: base } },
        ['activity?ref=' + encodeURIComponent(ref) + '&per_page=100']: [[activity]],
        ['pulls?state=all&head=' + encodeURIComponent('JFusco:' + branch) + '&per_page=100']: [[]],
        'pulls/13': pull, 'issues/13/timeline?per_page=100': [[event]],
        ['actions/runs?event=pull_request&head_sha=' + head + '&per_page=100']: { total_count: runs.length, workflow_runs: runs },
        graphql: { data: { repository: { databaseId: APP.repositoryId, pullRequest: graph } } },
        ['commits/' + integration]: { sha: integration, commit: { tree: { sha: tree } }, parents: [{ sha: base }, { sha: head }] },
        ['commits/' + merged]: { sha: merged, commit: { tree: { sha: tree } }, parents: [{ sha: base }, { sha: head }] },
    };
    jobs.forEach((j, i) => { data['actions/runs/' + (i + 1) + '/attempts/1/jobs?per_page=100'] = j; });
    const writes: { program: string; args: string[]; input?: string; principal: string }[] = [];
    const reads: { path: string; principal: string }[] = [];
    const state: { lose: boolean; remote: string; enabled: boolean; onGitRead?(args: string[]): void; onToken?(): void } =
        { lose: false, remote: web + '.git', enabled: true };
    mkdirSync(join(dir, 'hooks'));
    writeFileSync(join(dir, 'hooks/pre-push'), '#!/bin/sh\nexit 0\n', { mode: 0o700 });
    const execute: typeof command = async (program, args, options) => {
        const principal = currentPrincipal();
        if (options?.readOnly) {
            if (program === 'git') {
                if (principal === 'app:' + APP.installationId) state.onGitRead?.(args);
                if (args[0] === 'rev-parse') return 'hooks';
                if (args[0] === 'remote') return state.remote;
                if (args[0] === 'config') return 'credential.helper=!gh auth git-credential';
            }
            const path = args[1] === 'graphql' && args.includes('--paginate') ? 'inventory' : args[1].replace('repos/' + repo + '/', '');
            reads.push({ path, principal });
            if (program !== 'gh' || args[0] !== 'api' || !Object.hasOwn(data, path)) throw Error('Unexpected fixture read');
            return JSON.stringify(data[path]);
        }
        writes.push({ program, args, input: options?.input, principal });
        if (currentWriteCredential()?.gh.env.GH_TOKEN !== SYNTHETIC_TOKEN) throw Error('Unexpected credential');
        if (kind === 'issue') { inventory.nodes.push(issue); inventory.totalCount++; }
        if (kind === 'draft') data['pulls?state=all&head=' + encodeURIComponent('JFusco:' + branch) + '&per_page=100'][0].push(pull);
        if (kind === 'ready') pull.draft = false;
        if (kind === 'merge') { pull.state = 'closed'; pull.merged = true; }
        if (state.lose) throw Error(SYNTHETIC_TOKEN);
        if (kind === 'push') return '*\t' + head + ':' + ref + '\t[new branch]\n';
        return kind === 'issue' ? issue.html_url : kind === 'draft' ? JSON.stringify(pull) : '';
    };
    const config = appConfig({}, { writes: { [project.id]: {} },
        repositories: { [project.id]: { repository: repo, repositoryId: APP.repositoryId, pushHooks: [await pushHookChain(execute, dir)] } } });
    const issuer = { forApp: (id: number) => id === APP.appId, token: async () => {
        state.onToken?.();
        return { token: SYNTHETIC_TOKEN };
    } } as unknown as InstallationTokens;
    const provider = trialProvider(store, APP, dir, execute);
    const trial = appTrial({ store, dir, bot: APP, config, issuer, enabled: () => state.enabled, owns: () => true }, provider);
    const selected = actions[kind], id = 'trial-' + kind;
    const action = 'branch' in selected ? { ...selected, branch } : selected;
    const qualify = async () => trial.qualify(id, action, (await trial.preview(id, action)).beforeDigest);
    return { actor, activity, data, event, graph, id, inventory, issue, jobs, provider, pull, reads, runs, state, store, trial, writes, action, qualify, execute };
}
