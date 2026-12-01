import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { digest } from '../../../../server/maintenance/verification/policy';
import { sampledWitnessFactory } from '../../../../server/maintenance/publication/sampled-witness-policy';
import type { Store } from '../../../../server/store/store';

const roots: string[] = [];
afterEach(() => { for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true }); });
const pins = { mode: 'scheduled-metadata-v2', interpreterSha256: '1'.repeat(64),
    frameworkSha256: '2'.repeat(64), selectSha256: '3'.repeat(64), kernelVersionSha256: '4'.repeat(64), productBuild: '24D70' };

function fixture(watch: unknown) {
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'maintenance-watch-policy-')));
    roots.push(root);
    const dataRoot = join(root, 'data'), tools = join(root, 'tools'), policies = join(dataRoot, 'maintenance-v2', 'verification');
    mkdirSync(policies, { recursive: true, mode: 0o700 });
    mkdirSync(tools, { mode: 0o700 });
    const pin = (name: string) => {
        const path = join(tools, name);
        writeFileSync(path, name, { mode: 0o600 });
        return { path, sha256: digest(name) };
    };
    const rule = pin('rule'), validator = pin('validator'), base = 'a'.repeat(40);
    const step = (id: string, args: string[]) => ({ id, args, program: validator.path, timeoutMs: 1000 });
    const manifest = JSON.stringify({ version: 1, base, git: pin('git'), sandbox: pin('sandbox'),
        readRoots: [tools], trustedFiles: [rule], executables: [validator], baselineFiles: [{ path: 'rule', sha256: rule.sha256 }],
        lintStaged: step('lint', ['--config', rule.path]), commitMessage: step('message', ['--config', rule.path, '{message}']),
        checks: [step('check', [])], editorWatch: watch });
    const policyDigest = digest(manifest), file = join(policies, policyDigest + '.json');
    writeFileSync(file, manifest, { mode: 0o600 });
    const editor = { identity: 'clone', base, sampledWatch: { cloneId: 'clone', attemptId: 'attempt', policyDigest } };
    const store = { dataRoot, project: { repo: join(root, 'origin') } } as Store;
    const open = vi.fn(() => ({ exchange: async () => ({ seq: 1 }), close: async () => {} }));
    return { editor, file, open, factory: sampledWitnessFactory(store, editor, open) };
}

test('each supervisor opens only the three pins selected by the original protected manifest', async () => {
    const f = fixture(pins);
    await f.factory().arm([], 1000);
    expect(f.open).toHaveBeenCalledExactlyOnceWith(pins);
    writeFileSync(f.file, '{}');
    await expect(f.factory().arm([], 1000)).rejects.toThrow();
    expect(f.open).toHaveBeenCalledTimes(1);
});

test.each([undefined, 'scheduled-metadata-v2', { ...pins, selectSha256: 'missing' }, { ...pins, path: '/tmp/other' }, { ...pins, productBuild: 'unqualified' }])(
    'an absent, incomplete or unrecognized binding never opens the observer', async selected => {
        const f = fixture(selected);
        await expect(f.factory().arm([], 1000)).rejects.toThrow();
        expect(f.open).not.toHaveBeenCalled();
    });

test('a replaced clone cannot open the recorded observer', async () => {
    const f = fixture(pins);
    f.editor.identity = 'replacement';
    await expect(f.factory().arm([], 1000)).rejects.toThrow();
    expect(f.open).not.toHaveBeenCalled();
});
