import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';

const { equivalentInputs, findPassingRun, testedRevision } =
  createRequire(import.meta.url)('../../../scripts/ci/reuse-quality.mjs');

const repo = 'owner/office';
const workflow = '.github/workflows/quality.yml';
const branch = 'codex/change';
const pr = { number: 12, base: { ref: 'main', repo: { full_name: repo } }, head: { ref: branch, repo: { full_name: repo } } };
const marker = 'a'.repeat(40);

function passingRun(head: string, event = 'workflow_dispatch') {
  return { id: 123, run_attempt: 1, event, head_sha: head, head_branch: branch,
    path: workflow, status: 'completed', conclusion: 'success', head_repository: { full_name: repo }, repository: { full_name: repo } };
}
function fullJobs(head: string, suffix = '') {
  return [['build', 'pnpm build'], ['unit tests (macOS)', 'pnpm test']].map(([name, step]) => ({
    name, head_sha: head, run_id: 123, status: 'completed', conclusion: 'success',
    steps: [{ name: 'Run ' + step + suffix, conclusion: 'success' }],
  }));
}

describe('full Quality evidence', () => {
  it('requires fresh PR jobs when a reserved repair branch is promoted from a passing draft', () => {
    const pull = { ...pr, head: { ...pr.head, ref: 'codex/383-repair-123abc123abc' } };
    expect(findPassingRun({ repository: repo, current: marker, event: 'pull_request',
      payload: { action: 'ready_for_review', pull_request: pull }, deadline: Infinity,
      api() { throw Error('A previous green run cannot replace the current repair checks'); } })).toBeNull();
  });

  it('requires both successful check steps on the same PR and actual integration commit', () => {
    const run = passingRun(marker, 'pull_request');
    const integration = 'b'.repeat(40);
    const jobs = fullJobs(marker, ' for PR 12 at ' + integration);
    expect(testedRevision(run, jobs, 12)).toBe(integration);
    expect(testedRevision(run, jobs, 13)).toBeNull();
    expect(testedRevision(run, jobs.slice(1), 12)).toBeNull();
    expect(testedRevision({ ...run, conclusion: 'cancelled' }, jobs, 12)).toBeNull();
    expect(testedRevision(run, [{ ...jobs[0], conclusion: 'skipped' }, jobs[1]], 12)).toBeNull();
    expect(testedRevision(run, [jobs[0], fullJobs(marker, ' for PR 12 at ' + marker)[1]], 12)).toBeNull();
    expect(testedRevision(run, [jobs[0], { ...jobs[1], steps: [] }], 12)).toBeNull();
  });

  it.each([
    ['100644 100644', 'M', 'server/maintenance.ts'],
    ['100644 100644', 'M', 'pnpm-lock.yaml'],
    ['100644 100644', 'M', workflow],
    ['100644 100644', 'M', 'wiki/journal/a\nfile.md'],
    ['100644 120000', 'T', 'wiki/connections.md'],
    ['100644 100755', 'M', 'scripts/wiki/graph/data/graph.json'],
    ['100644 000000', 'D', 'wiki/connections.md'],
  ])('requires a full run for %s %s %s', (modes, status, path) => {
    expect(equivalentInputs(':' + modes + ' abc123 def456 ' + status + '\0' + path + '\0')).toBe(false);
  });
});

describe('Quality selection against real Git trees', () => {
  let cwd: string;
  const git = (...args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  const commit = (label: string) => { git('add', '.'); git('commit', '-qm', label); return git('rev-parse', 'HEAD'); };
  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), 'quality-reuse-'));
    git('init', '-q', '-b', 'main');
    git('config', 'user.email', 'fixture@example.invalid');
    git('config', 'user.name', 'fixture');
    git('config', 'core.hooksPath', '/dev/null');
    mkdirSync(join(cwd, '.github/workflows'), { recursive: true });
    mkdirSync(join(cwd, 'wiki/journal'), { recursive: true });
    writeFileSync(join(cwd, workflow), 'fixture workflow');
    writeFileSync(join(cwd, 'wiki/connections.md'), 'initial graph');
    writeFileSync(join(cwd, 'package.json'), '{}');
  });
  afterEach(() => rmSync(cwd, { recursive: true, force: true }));

  function lookup(current: string, run: ReturnType<typeof passingRun>, jobs = fullJobs(run.head_sha),
    extra: Record<string, unknown> = {}, event = 'pull_request') {
    const api = (path: string) => {
      if (path.startsWith('actions/workflows/quality.yml/runs?')) return { workflow_runs: [run] };
      if (path === 'actions/runs/123/attempts/1/jobs?per_page=100') return { jobs };
      if (path in extra) return extra[path];
      throw new Error('unexpected fixture endpoint ' + path);
    };
    return findPassingRun({ cwd, current, repository: repo, event, payload: { pull_request: pr, ref: 'refs/heads/main' },
      api, deadline: Date.now() + 30000 });
  }

  it('reuses a branch dispatch for a wiki refresh, but not after code or workflow changes', () => {
    const head = commit('previous passing head');
    writeFileSync(join(cwd, 'wiki/connections.md'), 'merged graph');
    writeFileSync(join(cwd, 'wiki/journal/2026-11-30-pr-99-refresh.md'), 'journal');
    const wiki = commit('resolve wiki conflict');
    const run = passingRun(head);
    expect(lookup(wiki, run)).toEqual({ run: 123, revision: head });
    expect(lookup(wiki, { ...run, head_repository: { full_name: 'someone/office' } })).toBeNull();
    expect(lookup(wiki, { ...run, head_branch: 'unrelated' })).toBeNull();
    writeFileSync(join(cwd, 'package.json'), '{"version":"2.0"}');
    expect(lookup(commit('change code input'), run)).toBeNull();
    writeFileSync(join(cwd, workflow), 'different workflow');
    expect(lookup(commit('change CI'), run)).toBeNull();
  });

  it('compares the prior PR merge tree and recognizes the same landed tree on main', () => {
    commit('base');
    git('checkout', '-qb', branch);
    writeFileSync(join(cwd, 'feature.ts'), 'export const x = 1');
    const head = commit('feature');
    git('checkout', '-q', 'main');
    writeFileSync(join(cwd, 'base.ts'), 'export const y = 1');
    const base = commit('incoming change');
    git('merge', '--no-ff', '-qm', 'tested result', head);
    const sha = git('rev-parse', 'HEAD');
    const tree = git('rev-parse', 'HEAD^{tree}');
    const run = passingRun(head, 'pull_request');
    const jobs = fullJobs(head, ' for PR 12 at ' + sha);
    const evidence = { sha, tree: { sha: tree }, parents: [{ sha: base }, { sha: head }] };
    const api = { ['git/commits/' + sha]: evidence, ['commits/' + sha + '/pulls?per_page=100']:
      [{ ...pr, merged_at: '2026-11-30', merge_commit_sha: sha }] };
    expect(lookup(sha, run, jobs, api, 'push')).toEqual({ run: 123, revision: sha });
    expect(lookup(sha, run, jobs)).toBeNull();
    expect(lookup(sha, run, jobs, { ['git/commits/' + sha]: { ...evidence, parents: [{ sha: head }, { sha: base }] } })).toBeNull();
    writeFileSync(join(cwd, 'base.ts'), 'changed code in conflict resolution');
    expect(lookup(commit('resolve conflict differently'), run, jobs, api)).toBeNull();
  });
});
