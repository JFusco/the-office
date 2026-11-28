import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { z } from 'zod';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { templateFor } from '../../../server/workers/maintenance-invocation';
import { checksPolicy, editorPolicy } from '../../../server/workers/maintenance-launch';
import { maintenanceRoots } from '../../../server/workers/qualification/policy-templates';
import { fakeEnvironment, install, passingRecord } from './qualification/support';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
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

test.each([
    ['claude-editor', 'developer', 'proposal'],
    ['codex-checks-browser', 'lead', 'browser-verification'],
] as const)('%s with a matching installed record is refused before the injected runner starts anything', async (policy, role, stage) => {
    const f = setup();
    const launch = policy === 'claude-editor' ? editorPolicy(f.binding) : checksPolicy(f.binding, true);
    install(f.store.dataRoot, passingRecord(templateFor(policy === 'claude-editor' ? 'claude' : 'codex', launch, maintenanceRoots()), [stage]), policy);
    await expect(f.runtime.run(role, `CMS maintenance · ${stage}`, schema, { stage, readOnly: false, requestId: 'run-1', maintenance: { policy: launch, scratch: f.scratch } }))
        .rejects.toMatchObject({ name: 'LaunchQualificationRefusal', stage, qualification: policy, mismatch: expect.stringMatching(/^unenforceable: /) });
    expect(f.execute).not.toHaveBeenCalled();
    const work = f.store.state.workLog!.at(-1)!;
    expect(work.processId).toBeUndefined();
    expect(existsSync(resolve(f.store.dataRoot, 'sessions', work.id, 'maintenance-launch.json'))).toBe(false);
});
