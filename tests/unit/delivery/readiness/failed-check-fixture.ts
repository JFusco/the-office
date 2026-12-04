import { readFileSync, writeFileSync } from 'node:fs';
import { fakeGitHub } from '../support/fake-github';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { Engine } from '../../../../server/scheduling/engine';
import type { QuotaGate } from '../../../../server/github/quota-governor';
import type { TicketJob } from '../../../../src/shared';

export const repository = 'JFusco/accessibility-standards';
export const head = '06c26b54ac1a5814030bab216303361b28025bdc';
const base = 'cd32368910fba432e2bb7a01f0e6a16974ffb19a';
const repoId = 1469289671, prId = 5634708789;
const pinCourierBranch = 'renovate/ui-design-brain-1.x';
const bot = { login: 'pin-courier[bot]', id: 351979519 };
export const install = { number: 9, name: 'Install dependencies', status: 'completed', conclusion: 'failure',
    started_at: '2026-12-03T20:49:55Z', completed_at: '2026-12-03T20:49:57Z' };
// Reconstructed from the audited Actions times and pnpm 11.29.0 frozen-lockfile reporter format.
export const pnpmLog = [
    '2026-12-03T20:49:55.3982444Z ##[group]Run pnpm install --frozen-lockfile',
    '2026-12-03T20:49:55.3982918Z pnpm install --frozen-lockfile',
    '2026-12-03T20:49:55.4901500Z ##[endgroup]',
    '2026-12-03T20:49:57.4822407Z [ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION] 1 lockfile entries failed verification:',
    '2026-12-03T20:49:57.4823600Z   ui-design-brain@1.18.10 was published at 2026-12-03T20:45:31.000Z, within the minimumReleaseAge cutoff (2026-12-02T20:49:55.922Z)',
].join('\n');
// Exact Accessibility #90 Quality workflow at the retained check head.
export const workflow = readFileSync(new URL('./support/accessibility-quality.yml', import.meta.url), 'utf8');
// Include runner setup and the store/cache steps in the reconstructed job metadata.
export const installJobSteps = [
    { number: 1, name: 'Set up job', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:44Z', completed_at: '2026-12-03T20:49:46Z' },
    { number: 2, name: 'Checkout', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:46Z', completed_at: '2026-12-03T20:49:47Z' },
    { number: 3, name: 'Setup Node', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:47Z', completed_at: '2026-12-03T20:49:52Z' },
    { number: 4, name: 'Classify verification scope', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:52Z', completed_at: '2026-12-03T20:49:52Z' },
    { number: 5, name: 'Lightweight verification', status: 'completed', conclusion: 'skipped',
        started_at: '2026-12-03T20:49:52Z', completed_at: '2026-12-03T20:49:52Z' },
    { number: 6, name: 'Enable pnpm via Corepack', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:52Z', completed_at: '2026-12-03T20:49:53Z' },
    { number: 7, name: 'Get pnpm store path', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:53Z', completed_at: '2026-12-03T20:49:54Z' },
    { number: 8, name: 'Cache pnpm store', status: 'completed', conclusion: 'success',
        started_at: '2026-12-03T20:49:54Z', completed_at: '2026-12-03T20:49:55Z' },
    install,
];
export const manifest = '{"packageManager":"pnpm@11.29.0"}';
export const workspace = 'publicHoistPattern: ["@commitlint/cli"]\npackages: [.]\n';

export function failedCheckFixture(quota?: QuotaGate, kind: 'pin-courier' | 'dependabot' = 'pin-courier') {
    const f = fakeGitHub(91, { repository });
    const author = kind === 'dependabot' ? { login: 'dependabot[bot]' } : bot;
    const branch = kind === 'dependabot' ? 'dependabot/npm_and_yarn/ui-design-brain-1.18.10' : pinCourierBranch;
    const repo = { id: repoId, full_name: repository };
    const pr = { id: prId, number: 90, html_url: `https://github.com/${repository}/pull/90`, title: 'Update ui-design-brain',
        body: 'Closes #91', state: 'open', draft: false, mergeable: true, user: author, merged_at: null,
        head: { sha: head, ref: branch, repo }, base: { sha: base, ref: 'main', repo } };
    f.state.prs.push(pr);
    f.state.prCommits[90] = [{ author, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } }];
    f.state.prFiles[90] = ['package.json', 'pnpm-lock.yaml'];
    const job = f.candidate({ stage: 'merge', status: 'watching', existingPR: true, pr: 90, prUrl: pr.html_url, head, branch });
    const adoption = { id: 'adoption-90', title: pr.title, ...(kind === 'pin-courier' ? { bot: kind } : {}),
        pr: 90, issue: 91, status: 'adopted' as const, at: '2026-12-03T20:50:00Z', url: pr.html_url, detail: '' };
    f.store.state.coordination!.adoptions = [adoption];

    const observations = [
        { checkId: 144588985863, runId: 47200082231, suite: 127652208191, workflowId: 428325972,
            name: 'quality', created: '20:49:42', started: '20:49:44', ended: '20:49:59' },
        { checkId: 144589000000, runId: 47200081943, suite: 127652207367, workflowId: 428325970,
            name: 'commitlint', created: '20:49:42', started: '20:49:46', ended: '20:49:57' },
        { checkId: 144589791422, runId: 47200309699, suite: 127652820473, workflowId: 428325970,
            name: 'commitlint', created: '20:50:59', started: '20:51:02', ended: '20:51:12' },
    ];
    const created = (time: string) => `2026-12-03T${time}Z`;
    const results = observations.map((entry, index) => {
        const check = { id: entry.checkId, name: entry.name, app: { slug: 'github-actions', id: 15368 }, head_sha: head,
            status: 'completed', conclusion: 'failure', started_at: created(entry.started), completed_at: created(entry.ended),
            details_url: `https://github.com/${repository}/actions/runs/${entry.runId}/job/${entry.checkId}`, check_suite: { id: entry.suite } };
        const native = { id: check.id, name: check.name, head_sha: head, run_id: entry.runId, run_attempt: 1, html_url: check.details_url,
            check_run_url: `https://api.github.com/repos/${repository}/check-runs/${check.id}`, status: check.status, conclusion: check.conclusion,
            started_at: check.started_at, completed_at: check.completed_at, steps: index === 0 ? structuredClone(installJobSteps) : [] };
        const run = { id: entry.runId, workflow_id: entry.workflowId, check_suite_id: entry.suite, run_attempt: 1, run_number: index + 20,
            head_sha: head, head_branch: branch, status: 'completed', conclusion: 'failure', event: 'pull_request',
            path: `.github/workflows/${entry.name}.yml`, created_at: created(entry.created), repository: repo, head_repository: repo,
            pull_requests: [{ id: prId, number: pr.number, head: pr.head, base: pr.base }] };
        return { check, native, run };
    });
    const [quality, oldCommitlint, commitlint] = results;
    const contents = (name: string) => `contents/${name}?ref=${head}`;
    const logPath = `actions/jobs/${quality.check.id}/logs`;
    const routes = new Map<string, unknown>([
        [`commits/${head}/check-runs?per_page=100`, { total_count: 3, check_runs: results.map(value => value.check) }],
        [`commits/${head}/status`, { sha: head, state: 'pending', total_count: 0, statuses: [] }],
        [`actions/jobs/${quality.check.id}`, quality.native],
        [`actions/runs/${quality.run.id}`, quality.run],
        [logPath, pnpmLog],
        [contents('package.json'), manifest], [contents('pnpm-workspace.yaml'), workspace], [contents(quality.run.path), workflow],
        [`actions/workflows/${commitlint.run.workflow_id}/runs?head_sha=${head}&event=pull_request&branch=${encodeURIComponent(branch)}&per_page=100`,
            { total_count: 2, workflow_runs: [commitlint.run, oldCommitlint.run] }],
    ]);
    for (const item of [commitlint, oldCommitlint]) {
        routes.set(`actions/jobs/${item.check.id}`, item.native);
        routes.set(`actions/runs/${item.run.id}/attempts/1`, item.run);
    }
    const supplemental = [`actions/jobs/${quality.check.id}`, `actions/runs/${quality.run.id}`, logPath, contents('package.json'), contents('pnpm-workspace.yaml'), contents(quality.run.path)];
    const calls: string[] = [], scratch: string[] = [];
    const execute: GitHubDelivery['execute'] = async (program, args, options) => {
        const path = args.find(arg => arg.startsWith(`repos/${repository}/`))?.slice(`repos/${repository}/`.length) ?? '';
        calls.push(path);
        if (!routes.has(path)) return f.execute(program, args, options);
        if (!options?.readOnly || args.includes('--method') && !args.includes('GET')) throw Error('Expected a read-only request');
        if (options.stdoutPath) scratch.push(options.stdoutPath);
        const route = routes.get(path);
        const payload = typeof route === 'function' ? await route(options) : route;
        const output = typeof payload === 'string' ? payload : JSON.stringify(payload);
        if (options.stdoutPath) { writeFileSync(options.stdoutPath, output); return ''; }
        return output;
    };
    const engine = new Engine(f.store, undefined, undefined, undefined, undefined, execute, quota);
    const delivery = new GitHubDelivery(f.store, engine, execute);
    const secondHead = 'e'.repeat(40);
    const second = { ...job, id: 'second-job', pr: 92, prUrl: `https://github.com/${repository}/pull/92`,
        head: secondHead, mergeApprovalRequired: true, detail: 'Still waiting' } as TicketJob;
    f.state.prs.push({ ...pr, id: prId + 2, number: 92, html_url: second.prUrl, head: { ...pr.head, sha: secondHead } });
    delivery.jobs.push(second);
    return { ...f, job, second, adoption, quality, oldCommitlint, commitlint, pr, routes, calls, scratch, supplemental, logPath, contents, delivery, engine, execute };
}
