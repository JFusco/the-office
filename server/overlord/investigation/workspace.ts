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
    const profile = [
        '(version 1)(deny default)(deny network*)(allow process-fork)(allow signal (target self))(allow sysctl-read)',
        '(allow process-exec ' + [...bins.map(tree), literal(node)].join(' ') + ')',
        '(allow file-read-data (literal "/"))',
        '(allow file-read* ' + [...bins, '/usr/lib', '/usr/share', '/System', '/private/var/db/timezone'].map(tree).join(' ') +
            ' ' + [node, '/dev/null', '/dev/urandom', '/dev/random', ...(archive ? [archive] : [])].map(literal).join(' ') + ')',
        '(allow file-read-metadata ' + [...ancestors(node), ...ancestors(cwd)].join(' ') + ')',
        '(allow file-read* file-write* ' + tree(cwd) + ')(allow file-write* (literal "/dev/null"))',
    ].join('\n');
    const args = archive ? ['/usr/bin/tar', '-xf', archive, '--no-same-owner', '--no-same-permissions'] : ['/bin/sh', '-c', script];
    const replaceEnv = { PATH: [...bins, dirname(node)].join(':'), HOME: cwd, TMPDIR: cwd, LC_ALL: 'C', CI: 'true' };
    return execute(sandbox, ['-p', profile, ...args], { cwd, replaceEnv, timeout: 60_000, terminateStragglers: true, onOutput });
}

/** Read only tracked source at a fixed commit, never the operator's edits, repository configuration or Git credentials. */
export async function snapshot(dir: string, name: 'project' | 'office', repo: string, ref: string, execute = command) {
    if (!/^(?:[a-f0-9]{40}|HEAD|refs\/remotes\/origin\/[\w./-]+)$/.test(ref)) throw Error('Missing source revision');
    const read = { cwd: repo, readOnly: true, timeout: 45_000 };
    const sha = (await execute('git', ['rev-parse', '--verify', ref + '^{commit}'], read)).trim();
    if (!/^[a-f0-9]{40}$/.test(sha)) throw Error('Unverified source');
    const archive = join(dir, name + '.tar');
    await execute('git', ['archive', '--format=tar', '--prefix=' + name + '/', sha, '--', '.',
        ...['.env*','*.pem','*.key','*.p12','.npmrc','*.sqlite*','*.db','.local','graphify-out','wiki','node_modules','*.lockb']
            .map(path => ':(exclude)' + path)], { ...read, stdoutPath: archive, stdoutLimit: 128 * 1024 * 1024 });
    await experiment(privateFolder(dir, 'work'), '', execute, archive);
    return sha;
}
