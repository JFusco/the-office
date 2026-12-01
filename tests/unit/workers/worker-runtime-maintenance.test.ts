import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { z } from 'zod';
import { QuotaRouting } from '../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../server/workers/quota/observations';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { DEVELOPER_MODEL } from '../../../server/workers/claude';
import { templateFor } from '../../../server/workers/maintenance-invocation';
import { ISOLATED_EDITOR_V2, isolatedEditorPolicy, offlineEditorPolicy, readerPolicy } from '../../../server/workers/maintenance-launch';
import { maintenanceEnrollment } from '../../../server/workers/maintenance-version';
import { maintenanceRoots } from '../../../server/workers/qualification/policy-templates';
import { currentPin, LaunchQualificationRefusal } from '../../../server/workers/launch-qualification';
import { fakeEnvironment, install, passingRecord, DIGEST } from './qualification/support';
import type { CommandOptions } from '../../../server/workers/spawn-command';
import { isDeepStrictEqual } from 'node:util';
import { CommandFailure } from '../../../server/workers/process';
import type { EditorNativeObserver } from '../../../server/workers/editor-native-observation';
import type { MaintenanceRun } from '../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const schema = z.object({ outcome: z.enum(['passed', 'blocked']), summary: z.string() }).strict();

function setup(record = true) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-runtime-maintenance-')), store = new Store(':memory:', projectById('cms-field-vocabulary'), root);
    store.state.paused = false;
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    if (record) install(store.dataRoot, passingRecord(templateFor('claude', { kind: 'reader' }, { officeData: '', home: '' }), ['draft-pr']), 'claude-reader');
    const calls: { program: string; args: string[]; options: any }[] = [];
    const execute = vi.fn(async (program: string, args: string[], options: any) => {
        calls.push({ program, args, options });
        if (options.failure) throw options.failure;
        const session = args[args.indexOf('--session-id') + 1];
        const events = [{ type: 'system', subtype: 'init', session_id: session, model: DEVELOPER_MODEL }, { type: 'assistant', session_id: session, message: { id: 'm', model: DEVELOPER_MODEL, content: [] } },
            { type: 'result', subtype: 'success', is_error: false, session_id: session, structured_output: { outcome: 'passed', summary: 'Draft content' }, modelUsage: { [DEVELOPER_MODEL]: {} }, usage: { input_tokens: 1, output_tokens: 1 } }];
        events.forEach(event => options.onLine?.(JSON.stringify(event)));
        return events.map(event => JSON.stringify(event)).join('\n');
    });
    const runtime = new WorkerRuntime(store, execute as any);
    runtime.qualification = fakeEnvironment();
    const run = (nativeObserver?: EditorNativeObserver) => runtime.run('developer', 'CMS maintenance · draft-pr\nWrite the draft content.', schema, { stage: 'draft-pr', readOnly: true, requestId: 'run-1', maintenance: { policy: readerPolicy(store.project.repo), nativeObserver } });
    return { store, calls, execute, run, runtime };
}

test('only the admitted v2 editor command receives the observer, with ordinary process and execution accounting', async () => {
    const f = setup(false);
    const fixture = mkdtempSync(resolve(tmpdir(), 'office-editor-native-observation-'));
    cleanup.push(() => rmSync(fixture, { recursive: true, force: true }));
    const worktree = resolve(fixture, 'clone'), gitDir = resolve(worktree, '.git');
    const source = resolve(fixture, 'source'), sourceGitDir = resolve(source, '.git');
    const scratch = resolve(fixture, 'scratch');
    mkdirSync(gitDir, { recursive: true });
    mkdirSync(sourceGitDir, { recursive: true });
    mkdirSync(scratch, { mode: 0o700 });
    const run: MaintenanceRun = {
        id: 'editor-run', publicationVersion: 2, acceptancePolicy: 'a'.repeat(64), requestedAt: '', startedAt: '',
        endedAt: '', status: 'working', weekly: true, stage: 'proposal', error: '', steps: [],
    };
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    const policy = offlineEditorPolicy(isolatedEditorPolicy({ worktree, gitDir, gitCommonDir: gitDir, branch: 'fixture' },
        { worktree: source, gitCommonDir: sourceGitDir }), maintenanceEnrollment(f.store.project.id, run)!, 'editor-attempt');
    const build = 'b'.repeat(64);
    const template = templateFor('claude', policy, maintenanceRoots());
    install(f.store.dataRoot, { ...passingRecord(template, ['proposal']), build }, ISOLATED_EDITOR_V2);
    f.runtime.qualification = { ...fakeEnvironment({ unenforceable: {} }), build: () => build };
    const observer = { spawned: vi.fn(), exited: vi.fn(), drained: vi.fn() };
    const worker = f.execute.getMockImplementation()!;
    const accountReads: CommandOptions[] = [];
    f.runtime.quota = new QuotaRouting(new QuotaObservations(f.store.db), async (execute, cwd) => {
        const key = await execute('claude', ['auth', 'status', '--json'], { cwd, readOnly: true });
        return { key, projects: f.store.dataRoot };
    });
    f.execute.mockImplementation(async (program, args, options: CommandOptions) => {
        if (args[0] === 'auth') { accountReads.push(options); return 'c'.repeat(64); }
        options.onSpawn?.(841);
        return worker(program, args, options);
    });

    await expect(f.runtime.run('developer', 'CMS maintenance · proposal', schema, {
        stage: 'proposal', requestId: run.id, maintenance: { policy, scratch, assertCurrent: () => {}, nativeObserver: observer },
    })).resolves.toMatchObject({ outcome: 'passed' });
    const work = f.store.state.workLog!.at(-1)!;
    expect(accountReads.length).toBeGreaterThan(0);
    expect(accountReads.every(options => options.editorNativeObservation === undefined)).toBe(true);
    expect(f.calls).toHaveLength(1);
    expect(f.calls[0].options.editorNativeObservation).toEqual({ workerId: work.id, observer });
    expect(work).toMatchObject({ processId: 841, executionStatus: 'completed' });
    expect(existsSync(resolve(f.store.dataRoot, 'sessions', work.id, 'execution-completion.json'))).toBe(true);
    const assignmentText = readFileSync(resolve(f.store.dataRoot, 'sessions', work.id, 'assignment.json'), 'utf8');
    expect(assignmentText).not.toContain('nativeObserver');
});

