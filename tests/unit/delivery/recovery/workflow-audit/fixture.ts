import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { crc32 } from 'node:zlib';
import { onTestFinished, vi } from 'vitest';
import { Store } from '../../../../../server/store/store';
import { Engine } from '../../../../../server/scheduling/engine';
import { coordination } from '../../../../../server/scheduling/coordination';
import { projectById } from '../../../../../server/office/projects';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { digest } from '../../../../../server/store/readback-evidence';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import { auditStoppedWorkflow } from '../../../../../server/delivery/recovery/workflow-audit/audit';
import { graphifyPath } from '../../../../../server/delivery/recovery/workflow-audit/provider-evidence';
import type { CommandOptions } from '../../../../../server/workers/spawn-command';
import type { TicketJob, WorkTime } from '../../../../../src/shared';

export const repo = 'JFusco/accessibility-standards', merge = 'cd5beb8119ab4f0d2d155db91ef54950b0cfbeb1';
export const later = 'c3b4b4e25fb5e6c05798850460398de6cd8d09b1', runId = 46347775605, originalSuite = 125366647082;
const jobId = '4b7bb706-8b6e-4315-8906-a99648cdc197', key = 'GH-39', pr = 37;
export const link = 'https://github.com/' + repo + '/pull/' + pr;
export const providerRun = (attempt: number) => ({
    id: runId, workflow_id: 435194154, check_suite_id: originalSuite, run_attempt: attempt, path: graphifyPath,
    repository: { full_name: repo }, head_repository: { full_name: repo }, head_sha: merge, head_branch: 'main', event: 'push',
    status: 'completed', conclusion: attempt === 1 ? 'cancelled' : 'success',
    run_started_at: attempt === 1 ? '2026-11-30T03:33:08Z' : '2026-11-30T03:56:33Z',
    created_at: attempt === 1 ? '2026-11-30T03:33:08Z' : '2026-11-30T03:56:34Z',
});
export const refreshJob = {
    id: 141621530185, name: 'refresh', status: 'completed', run_id: runId, run_attempt: 2, head_sha: merge,
    steps: [
        { name: 'Checkout latest main', number: 2, conclusion: 'success', started_at: '2026-11-30T03:56:39Z', completed_at: '2026-11-30T03:56:40Z' },
        { name: 'Check map freshness', number: 4, conclusion: 'success', started_at: '2026-11-30T03:56:45Z', completed_at: '2026-11-30T03:56:45Z' },
    ],
};
export const logs = Buffer.from([
    '2026-11-30T03:56:40.7324499Z [command]/usr/bin/git log -1 --format=%H',
    '2026-11-30T03:56:40.7355555Z ' + later,
    '2026-11-30T03:56:45.4206518Z ##[group]Run node scripts/graphify/refresh.cjs --check',
].join('\n'));
export const workflowText = [
    'jobs:', '  refresh:', '    steps:', '      - name: Checkout latest main',
    '        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1', '        with:', '          ref: main',
    '          fetch-depth: 0', '          persist-credentials: false', '      - name: Setup Node',
    '        uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1', '        with:', "          node-version: '24.14.0'",
    '      - name: Check map freshness', '        id: freshness', '        run: node scripts/graphify/refresh.cjs --check', '',
].join('\n');
export function definition(text = workflowText) {
    const bytes = Buffer.from(text);
    return { path: graphifyPath, type: 'file', encoding: 'base64', content: bytes.toString('base64'), size: bytes.length,
        sha: createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex') };
}
export const empty = Buffer.from('504b0506000000000000000000000000000000000000', 'hex');
export const zip64Extra = Buffer.from('0100100000000000000000000000000000000000', 'hex');
export function zipWithName(name: string, data = Buffer.alloc(0), descriptor?: 'signed' | 'unsigned',
    { local: localExtra = Buffer.alloc(0), central: centralExtra = Buffer.alloc(0) }: { local?: Buffer; central?: Buffer } = {}) {
    const filename = Buffer.from(name), local = Buffer.alloc(30), central = Buffer.alloc(46), end = Buffer.from(empty);
    local.writeUInt32LE(0x04034b50); local.writeUInt16LE(filename.length, 26);
    central.writeUInt32LE(0x02014b50); central.writeUInt16LE(filename.length, 28);
    local.writeUInt16LE(localExtra.length, 28);
    central.writeUInt16LE(centralExtra.length, 30);
    const crc = crc32(data);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(data.length, 20);
    central.writeUInt32LE(data.length, 24);
    const trailer = Buffer.alloc(descriptor === 'signed' ? 16 : descriptor ? 12 : 0);
    if (descriptor) {
        local.writeUInt16LE(8, 6);
        central.writeUInt16LE(8, 8);
        if (descriptor === 'signed') trailer.writeUInt32LE(0x08074b50);
        central.copy(trailer, trailer.length - 12, 16, 28);
    } else {
        central.copy(local, 14, 16, 28);
    }
    end.writeUInt16LE(1, 8); end.writeUInt16LE(1, 10);
    end.writeUInt32LE(central.length + filename.length + centralExtra.length, 12);
    end.writeUInt32LE(local.length + filename.length + localExtra.length + data.length + trailer.length, 16);
    return Buffer.concat([local, filename, localExtra, data, trailer, central, filename, centralExtra, end]);
}
export function zipWithOverlappingData(name: string) {
    const bytes = zipWithName(name);
    const directory = bytes.readUInt32LE(bytes.length - 6);
    bytes.writeUInt32LE(1, 18);
    bytes.writeUInt32LE(1, directory + 20);
    return bytes;
}
export function auditFixture() {
    const root = mkdtempSync(join(realpathSync(tmpdir()), 'office-workflow-test-')), cacheRoot = join(root, 'gh');
    mkdirSync(cacheRoot);
    const db = join(root, 'office.sqlite');
    const project = { ...projectById('brain'), id: 'accessibility-standards', name: 'Accessibility Standards',
        repository: repo, repo: join(root, 'repository') };
    mkdirSync(project.repo);
    let store = new Store(db, project, root);
    store.state.coordination = coordination();
    let engine = new Engine(store);
    const provider: Record<string, unknown> = {
        'pulls/37': { number: pr, html_url: link, state: 'closed', merged: true, merged_at: '2026-11-30T03:33:08Z',
            merge_commit_sha: merge, base: { repo: { full_name: repo }, ref: 'main' } },
        ['actions/runs/' + runId]: providerRun(2),
        ['actions/runs/' + runId + '/attempts/1']: providerRun(1),
        ['actions/runs/' + runId + '/attempts/2']: providerRun(2),
        ['actions/runs/' + runId + '/attempts/1/jobs?per_page=100&page=1']: { total_count: 0, jobs: [] },
        ['actions/runs/' + runId + '/attempts/2/jobs?per_page=100&page=1']: { total_count: 1, jobs: [refreshJob] },
        ['contents/' + graphifyPath + '?ref=' + merge]: definition(),
        ['actions/jobs/' + refreshJob.id + '/logs']: logs,
        ['actions/runs/' + runId + '/attempts/1/logs']: empty,
    };
    const calls: { args: string[]; opts: CommandOptions | undefined }[] = [];
    let onRead: (path: string) => void | Promise<void> = () => {};
    const execute = vi.fn(async (program: string, args: string[], opts?: CommandOptions) => {
        if (program !== 'gh' || !opts?.readOnly || opts?.probeGitHubQuota !== false) throw new Error('Unexpected write');
        calls.push({ args, opts });
        if (args.length === 1 && args[0] === '--version') return 'gh version 2.100.0 (2026-09-03)\n';
        if (args.slice(0, 5).join(' ') !== 'api --hostname github.com --method GET' || !args[5]?.startsWith('repos/' + repo + '/')) throw new Error('Unexpected command');
        const path = args[5].slice(('repos/' + repo + '/').length);
        await onRead(path);
        const value = provider[path];
        if (value === undefined) throw new Error('Unavailable fixture');
        if (Buffer.isBuffer(value)) {
            if (!opts.stdoutPath || args[6] !== '--allow-escape-sequences') throw new Error('Binary contract missing');
            writeFileSync(opts.stdoutPath, value, { flag: 'wx' }); return '';
        }
        return JSON.stringify(value);
    });
    let delivery = new GitHubDelivery(store, engine, execute);
    delivery.enqueue(key, pr, undefined, { kind: 'linked-pr', reference: link });
    let job = delivery.jobs[0];
    const now = Date.now(), stamp = (offset: number) => new Date(now + offset).toISOString();
    Object.assign(job, { id: jobId, stage: 'ci-recovery', status: 'blocked', mergeCommit: merge,
        stop: { at: stamp(120_000), kind: 'uncertain-effect' }, ciRecoveryAttemptAt: stamp(-120_000), detail: 'Original uncertain effect, owned by Avery' });
    job.admission!.jobId = jobId;
    const id = '774ab09c-2c86-4a6e-a719-4f0e2680d8be', sessionId = 'fixture-original-session', claimId = 'fixture-original-claim';
    const work = { id, sessionId, claimId, lane: 'delivery', requestId: job.id, ticket: job.key, role: 'pm',
        provider: 'codex', stage: 'ci-recovery', status: 'completed', executionStatus: 'completed',
        startedAt: stamp(-60_000), endedAt: stamp(60_000), processId: 2147483400 } as WorkTime;
    store.state.workLog = [work];
    store.state.github = { board: { items: [{ status: 'Done', number: 39, repository: repo }] } } as typeof store.state.github;
    const session = join(root, 'sessions', id); mkdirSync(session, { recursive: true });
    const put = (name: string, value: unknown) => writeFileSync(join(session, name), JSON.stringify(value));
    const profile = workerProfile('ci-recovery', false);
    const result = { session: sessionId, result: { outcome: 'needs-human', issue: 0, receipts: [
        { id: 'original-cancellation', target: 'https://github.com/' + repo + '/actions/runs/' + runId, verified: true, uncertain: false }] } };
    put('provider.json', { project: project.id, repository: repo, role: 'pm', provider: 'codex', readOnly: false });
    function saveResult() {
        put('result.json', result);
        put('execution-completion.json', { workerId: id, session: sessionId, provider: 'codex', resultSha256: digest(result) });
    }
    saveResult();
    put('assignment.json', { id, stage: work.stage, lane: work.lane, role: work.role, claimId, profile: profile.name,
        work: { projectId: project.id, kind: 'delivery', id: job.id },
        scope: { repository: repo, worktree: project.repo, artifacts: session } });
    put('assignment-identity.json', { attemptId: id, requestId: job.id, projectId: project.id, repository: repo, role: 'pm', threadId: sessionId });
    put('capabilities.json', profile);
    const nativeRoots = { codex: join(root, 'native'), claude: join(root, 'claude') };
    const nativeDirectory = join(nativeRoots.codex, work.startedAt.slice(0, 10).replaceAll('-', '/')); mkdirSync(nativeDirectory, { recursive: true });
    const nativePath = join(nativeDirectory, 'rollout-' + sessionId + '.jsonl');
    const originalCommand = 'gh api repos/' + repo + '/actions/runs/' + runId;
    const writeNative = (options: {
        cache?: boolean; error?: boolean; noOutput?: boolean; returnedAttempt?: number; root?: string;
        cacheLogRuns?: number[]; commandAttempt?: number; malformedText?: 'header' | 'result';
    } = {}) => {
        const command = options.commandAttempt === undefined ? originalCommand : originalCommand + '/attempts/' + options.commandAttempt;
        const commands = [command, 'gh api other'];
        const results = [JSON.stringify(providerRun(options.returnedAttempt ?? 1)), '{}'];
        for (const run of options.cacheLogRuns || []) { commands.push('gh run view ' + run + ' --attempt 1 --log'); results.push(''); }
        if (options.cache) {
            commands.push('gh --version', 'printf "%s\\n" "$XDG_CACHE_HOME" "$HOME"');
            results.push('gh version 2.100.0 (2026-09-03)\n', (options.root ?? root) + '\n/unused\n');
        }
        const callId = 'call_28ce2f40d013455cbde704dfa3469f89';
        const records: unknown[] = [
            { type: 'session_meta', payload: { id: sessionId, cwd: project.repo } },
            { type: 'response_item', payload: { type: 'custom_tool_call', call_id: callId, name: 'exec',
                input: 'const cmds=' + JSON.stringify(commands) + ';\nconst r=await Promise.allSettled(cmds.map(cmd=>tools.exec_command({cmd,max_output_tokens:5000})));r.forEach(text);' } },
        ];
        if (!options.noOutput) records.push({ type: 'response_item', payload: { type: 'custom_tool_call_output', call_id: callId,
            output: [{ type: 'input_text', text: options.malformedText === 'header' ? 42 : 'Script completed\n' },
                ...results.map((output, index) => {
                    const text = JSON.stringify({ status: 'fulfilled', value: { exit_code: !index && options.error ? 1 : 0, output } });
                    return { type: 'input_text', text: index === 0 && options.malformedText === 'result' ? [text] : text };
                })] } });
        writeFileSync(nativePath, records.map(row => JSON.stringify(row)).join('\n'));
    };
    writeNative(); store.save();
    const request = { runId, job: jobId, stopAt: job.stop!.at, originalAttempt: 1, comparisonAttempt: 2 };
    const opts = { cacheRoot, nativeRoots, configIsCurrent: () => true };
    onTestFinished(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    return { root, cacheRoot, nativeRoots, provider, calls, nativePath, writeNative, request, work,
        archivePath: join(cacheRoot, 'run-log-' + runId + '-1796009588.zip'),
        audit: (override?: Partial<typeof request>, extra?: Partial<Parameters<typeof auditStoppedWorkflow>[3]>) =>
            auditStoppedWorkflow(delivery, key, { ...request, ...override }, { ...opts, ...extra }),
        retainTargets(...targets: string[]) {
            result.result.receipts = targets.map((target, index) => ({ id: 'diagnosis-' + index, target, verified: true, uncertain: false }));
            saveResult();
        },
        intercept: (read: typeof onRead) => { onRead = read; },
        reopen(save = true) { if (save) store.save(); store.close(); store = new Store(db, project, root); engine = new Engine(store); delivery = new GitHubDelivery(store, engine, execute); job = delivery.jobs[0]; },
        get job(): TicketJob { return job; }, get store() { return store; }, get engine() { return engine; },
    };
}
