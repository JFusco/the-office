import { afterEach, expect, test } from 'vitest';
import { existsSync, linkSync, mkdirSync, readFileSync, renameSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { detachedPath, directoryIdentity, removeScratch } from '../../../../server/delivery/candidate/remove-scratch';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

function detached() {
    const f = fakeGitHub(), job = f.candidate({ status: 'completed' });
    const evidence = f.artifactRoot(job), report = resolve(evidence, 'report.png');
    writeFileSync(report, 'QA evidence');
    const root = resolve(f.store.dataRoot, '.office-scratch-removals'), source = resolve(evidence, '.office-scratch');
    mkdirSync(root);
    mkdirSync(source);
    const target = { root, id: job.id, identity: directoryIdentity(source)!, rootIdentity: directoryIdentity(root)! };
    const path = detachedPath(target);
    renameSync(source, path);
    return { path, target, report, evidence };
}

test('a dependency tree is removed off-thread without following directory links or removing shared files', async () => {
    const { path, target, report, evidence } = detached();
    for (let packageId = 0; packageId < 32; packageId++) {
        const dir = resolve(path, 'node_modules', '.pnpm', 'package-' + packageId, 'node_modules', 'lib');
        mkdirSync(dir, { recursive: true });
        for (let i = 0; i < 32; i++) linkSync(report, resolve(dir, 'file-' + i));
        symlinkSync(evidence, resolve(dir, 'linked-evidence'), 'dir');
        symlinkSync(path, resolve(dir, 'cycle'), 'dir');
    }
    await removeScratch(target);
    expect(existsSync(path)).toBe(false);
    expect(readFileSync(report, 'utf8')).toBe('QA evidence');
});

test.each(['directory', 'link', 'linked parent'])('a staged path replaced by a %s is refused by the worker', async kind => {
    const { path, target, report, evidence } = detached();
    if (kind === 'linked parent') {
        renameSync(target.root, target.root + '-moved');
        symlinkSync(target.root + '-moved', target.root, 'dir');
    } else {
        renameSync(path, path + '-moved');
        if (kind === 'link') symlinkSync(evidence, path, 'dir');
        else mkdirSync(path);
    }
    writeFileSync(resolve(path, 'keep'), 'new');
    await expect(removeScratch(target)).rejects.toThrow();
    expect(readFileSync(resolve(path, 'keep'), 'utf8')).toBe('new');
    expect(readFileSync(report, 'utf8')).toBe('QA evidence');
});

test('the worker refuses a path outside the reserved disposal folder', async () => {
    const { target, path } = detached();
    await expect(removeScratch({ ...target, id: '../' + target.id })).rejects.toThrow('Invalid delivery scratch path');
    expect(existsSync(path)).toBe(true);
});
