// A previous run can supply the expensive jobs. GitHub still runs the current
// PR's scope, wiki integrity and commit checks.
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const workflow = '.github/workflows/quality.yml';
const shaPattern = /^[a-f0-9]{40}$/;
const generators = new Set(['scripts/wiki/graph/data/graph.json', 'wiki/connections.md']);
const journal = /^wiki\/journal\/\d{4}-\d{2}-\d{2}-pr-\d+-[a-z0-9-]+\.md$/;

function command(program, args, cwd) {
  return execFileSync(program, args, {
    cwd, encoding: 'utf8', timeout: 8000, maxBuffer: 4 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

export function equivalentInputs(rawDiff) {
  if (!rawDiff) return true;
  const fields = rawDiff.split('\0');
  if (fields.pop() !== '' || fields.length % 2) return false;
  for (let i = 0; i < fields.length; i += 2) {
    const [modes, path] = fields.slice(i, i + 2);
    // Keep deletions, moves, executable-bit changes and symlinks on full CI.
    const modified = /^:100644 100644 [0-9a-f]+ [0-9a-f]+ M$/.test(modes);
    const added = /^:000000 100644 0+ [0-9a-f]+ A$/.test(modes);
    if (modified && generators.has(path)) continue;
    if ((added || modified) && journal.test(path)) continue;
    return false;
  }
  return true;
}

export function testedRevision(run, jobs, pr) {
  if (run.status !== 'completed' || run.conclusion !== 'success' ||
      run.path !== workflow || !shaPattern.test(run.head_sha)) return null;
  if (!['pull_request', 'workflow_dispatch'].includes(run.event)) return null;
  const revisions = [];
  for (const [name, stepName] of [['build', 'pnpm build'], ['unit tests (macOS)', 'pnpm test']]) {
    const matches = jobs.filter(job => job.name === name);
    if (matches.length !== 1) return null;
    const [job] = matches;
    if (job.conclusion !== 'success' || job.status !== 'completed' ||
        job.run_id !== run.id || job.head_sha !== run.head_sha) return null;
    if (run.event === 'workflow_dispatch') {
      // For dispatch the Actions HEAD is the branch commit itself.
      if (!job.steps.some(step => step.name === 'Run ' + stepName && step.conclusion === 'success')) return null;
      revisions.push(run.head_sha);
    } else {
      // The runs API returns the branch head for PRs, although checkout uses
      // the test merge. Read the actual integration SHA from BOTH test steps.
      const prefix = 'Run ' + stepName + ' for PR ' + pr + ' at ';
      const steps = job.steps.filter(step => step.name.startsWith(prefix) && step.conclusion === 'success');
      if (steps.length !== 1) return null;
      const revision = steps[0].name.slice(prefix.length);
      if (!shaPattern.test(revision)) return null;
      revisions.push(revision);
    }
  }
  return revisions[0] === revisions[1] ? revisions[0] : null;
}

function hasTree(git, tree) {
  try { git('cat-file', '-e', tree + '^{tree}'); return true; }
  catch { return false; }
}

export function findPassingRun({ repository, current, event, payload, api, deadline, cwd }) {
  const git = (...args) => command('git', args, cwd).trimEnd();
  let pull;
  if (event === 'pull_request') pull = payload.pull_request;
  else if (event === 'push' && payload.ref === 'refs/heads/main') {
    pull = api('commits/' + current + '/pulls?per_page=100').find(p =>
      p.merged_at && p.merge_commit_sha === current && p.base.ref === 'main');
  }
  if (!pull || pull.head.repo?.full_name !== repository || pull.base.repo?.full_name !== repository ||
      pull.base.ref !== 'main' || !Number.isSafeInteger(pull.number)) return null;

  const branch = pull.head.ref;
  // Overlord verifies the newest PR attempt's actual build and test jobs even when a draft was already green.
  if (event === 'pull_request' && /^codex\/[1-9]\d{0,15}-repair-[a-f0-9]{12}$/.test(branch)) return null;
  const runs = api('actions/workflows/quality.yml/runs?status=success&per_page=15&branch=' +
    encodeURIComponent(branch)).workflow_runs;
  for (const run of runs) {
    if (Date.now() >= deadline) break;
    if (run.head_branch !== branch || run.head_repository?.full_name !== repository ||
        run.repository?.full_name !== repository || !Number.isSafeInteger(run.id) ||
        !Number.isSafeInteger(run.run_attempt) || !shaPattern.test(run.head_sha) ||
        !['workflow_dispatch', 'pull_request'].includes(run.event)) continue;
    try {
      // Only trust runs on this history and with our exact workflow. A run
      // from an earlier altered job definition cannot self-assert a pass.
      git('merge-base', '--is-ancestor', run.head_sha, current);
      if (git('rev-parse', run.head_sha + ':' + workflow) !== git('rev-parse', current + ':' + workflow)) continue;
      const jobs = api('actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/jobs?per_page=100').jobs;
      const revision = testedRevision(run, jobs, pull.number);
      if (!revision) continue;
      let tree = revision;
      if (run.event === 'pull_request') {
        const commit = api('git/commits/' + revision);
        if (commit.sha !== revision || commit.parents.length !== 2 ||
            commit.parents[1].sha !== run.head_sha || !shaPattern.test(commit.tree.sha)) continue;
        tree = commit.tree.sha;
        // The prior synthetic commit may have disappeared from refs/pull.
        // Usually its tree is already present under the old branch head.
        if (!hasTree(git, tree)) git('-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential',
          'fetch', '--no-tags', 'origin', revision);
      }
      const changes = command('git', ['diff', '--raw', '-z', '--no-renames', '--no-ext-diff',
        '--ignore-submodules=none', tree, current, '--'], cwd);
      if (equivalentInputs(changes)) return { run: run.id, revision };
    } catch {
      // Missing objects, expired evidence or API errors cannot authorize reuse.
    }
  }
  return null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { GITHUB_REPOSITORY: repository, GITHUB_SHA: current, GITHUB_EVENT_NAME: event } = process.env;
  let proof;
  try {
    if (shaPattern.test(current)) {
      proof = findPassingRun({ repository, current, event,
        payload: JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')),
        api: endpoint => JSON.parse(command('gh', ['api', 'repos/' + repository + '/' + endpoint])),
        deadline: Date.now() + 20000,
      });
    }
  } catch {
    // An unavailable optimization leaves the normal build and unit jobs on.
  }
  const summary = proof
    ? 'Reused full build and macOS tests from [Quality run ' + proof.run + '](' +
      process.env.GITHUB_SERVER_URL + '/' + repository + '/actions/runs/' + proof.run + ') on `' + proof.revision + '`.'
    : 'Full build and macOS tests selected. No qualifying prior run was found.';
  console.log(summary);
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
  appendFileSync(process.env.GITHUB_OUTPUT, 'reused=' + Boolean(proof) + '\n');
}
