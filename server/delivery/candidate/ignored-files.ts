import { lstatSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { command } from '../../workers/process';

/** Git status omits ignored files. Preserve private files unless they are copies of the same local inputs. */
export async function protectIgnoredFiles(execute: typeof command, repo: string, worktree: string) {
    const ignored = await execute('git', ['ls-files', '--others', '--ignored', '--exclude-standard', '--directory',
        '--no-empty-directory', '-z'], { cwd: worktree, timeout: 30000, readOnly: true });
    for (const name of ignored.split('\0').filter(Boolean)) {
        if (/(^|\/)(node_modules|dist)\/$/.test(name) || name.startsWith('.husky/_/')) continue;
        const local = resolve(worktree, name), original = resolve(repo, name);
        if (/^[\w.-]+$/.test(name) && name !== '..' && name !== '.' &&
            lstatSync(local).isFile() && lstatSync(original, { throwIfNoEntry: false })?.isFile() &&
            lstatSync(local).size <= 1024 * 1024 && lstatSync(original).size === lstatSync(local).size &&
            readFileSync(local).equals(readFileSync(original))) continue;
        throw Error('The worktree has private ignored files. Preserved for review.');
    }
}
