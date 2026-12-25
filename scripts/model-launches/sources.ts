import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { discover, type Site } from './discover.ts';

export function production(file: string) {
    return !/^(?:tests|graphify-out|wiki|docs)\//.test(file)
        && (/\.(?:[cm]?[jt]sx?|py|rb|sh|bash|zsh|command)$/.test(file) ||
            /(^|\/)package\.json$|^\.github\/.*\.ya?ml$|^\.husky\//.test(file));
}

export function scan(root: string) {
    const git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
    const revision = git('rev-parse', 'HEAD').trim();
    const files = git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter(production).sort();
    const sites: Site[] = [];
    for (const file of files) {
        const path = resolve(realpathSync(root), file);
        if (realpathSync(path) !== path) throw Error('Refusing linked audit input');
        sites.push(...discover(file, readFileSync(path, 'utf8')));
    }
    return { revision, files: files.length, sites };
}
