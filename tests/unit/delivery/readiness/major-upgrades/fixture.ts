import { afterEach, vi } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { instructionEntry, SUPPLIED_AGENTS } from '../../support/instruction-reads';
import { BASE, HEAD, fakeGitHub } from '../../support/fake-github';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import { sha } from '../../../../../server/store/readback-evidence';
import { majorGate, routeMajor } from '../../../../../server/delivery/readiness/major-upgrades/gate';
import type { Execute } from '../../../../../server/delivery/board/project-graphql';
import type { StageResult, WorkTime } from '../../../../../src/shared';

afterEach(() => vi.unstubAllEnvs());

export function writeNativeReport(options: NonNullable<Parameters<Execute>[2]>, report: string) {
    writeFileSync(resolve(options.cwd!, '.test-home/paired-results.json'), report);
    options.onOutput!('stderr', 'OFFICE_TEST_REPORT_SHA256=' + sha(report) + '\n');
}

export function majorFixture(select?: (evidence: StageResult['evidence']) => void) {
    const f = fakeGitHub(), { store, delivery, engine } = f, { repository, id: project } = store.project;
    vi.stubEnv('HOME', f.root);
    const bin = resolve(f.root, 'Library/pnpm/.tools/pnpm/12.29.0/node_modules/pnpm/bin');
    mkdirSync(bin, { recursive: true });
    writeFileSync(resolve(bin, 'pnpm.mjs'), '');
    const branch = 'renovate/office-major-vite-10.x';
    const job = f.candidate({ existingPR: true, pr: 200, stage: 'merge', branch, status: 'queued' });
    const pr = { number: job.pr, state: 'open', draft: false, mergeable: true, merge_commit_sha: 'c'.repeat(40),
        head: { sha: HEAD, ref: branch, repo: { full_name: repository } }, base: { ref: 'main' } };
    const live = { base: BASE, issue: '2026-12-26', refuse: false, blocker: 'Migration required', runner: 'node', tasks: [] as string[],
        proposalText: 'isolated test', verdict: {} as Partial<Pick<StageResult, 'blocker' | 'findings' | 'receipts' | 'commit' | 'outcome'>> };
    (store.state.coordination!.adoptions ??= []).push({ id: 'first', pr: job.pr, issue: 5, title: '', url: '', bot: 'pin-courier',
        status: 'adopted', majorBranch: branch, detail: '', at: '' });
    mkdirSync(resolve(store.dataRoot, 'ticket-work', job.id), { recursive: true });
    delivery.verifyPR = async () => pr;
    delivery.api = async path => {
        if (path === 'issues/5') return { state: 'open', number: 5, updated_at: live.issue, body: live.issue };
        if (path === 'commits/main') return { sha: live.base };
        if (path === 'git/commits/' + pr.merge_commit_sha)
            return { sha: pr.merge_commit_sha, parents: [{ sha: live.base }, { sha: pr.head.sha }] };
        throw Error(path);
    };
    delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/git') {
            if (args.includes('refs/heads/accepted-base')) return live.base;
            if (args.includes('ls-tree')) return instructionEntry(SUPPLIED_AGENTS);
            if (args.includes('show')) return SUPPLIED_AGENTS;
            return pr.merge_commit_sha;
        }
        if (program === '/usr/bin/tar') {
            writeFileSync(resolve(options!.cwd!, args.at(-1)!, 'package.json'), '{"packageManager":"pnpm@12.29.0"}');
            writeFileSync(resolve(options!.cwd!, args.at(-1)!, 'usage.test.ts'), 'test code');
            return '';
        }
        if (program === '/usr/bin/sandbox-exec') {
            if (args.includes('--test')) {
                const cwd = options!.cwd!;
                const records = ['supports usage', 'rejects invalid'].map((name, index) => ({ type: 'test:pass', data: {
                    name, file: resolve(cwd, args.at(-1)!), details: { type: 'test' }, line: index + 1, column: 1, nesting: 0,
                } }));
                const counts = { tests: 2, passed: 2, failed: 0, cancelled: 0 };
                writeNativeReport(options!, JSON.stringify([...records, { type: 'test:summary', data: { success: true, counts } }]));
            }
            return 'ok 1 - supports usage\nok 2 - rejects invalid';
        }
        throw Error(program);
    };
    const run = async (role: 'qa' | 'lead', _task: string, _schema: unknown, opts: { stage: string; readOnly: boolean; cwd: string }) => {
        live.tasks.push(_task);
        const claim = currentAssignment()!.claim, id = crypto.randomUUID(), at = store.clock.now().toISOString();
        const dir = resolve(store.dataRoot, 'sessions', id), review = role === 'lead', provider = 'codex';
        const summary = 'Compared the affected calls and checked compatibility';
        const evidence: StageResult['evidence'] = (review ? ['upstream', 'migration', 'usage', 'regression'] : ['positive', 'negative']).map(key => {
            const commit = job.head, path = review ? resolve(opts.cwd, 'analysis.md') : 'usage.test.ts';
            if (review) writeFileSync(path, summary);
            const title = key === 'positive' ? 'supports usage' : 'rejects invalid';
            return { id: key, commit, path, kind: review ? 'review' : 'checks', summary: review ? summary : title, environment: live.runner, url: 'https://example.org/releases', observedAt: at };
        });
        if (!review) select?.(evidence);
        const result: StageResult = { summary, evidence, outcome: live.refuse ? 'blocked' : 'passed', commit: job.head,
            blocker: live.refuse ? live.blocker : '', findings: [], receipts: [], previewUrl: '', worktree: '', branch,
            prId: job.pr, qaRunDir: '', paidRuns: 0, approach: null, ...live.verdict };
        const worker: WorkTime = { id, claimId: claim.id, role, task: 'test', ticket: job.key, lane: 'delivery', stage: opts.stage,
            requestId: job.id, provider, model: 'fixture', effort: 'high', sessionId: id, processId: 999999,
            status: result.outcome === 'failed' ? 'failed' : result.outcome === 'blocked' ? 'blocked' : 'completed',
            executionStatus: 'completed', startedAt: at, lastHeartbeatAt: at, endedAt: at, elapsedMs: 1, queuedMs: 0,
            inputTokens: 0, outputTokens: 0, reportedAt: at, durationUncertain: false };
        (store.state.workLog ??= []).push(worker);
        mkdirSync(dir, { recursive: true });
        const save = (name: string, data: unknown) => writeFileSync(resolve(dir, name + '.json'), JSON.stringify(data));
        const saved = { session: id, provider, result }, profile = workerProfile(opts.stage, opts.readOnly);
        save('provider', { project, repository, provider, role, readOnly: opts.readOnly });
        save('result', saved);
        save('capabilities', profile);
        save('assignment-identity', { attemptId: id, requestId: job.id, projectId: project, repository, role, threadId: id });
        save('assignment', { id, stage: opts.stage, role, profile: profile.name, lane: 'delivery', work: claim.work, claimId: claim.id,
            scope: { repository, worktree: opts.cwd, artifacts: dir } });
        save('execution-completion', { workerId: id, session: id, provider, resultSha256: sha(JSON.stringify(saved)) });
        return result;
    };
    engine.agents.run = run as unknown as typeof engine.agents.run;
    const gate = (preflight = false) => claimedDelivery(store, job, () => majorGate(delivery, job, pr, 'pin-courier', preflight));
    const step = () => claimedDelivery(store, job, () => routeMajor(delivery, job, pr));
    return { ...f, job, pr, live, step, gate };
}

export async function supplementalFixture(enabled = true, blocker = 'The rejection case is missing',
    encode: (body: { before: string; after: string; rejection: string; files: { name: string; text: string }[] }) => string = JSON.stringify) {
    vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', String(enabled));
    const f = majorFixture(items => {
        if (f.live.refuse) {
            items.splice(0, 2, { ...items[0], id: 'missing-coverage', path: '', url: '', summary: 'The rejection case is missing' });
            return;
        }
        if (process.env.OFFICE_MAJOR_SUPPLEMENTAL_QA !== 'true') return;
        for (const check of items) check.path = 'office-qa/probe.test.cjs';
        items.push({ ...items[0], id: 'supplemental', path: '', url: '', summary: encode({
            before: 'Valid packages work', after: 'Valid packages still work', rejection: 'Reject invalid packages',
            files: [{ name: 'probe.test.cjs', text: f.live.proposalText }, { name: 'valid.json', text: '{}' }],
        }) });
    });
    f.live.blocker = blocker;
    f.live.refuse = true;
    await f.gate();
    await f.step();
    f.live.refuse = false;
    return f;
}
