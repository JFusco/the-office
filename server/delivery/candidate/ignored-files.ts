import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import type { command } from '../../workers/process';

/** Git status omits ignored files. Preserve private files unless they are copies of the same local inputs. */
export async function protectIgnoredFiles(execute: typeof command, repo: string, worktree: string, evidencePaths: string[] = []) {
    const ignored = await execute('git', ['ls-files', '--others', '--ignored', '--exclude-standard', '--directory',
        '--no-empty-directory', '-z'], { cwd: worktree, timeout: 30000, readOnly: true });
    const physicalRoot = evidencePaths.length ? realpathSync(worktree) : worktree;
    const cited = evidencePaths.filter(Boolean).flatMap(path => {
        const absolute = resolve(worktree, path);
        try { return [absolute, realpathSync(absolute)]; }
        catch { return [absolute]; }
    });
    for (const name of ignored.split('\0').filter(Boolean)) {
        const local = resolve(worktree, name), physical = resolve(physicalRoot, name);
        if (cited.some(path => [local, physical].some(entry => path === entry || name.endsWith('/') && path.startsWith(entry + sep))))
            throw Error('The worktree has cited evidence in ignored files. Preserved for review.');
        if (/(^|\/)(node_modules|dist)\/$/.test(name) || name.startsWith('.husky/_/')) continue;
        const original = resolve(repo, name);
        if (/^[\w.-]+$/.test(name) && name !== '..' && name !== '.' &&
            lstatSync(local).isFile() && lstatSync(original, { throwIfNoEntry: false })?.isFile() &&
            lstatSync(local).size <= 1024 * 1024 && lstatSync(original).size === lstatSync(local).size &&
            readFileSync(local).equals(readFileSync(original))) continue;
        throw Error('The worktree has private ignored files. Preserved for review.');
    }
}
