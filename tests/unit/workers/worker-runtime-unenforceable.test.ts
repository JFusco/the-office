import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { z } from 'zod';

// The module-level runner `WorkerRuntime.run` uses for helpers such as the QA model-policy route; no subprocess may start.
const helper = vi.hoisted(() => ({ command: vi.fn(async (_program: string, _args: string[]): Promise<string> => { throw new Error('no helper subprocess may start'); }) }));
vi.mock('../../../server/workers/process', async original => ({ ...await original<typeof import('../../../server/workers/process')>(), command: helper.command }));

import { QuotaRouting } from '../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../server/workers/quota/observations';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { templateFor } from '../../../server/workers/maintenance-invocation';
import { checksPolicy, editorPolicy, isolatedEditorPolicy } from '../../../server/workers/maintenance-launch';
import { maintenanceRoots } from '../../../server/workers/qualification/policy-templates';
import { fakeEnvironment, install, passingRecord } from './qualification/support';

const cleanup: (() => void)[] = [];
afterEach(() => { cleanup.splice(0).forEach(fn => fn()); helper.command.mockClear(); });
const schema = z.object({ outcome: z.enum(['passed', 'blocked']), summary: z.string() }).strict();

/** A CMS store with an owned linked-worktree candidate and a fresh private scratch, and an injected runner that records every spawn. */
function setup() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-runtime-unenforceable-')), store = new Store(':memory:', projectById('cms-field-vocabulary'), root);
    store.state.paused = false;
    const common = resolve(root, 'repo', '.git'), gitDir = resolve(common, 'worktrees', '1-x');
    mkdirSync(gitDir, { recursive: true });
    const worktree = mkdtempSync(resolve(tmpdir(), 'office-candidate-')), scratch = mkdtempSync(resolve(tmpdir(), 'office-scratch-'));
    cleanup.push(() => { store.close(); for (const dir of [root, worktree, scratch]) rmSync(dir, { recursive: true, force: true }); });
    const execute = vi.fn(async () => { throw new Error('no worker may start'); });
    const runtime = new WorkerRuntime(store, execute as any);
    runtime.qualification = fakeEnvironment();
    return { store, execute, runtime, binding: { worktree, branch: 'codex/1-x', gitDir, gitCommonDir: common }, scratch };
}

// The roles and stages production dispatches them with (`maintenance.ts`): the editor as developer, browser checks as QA.
test.each([
    ['claude-editor', 'developer', 'proposal'],
    ['codex-checks-browser', 'qa', 'browser-verification'],
] as const)('%s with a matching installed record is refused before the injected runner or any helper starts', async (policy, role, stage) => {
    const f = setup();
    const launch = policy === 'claude-editor' ? editorPolicy(f.binding) : checksPolicy(f.binding, true);
    install(f.store.dataRoot, passingRecord(templateFor(policy === 'claude-editor' ? 'claude' : 'codex', launch, maintenanceRoots()), [stage]), policy);
    await expect(f.runtime.run(role, `CMS maintenance · ${stage}`, schema, { stage, readOnly: false, requestId: 'run-1', maintenance: { policy: launch, scratch: f.scratch } }))
        .rejects.toMatchObject({ name: 'LaunchQualificationRefusal', stage, qualification: policy, mismatch: expect.stringMatching(/^unenforceable: /) });
    expect(f.execute).not.toHaveBeenCalled();
    expect(helper.command).not.toHaveBeenCalled();
    const work = f.store.state.workLog!.at(-1)!;
    expect(work.processId).toBeUndefined();
    expect(existsSync(resolve(f.store.dataRoot, 'sessions', work.id, 'maintenance-launch.json'))).toBe(false);
});

test('the private-clone editor is held in this build: a matching installed record still starts no provider or helper', async () => {
    const f = setup();
    const identify = vi.fn(async () => ({ key: 'a'.repeat(64), projects: f.scratch }));
    f.runtime.quota = new QuotaRouting(new QuotaObservations(f.store.db), identify);
    const clone = { worktree: f.scratch, branch: 'codex/1-x', gitDir: resolve(f.scratch, '.git'), gitCommonDir: resolve(f.scratch, '.git') };
    const launch = isolatedEditorPolicy(clone, { gitCommonDir: f.binding.gitCommonDir, worktree: f.binding.worktree });
    install(f.store.dataRoot, passingRecord(templateFor('claude', launch, maintenanceRoots()), ['proposal']), 'claude-editor-isolated');
    await expect(f.runtime.run('developer', 'CMS maintenance · proposal', schema, { stage: 'proposal', readOnly: false, requestId: 'run-1', maintenance: { policy: launch, scratch: f.scratch } }))
        .rejects.toMatchObject({ name: 'LaunchQualificationRefusal', stage: 'proposal', qualification: 'claude-editor-isolated', mismatch: expect.stringMatching(/^held: /),
            message: expect.stringMatching(/needs host qualification and then a change that lifts the hold/) });
    expect(identify).not.toHaveBeenCalled();
    expect(f.execute).not.toHaveBeenCalled();
    expect(helper.command).not.toHaveBeenCalled();
    expect(f.store.state.workLog!.at(-1)!.processId).toBeUndefined();
});

test('an enforceable QA checks launch still reaches its model route, so the refusal is what keeps browser checks from it', async () => {
    const f = setup();
    const launch = checksPolicy(f.binding, false);
    install(f.store.dataRoot, passingRecord(templateFor('codex', launch, maintenanceRoots()), ['package-verification']), 'codex-checks');
    await expect(f.runtime.run('qa', 'CMS maintenance · package-verification', schema, { stage: 'package-verification', readOnly: false, requestId: 'run-1', maintenance: { policy: launch, scratch: f.scratch } }))
        .rejects.toThrow();
    expect(helper.command).toHaveBeenCalledWith('python3', expect.arrayContaining(['model-policy']));
});

test('qualified package verification does not recover saved output after the provider fails', async () => {
    const f = setup();
    const stage = 'package-verification';
    const launch = checksPolicy(f.binding, false);
    install(f.store.dataRoot, passingRecord(templateFor('codex', launch, maintenanceRoots()), [stage]), 'codex-checks');
    const failure = new Error('max_output_tokens');
    let sessionDir = '';
    f.execute.mockImplementationOnce(async () => {
        const work = f.store.state.workLog!.at(-1)!;
        sessionDir = resolve(f.store.dataRoot, 'sessions', work.id);
        writeFileSync(resolve(sessionDir, 'completed-output.json'), JSON.stringify({ outcome: 'passed', summary: 'Fixture checks complete' }));
        throw failure;
    });

    await expect(f.runtime.run('qa', 'CMS maintenance · package-verification', schema, {
        stage, readOnly: false, officeQA: true, requestId: 'run-1',
        maintenance: { policy: launch, scratch: f.scratch },
    })).rejects.toBe(failure);

    expect(f.execute).toHaveBeenCalledTimes(1);
    expect(existsSync(resolve(sessionDir, 'maintenance-launch.json'))).toBe(true);
    expect(existsSync(resolve(sessionDir, 'completed-output.json'))).toBe(true);
    expect(existsSync(resolve(sessionDir, 'output-error.json'))).toBe(false);
    expect(existsSync(resolve(sessionDir, 'execution-completion.json'))).toBe(false);
    expect(f.store.state.events).not.toEqual(expect.arrayContaining([expect.objectContaining({ kind: 'worker-output-recovered' })]));
});