test('a qualified legacy reader does not forward an extra observer', async () => {
    const f = setup();
    const observer = { spawned: vi.fn(), exited: vi.fn(), drained: vi.fn() };
    await expect(f.run(observer)).resolves.toMatchObject({ outcome: 'passed' });
    expect(f.calls[0].options).not.toHaveProperty('editorNativeObservation');
});

test('a qualified maintenance reader waits on its own account and keeps its pinned route after the wait', async () => {
    const f = setup();
    const account = 'a'.repeat(64);
    const observed = new QuotaObservations(f.store.db);
    const now = f.store.clock.now();
    const until = new Date(now.getTime() + 60_000);
    observed.record({ worker: crypto.randomUUID(), account, project: 'other-project', replaySafe: true,
        at: now.toISOString(), until: until.toISOString(), window: 'seven_day', basis: 'provider' });
    const probes: CommandOptions[] = [];
    const launch = f.execute.getMockImplementation()!;
    const pin = currentPin('claude').path;
    const profile = resolve(f.store.dataRoot, 'fixture-profile');
    vi.stubEnv('CLAUDE_CONFIG_DIR', profile);
    cleanup.push(() => vi.unstubAllEnvs());
    f.execute.mockImplementation(async (program, args, options) => {
        if (args[0] !== 'auth') return launch(program, args, options);
        expect(program).toBe('claude');
        expect(args).toEqual(['auth', 'status', '--json']);
        probes.push(options);
        const matched = options.executablePath === pin && options.cwd === f.store.project.repo &&
            options.replaceEnv?.CLAUDE_CONFIG_DIR === profile && options.env === undefined;
        return matched ? account : '';
    });
    f.runtime.quota = new QuotaRouting(observed, async (execute, cwd) => {
        const key = await execute('claude', ['auth', 'status', '--json'], { cwd, readOnly: true });
        return key ? { key, projects: f.store.dataRoot } : undefined;
    });

    await expect(f.run()).rejects.toThrow('No qualified Codex route');
    expect(probes).toHaveLength(1);
    expect(f.calls).toHaveLength(0);
    vi.spyOn(f.store.clock, 'now').mockReturnValue(until);
    await expect(f.run()).resolves.toMatchObject({ outcome: 'passed' });
    expect(probes).toHaveLength(3);
    expect(f.calls).toHaveLength(1);
    const worker = f.calls[0];
    expect(worker).toMatchObject({ program: 'claude', options: {
        executablePath: pin, cwd: f.store.project.repo, replaceEnv: expect.any(Object),
    } });
    expect(probes.every(probe => probe.readOnly && probe.executablePath === worker.options.executablePath &&
        probe.cwd === worker.options.cwd && isDeepStrictEqual(probe.replaceEnv, worker.options.replaceEnv))).toBe(true);
});

