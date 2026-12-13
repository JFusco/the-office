import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pushHookChain } from '../github/identity/push-destination';
import { currentWriteCredential } from '../github/identity/write-credential-scope';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { command } from '../workers/process';
import { pinnedPnpm } from './pinned-pnpm';

const gitBin = '/usr/bin/git';
const systemPath = [dirname(process.execPath), '/usr/bin', '/bin'].join(':');
const clean = { PATH: systemPath, HOME: '/var/empty', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_ATTR_NOSYSTEM: '1', GIT_NO_REPLACE_OBJECTS: '1', GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0',
    GRAPHIFY_SKIP_HOOK: '1', HUSKY: '1', LC_ALL: 'C', CI: 'true', npm_config_offline: 'true' };

/** Nothing from an App publication scope may reach the writer or a checkout. */
function local(execute: typeof command, program: string, args: string[], cwd: string, replaceEnv: Record<string, string>) {
    if (currentWriteCredential()) throw Error('Candidate creation cannot use a publication credential');
    return execute(program, args, { cwd, replaceEnv, timeout: 180_000 });
}

async function origin(git: (args: string[]) => Promise<string>) {
    const url = (await git(['remote', 'get-url', '--all', 'origin'])).trim();
    const expected = 'https://github.com/' + OFFICE_REPOSITORY;
    if (![expected, expected + '.git'].includes(url) || (await git(['remote', 'get-url', '--push', '--all', 'origin'])).trim() !== url)
        throw Error('One uncredentialed Office origin required');
    return url;
}

function hooks(cwd: string) {
    const proof = createHash('sha256');
    for (const file of ['.git/config', '.husky/_/h', ...['pre-commit', 'commit-msg', 'pre-push', 'post-commit'].flatMap(h => ['.husky/' + h, '.husky/_/' + h])]) {
        const path = join(cwd, file), stat = lstatSync(path);
        if (!stat.isFile() || stat.nlink !== 1 || realpathSync(path) !== path || stat.size > 128 * 1024 ||
            file.startsWith('.husky/') && file !== '.husky/_/h' && !(stat.mode & 0o100)) throw Error('Unbound Office hook');
        proof.update(file).update(String(stat.mode)).update(readFileSync(path));
    }
    for (const name of ['sh', 'node', 'git', 'pnpm'])
        if (lstatSync(join(cwd, 'node_modules/.bin', name), { throwIfNoEntry: false })) throw Error('Shadowed hook executable');
    return proof.digest('hex');
}

export type Author = { login: string; id: number };
export function commitIdentity(author: Author, seconds: number) {
    if (!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}\[bot\]$/.test(author.login) || !Number.isSafeInteger(author.id) || author.id <= 0)
        throw Error('A checked App bot identity is required');
    const name = author.login, email = author.id + '+' + name + '@users.noreply.github.com', when = seconds + ' +0000';
    const env = { GIT_AUTHOR_NAME: name, GIT_COMMITTER_NAME: name, GIT_AUTHOR_EMAIL: email, GIT_COMMITTER_EMAIL: email,
        GIT_AUTHOR_DATE: '@' + when, GIT_COMMITTER_DATE: '@' + when };
    const message = 'fix(ui): correct the reported display issue';
    return { env, message, head(tree: string, source: string) {
        const identity = name + ' <' + email + '> ' + when;
        const raw = ['tree ' + tree, 'parent ' + source, 'author ' + identity, 'committer ' + identity, '', message, ''].join('\n');
        return createHash('sha1').update('commit ' + Buffer.byteLength(raw) + '\0').update(raw).digest('hex');
    } };
}

/** A fresh independent object database. Never switch, install or commit in the operator's checkout. */
export async function candidateWorkspace(input: { repo: string; dir: string; source: string; branch: string; author: Author },
    execute: typeof command) {
    const { repo, dir, source, branch } = input;
    const parent = dirname(dir), info = lstatSync(parent);
    if (resolve(dir) !== dir || realpathSync(parent) !== parent || !info.isDirectory() || info.uid !== process.getuid?.() ||
        info.mode & 0o022 || realpathSync(repo) !== repo || repo === dir ||
        dir.startsWith(repo + '/') && !dir.startsWith(repo + '/.local/') || lstatSync(dir, { throwIfNoEntry: false }))
        throw Error('A new private candidate directory is required');
    const identity = commitIdentity(input.author, Math.floor(Date.now() / 1000));
    const sourceGit = (args: string[]) => local(execute, gitBin, args, repo, { ...clean });
    const url = await origin(sourceGit);
    if ((await sourceGit(['cat-file', '-t', source])).trim() !== 'commit') throw Error('Source commit unavailable');
    mkdirSync(dir, { mode: 0o700 });
    await local(execute, gitBin, ['clone', '--local', '--no-hardlinks', '--no-checkout', '--no-tags', '--template=', '--', repo, dir], parent, { ...clean });
    const checkDir = () => {
        if (realpathSync(dir) !== dir || realpathSync(join(dir, '.git')) !== join(dir, '.git') ||
            !lstatSync(join(dir, '.git')).isDirectory() || lstatSync(join(dir, '.git/objects/info/alternates'), { throwIfNoEntry: false }))
            throw Error('Candidate must have an independent Git directory');
    };
    checkDir();
    const home = join(dir, '.git/office-home');
    mkdirSync(home, { mode: 0o700 });
    const env = { ...clean, HOME: home, TMPDIR: home, ...identity.env };
    const git = (args: string[]) => local(execute, gitBin, args, dir, { ...env });
    await git(['remote', 'set-url', 'origin', url]);
    await git(['switch', '--no-track', '-c', branch, source]);
    if ((await git(['rev-parse', 'HEAD'])).trim() !== source || (await git(['status', '--porcelain'])).trim())
        throw Error('Candidate did not start clean at the exact source');
    const { packageManager: manager, scripts } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    if (scripts?.['verify:ci'] !== 'pnpm build && pnpm test' || scripts.build !== 'tsc --noEmit && vite build' ||
        scripts.test !== 'vitest run') throw Error('Unrecognized Office build or verification command');
    const root = join(homedir(), 'Library/pnpm');
    const pnpm = pinnedPnpm(manager);
    env.PATH = dirname(pnpm) + ':' + systemPath;
    if ((await local(execute, pnpm, ['--version'], dir, { ...env })).trim() !== manager.slice(5)) throw Error('Wrong pinned package manager');
    await local(execute, pnpm, ['install', '--offline', '--ignore-scripts', '--frozen-lockfile', '--prod=false',
        '--package-import-method=copy', '--store-dir', join(root, 'store'),
        '--config.cache-dir=' + join(homedir(), 'Library/Caches/pnpm')], dir, { ...env });
    await local(execute, process.execPath, ['node_modules/husky/bin.js'], dir, { ...env });
    const guard = hooks(dir);
    const inspect = () => pushHookChain((_program, args) => git(args), dir);
    const chain = await inspect();
    const verify = async (head: string) => {
        checkDir();
        if (hooks(dir) !== guard || (await git(['config', '--local', '--get', 'core.hooksPath'])).trim() !== '.husky/_' ||
            await inspect() !== chain || await origin(git) !== url || (await git(['symbolic-ref', 'HEAD'])).trim() !== 'refs/heads/' + branch ||
            (await git(['rev-parse', 'HEAD'])).trim() !== head) throw Error('Candidate ownership, origin, hooks or HEAD changed');
    };
    await verify(source);
    return { git, verify, identity, pnpm };
}
