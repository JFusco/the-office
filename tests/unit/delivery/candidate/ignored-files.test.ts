import { afterEach, expect, test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { protectIgnoredFiles } from '../../../../server/delivery/candidate/ignored-files';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);
test('generated directories and identical config copies are disposable, unique local inputs are kept', async () => {
    const f = fakeGitHub(), { worktree } = f.candidate();
    const check = () => protectIgnoredFiles(async () =>
        'node_modules/\0web/ui/dist/\0.husky/_/pre-commit\0.env.local\0', f.repo, worktree);
    writeFileSync(resolve(worktree, '.env.local'), 'private');
    await expect(check()).rejects.toThrow('private ignored files');
    writeFileSync(resolve(f.repo, '.env.local'), 'another');
    await expect(check()).rejects.toThrow('private ignored files');
    writeFileSync(resolve(f.repo, '.env.local'), 'private');
    await check();
    await protectIgnoredFiles(async () => 'dist/\0', f.repo, worktree, ['dist-notes/report.png']);
    await expect(protectIgnoredFiles(async () => '.env.local\0', f.repo, worktree, ['.env.local'])).rejects.toThrow('cited evidence');
    await expect(protectIgnoredFiles(async () => 'screenshots/\0', f.repo, worktree)).rejects.toThrow('Preserved');
});