test('a qualified launch keeps the logical provider and starts the exact pin with the qualified arguments, for each fresh session', async () => {
    const f = setup();
    await expect(f.run()).resolves.toMatchObject({ outcome: 'passed' });
    await expect(f.run()).resolves.toMatchObject({ outcome: 'passed' });
    expect(f.calls.map(call => [call.program, call.options.executablePath, call.options.cwd])).toEqual([['claude', currentPin('claude').path, f.store.project.repo], ['claude', currentPin('claude').path, f.store.project.repo]]);
    const [first, second] = f.calls.map(call => call.args[call.args.indexOf('--session-id') + 1]);
    expect(first).not.toBe(second);
    expect(f.calls[0].args).toContain('Read,Glob,Grep');
    const input: string = f.calls[0].options.input;
    expect(input).toContain('Your harness-authored assignment is this input');
    expect(input).not.toMatch(/api\/sessions|api\/knowledge\/lookup|per-command approval|COMPLETION CHECKPOINT|TWG commands/);
    const work = f.store.state.workLog!.at(-1)!;
    expect(JSON.parse(readFileSync(resolve(f.store.dataRoot, 'sessions', work.id, 'assignment.json'), 'utf8')).maintenancePolicy).toMatchObject({ id: 'claude-reader', kind: 'reader', cwd: f.store.project.repo });
    expect(JSON.parse(readFileSync(resolve(f.store.dataRoot, 'sessions', work.id, 'maintenance-launch.json'), 'utf8'))).toMatchObject({ policy: 'claude-reader', executable: { sha256: DIGEST } });
});

test('a missing qualification, changed binary or changed argument refuses with zero worker spawns', async () => {
    const missing = setup(false);
    await expect(missing.run()).rejects.toBeInstanceOf(LaunchQualificationRefusal);
    const changed = setup(); changed.store.state.paused = false;
    (changed as any).execute.mockClear();
    const runtime = new WorkerRuntime(changed.store, changed.execute as any); runtime.qualification = fakeEnvironment({ sha256: 'e'.repeat(64) });
    await expect(runtime.run('developer', 'x', schema, { stage: 'draft-pr', readOnly: true, requestId: 'run-1', maintenance: { policy: readerPolicy(changed.store.project.repo) } })).rejects.toThrow(/binary digest changed/);
    const unbound = setup();
    await expect(new WorkerRuntime(unbound.store, unbound.execute as any).run('developer', 'x', schema, { stage: 'proposal-review', readOnly: true, requestId: 'run-1', maintenance: { policy: readerPolicy(unbound.store.project.repo) } }))
        .rejects.toBeInstanceOf(LaunchQualificationRefusal);
    for (const f of [missing, changed, unbound]) expect(f.execute).toHaveBeenCalledTimes(0);
    const work = missing.store.state.workLog!.at(-1)!;
    expect(work.processId).toBeUndefined();
    expect(existsSync(resolve(missing.store.dataRoot, 'sessions', work.id, 'maintenance-launch.json'))).toBe(false);
});

test('a qualified launch replaces the service environment: provider sign-in variables stay, no agent socket, token or Git helper reaches the worker', async () => {
    vi.stubEnv('SSH_AUTH_SOCK', '/tmp/agent.sock'); vi.stubEnv('GH_TOKEN', 'gh-token'); vi.stubEnv('GITHUB_TOKEN', 'github-token'); vi.stubEnv('GIT_ASKPASS', '/bin/askpass');
    vi.stubEnv('CODEX_HOME', '/Users/office/.codex');
    cleanup.push(() => vi.unstubAllEnvs());
    const f = setup();
    await expect(f.run()).resolves.toMatchObject({ outcome: 'passed' });
    const options = f.calls[0].options;
    expect(options.env).toBeUndefined();
    expect(options.replaceEnv).toMatchObject({ HOME: process.env.HOME, PATH: process.env.PATH, CODEX_HOME: '/Users/office/.codex',
        GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0', GIT_CONFIG_KEY_0: 'credential.helper', GIT_CONFIG_VALUE_0: '' });
    for (const name of ['SSH_AUTH_SOCK', 'GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS']) expect(options.replaceEnv).not.toHaveProperty(name);
});

test('native Claude failure detail stays under the logical provider name', async () => {
    const f = setup();
    f.execute.mockImplementationOnce(async () => { throw new CommandFailure('claude exited 1: API overloaded', 'other', true); });
    await expect(f.run()).rejects.toThrow('claude exited 1: API overloaded');
});

test.each([
    ['tools', { tools: ['Read'] }],
    ['filesystem', { filesystem: { readable: ['/different'], writable: [], denied: [] } }],
    ['network', { network: { allowed: ['registry.example.test'] } }],
] as const)('a stale %s qualification refuses before the injected provider can start', async (field, change) => {
    const f = setup(false);
    const record = passingRecord(templateFor('claude', { kind: 'reader' }, { officeData: '', home: '' }), ['draft-pr']);
    install(f.store.dataRoot, { ...record, ...change }, 'claude-reader');
    await expect(f.run()).rejects.toMatchObject({ name: 'LaunchQualificationRefusal', mismatch: expect.stringContaining(field) });
    expect(f.execute).not.toHaveBeenCalled();
    expect(f.store.state.workLog!.at(-1)!.processId).toBeUndefined();
    install(f.store.dataRoot, record, 'claude-reader');
    await expect(f.run()).resolves.toMatchObject({ outcome: 'passed' });
    expect(f.execute).toHaveBeenCalledTimes(1);
});
