import { checkout } from './checkout';
import { lstatSync, mkdirSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { command } from '../../workers/process';
import type { CommandOptions } from '../../workers/spawn-command';

export function privateFolder(parent: string, name: string) {
    const path = join(parent, name);
    if (!/^[a-z0-9-]+$/.test(name)) throw Error('Invalid workspace');
    if (!lstatSync(path, { throwIfNoEntry: false })) mkdirSync(path, { mode: 0o700 });
    const stat = lstatSync(path);
    if (realpathSync(path) !== path || !stat.isDirectory() || stat.uid !== process.getuid?.() || stat.mode & 0o077)
        throw Error('Private workspace unavailable');
    return path;
}

const literal = (path: string) => '(literal ' + JSON.stringify(path) + ')';
const tree = (path: string) => '(subpath ' + JSON.stringify(path) + ')';
function ancestors(path: string) {
    const parents = [];
    for (let dir = dirname(path); dir !== '/'; dir = dirname(dir)) parents.push(literal(dir));
    return parents;
}

/** Keep model commands and archive extraction inside the same disposable, credential-free boundary.
 * No host-side command ever reads a workspace file as configuration or executes a script from it. */
export async function experiment(cwd: string, script: string, execute = command, archive?: string, onOutput?: CommandOptions['onOutput']) {
    const sandbox = '/usr/bin/sandbox-exec', node = realpathSync(process.execPath);
    if (execute === command) {
        const stat = lstatSync(sandbox);
        if (process.platform !== 'darwin' || stat.uid !== 0 || !stat.isFile() || stat.mode & 0o022)
            throw Error('Isolation unavailable');
    }
    if (realpathSync(cwd) !== cwd || !lstatSync(cwd).isDirectory()) throw Error('Workspace moved');
    const bins = ['/bin','/usr/bin'];
    const git = ['/Library/Developer/CommandLineTools/usr/bin/git', '/Applications/Xcode.app/Contents/Developer/usr/bin/git'].find(path => {
        const stat = lstatSync(path, { throwIfNoEntry: false });
        return stat?.isFile() && stat.uid === 0 && !(stat.mode & 0o022) && realpathSync(path) === path;
    });
    const tools = git ? [git, node] : [node];
    const profile = [
        '(version 1)(deny default)(deny network*)(allow process-fork)(allow signal (target self))(allow sysctl-read)',
        '(allow process-exec ' + [...bins.map(tree), ...tools.map(literal)].join(' ') + ')',
        '(allow file-read-data (literal "/"))',
        '(allow file-read* ' + [...bins, '/usr/lib', '/usr/share', '/System', '/private/var/db/timezone'].map(tree).join(' ') +
            ' ' + [...tools, '/dev/null', '/dev/urandom', '/dev/random', ...(archive ? [archive] : [])].map(literal).join(' ') + ')',
        '(allow file-read-metadata ' + [...tools.flatMap(ancestors), ...ancestors(cwd)].join(' ') + ')',
        '(allow file-read* file-write* ' + tree(cwd) + ')(allow file-write* (literal "/dev/null"))',
    ].join('\n');
    const args = ['/bin/sh', '-c', script, ...(archive ? ['checkout', archive] : [])];
    const replaceEnv = { PATH: [...tools.map(dirname), ...bins].join(':'), HOME: cwd, TMPDIR: cwd, LC_ALL: 'C', CI: 'true',
        GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0', GIT_ALLOW_PROTOCOL: '' };
    return execute(sandbox, ['-p', profile, ...args], { cwd, replaceEnv, timeout: 60_000, terminateStragglers: true, onOutput });
}

/** Read only tracked source at a fixed commit, never the operator's edits, repository configuration or Git credentials. */
export async function snapshot(dir: string, name: 'project' | 'office', repo: string, ref: string, execute = command) {
    if (!/^(?:[a-f0-9]{40}|HEAD|refs\/remotes\/origin\/[\w./-]+)$/.test(ref)) throw Error('Missing source revision');
    const read = { cwd: repo, readOnly: true, timeout: 45_000, env: { GIT_NO_REPLACE_OBJECTS: '1', GIT_ALLOW_PROTOCOL: '' } };
    const sha = (await execute('git', ['rev-parse', '--verify', ref + '^{commit}'], read)).trim();
    if (!/^[a-f0-9]{40}$/.test(sha)) throw Error('Unverified source');
    const cwd = privateFolder(dir, 'work');
    await checkout(dir, name, repo, sha, execute, (script, archive) => experiment(cwd, script, execute, archive));
    return sha;
}
