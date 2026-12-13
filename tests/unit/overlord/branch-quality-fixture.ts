import type { BranchQuality } from '../../../server/overlord/branch-quality';
import { repo } from '../../../server/overlord/trial-github';
import { APP } from '../github/identity/support/route-fixture';

export function branchQualityFixture(candidate: Omit<BranchQuality, 'run' | 'attempt'>) {
    const { head, source, tree, branch } = candidate;
    const ref = 'refs/heads/' + branch;
    const repository = { id: APP.repositoryId, full_name: repo, fork: false };
    const actor = { id: APP.botId, login: APP.botLogin, type: 'Bot' };
    const completed = { status: 'completed', conclusion: 'success' };
    const run = {
        ...completed, id: 87, workflow_id: 9, path: '.github/workflows/quality.yml', run_number: 42, run_attempt: 2,
        event: 'push', head_branch: branch, head_sha: head, actor, triggering_actor: { ...actor },
        repository, head_repository: { ...repository },
    };
    const proof = { head, source, tree, branch, run: run.id, attempt: run.run_attempt };
    const inventory = { total_count: 1, workflow_runs: [run] };
    const jobs = [
        ['verification scope', 'Classify changed paths'],
        ['build', 'Install frozen dependencies', 'Run pnpm build for repair at ' + head],
        ['unit tests (macOS)', 'Install frozen dependencies', 'Build the startup test UI', 'Run pnpm test for repair at ' + head],
        ['quality', 'Require the selected verification'],
    ].map(([name, ...steps], i) => ({
        ...completed, id: i + 1, name, run_id: run.id, run_attempt: run.run_attempt, head_sha: head, head_branch: branch,
        labels: [i === 2 ? 'macos-15' : 'ubuntu-latest'], steps: steps.map(name => ({ ...completed, name })),
    }));
    const commit = { sha: head, commit: { tree: { sha: tree } }, parents: [{ sha: source }] };
    const pushWindow = { dispatchedAt: '2026-11-20T12:00:03.250Z', observedAt: '2026-11-20T12:00:04.100Z' };
    const activity = [{ id: 21, ref, actor: { ...actor }, before: '0'.repeat(40), after: head,
        activity_type: 'branch_creation', timestamp: '2026-11-20T12:00:03Z' }];
    const current = { ref, object: { type: 'commit', sha: head } };
    const runsPath = 'actions/workflows/quality.yml/runs?event=push&branch=' + encodeURIComponent(branch) + '&per_page=100';
    const page = { total_count: jobs.length, jobs };
    const data: Record<string, unknown> = {
        [runsPath]: inventory,
        ['actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/jobs?per_page=100']: page,
        ['commits/' + head]: commit,
        ['git/ref/heads/' + branch]: current,
        ['activity?ref=' + encodeURIComponent(ref) + '&per_page=100']: [activity],
    };
    return { data, proof, runsPath, inventory, run, page, jobs, commit, current, activity, pushWindow };
}
