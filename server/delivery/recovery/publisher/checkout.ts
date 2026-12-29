import { lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, resolve } from 'node:path';
import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import { readCandidate, repositoryOf } from '../../candidate/create-candidate';
import { originalGit, type Execute } from '../../publication/original-git';

type Candidate = Pick<TicketJob, 'head' | 'branch' | 'worktree' | 'key'>;
type Repo = { repo: string; repository: string };
const invalid = () => { throw Error('Cannot prove the sole published checkout, index and registration'); };

function owned(path: string, directory = false) {
    const stat = lstatSync(path);
    if (realpathSync(path) !== path || (directory ? !stat.isDirectory() : !stat.isFile() || stat.nlink !== 1)) invalid();
    return [stat.dev, stat.ino];
}

function registration(admin: string, worktree: string, branch: string, head: string) {
    const allowed = ['HEAD', 'ORIG_HEAD', 'COMMIT_EDITMSG', 'commondir', 'gitdir', 'index', 'logs', 'FETCH_HEAD', 'refs'];
    const contents = readdirSync(admin);
    if (contents.some(name => !allowed.includes(name))) invalid();
    // Newer Git initializes an empty per-worktree refs directory. No local ref state is recoverable here.
    const refs = resolve(admin, 'refs');
    const refsIdentity = contents.includes('refs') ? owned(refs, true) : null;
    if (refsIdentity && readdirSync(refs).length) invalid();
    const read = (name: string) => {
        const path = resolve(admin, name);
        owned(path);
        return readFileSync(path, 'utf8').trimEnd();
    };
    if (read('HEAD') !== 'ref: refs/heads/' + branch || read('gitdir') !== resolve(worktree, '.git') ||
        read('commondir') !== '../..' || read('logs/HEAD').split('\n').at(-1)?.split(' ')[1] !== head) invalid();
    const index = resolve(admin, 'index');
    return digest([owned(dirname(worktree), true), owned(admin, true), refsIdentity, owned(index), readFileSync(index)]);
}

/** A missing directory alone is never evidence that a checkout may be recreated. */
export async function publisherCheckout(project: Repo, candidate: Candidate, execute: Execute, publishedHead = candidate.head) {
    const { head, branch, worktree, key } = candidate, { repo } = project;
    const name = basename(worktree), prefix = key.slice(3) + '-';
    if (!/^GH-[1-9]\d*$/.test(key) || !name.startsWith(prefix) || !/^[0-9]+-[a-z0-9-]+$/.test(name) ||
        branch !== 'codex/' + name || worktree !== repo + '-worktrees/' + name) invalid();
    const admin = resolve(repo, '.git/worktrees', name);
    const git = originalGit(execute, repo);
    const proof = registration(admin, worktree, branch, head);
    const list = (await git(['worktree', 'list', '--porcelain', '-z'])).split('\0\0').filter(Boolean);
    const matches = list.filter(row => row.startsWith('worktree ' + repo + '-worktrees/' + prefix) ||
        row.includes('\0branch refs/heads/codex/' + prefix));
    const absent = !lstatSync(worktree, { throwIfNoEntry: false });
    const [path, tip, ref, ...flags] = matches[0]?.split('\0').filter(Boolean) ?? [];
    if (matches.length !== 1 || path !== 'worktree ' + worktree || tip !== 'HEAD ' + head ||
        ref !== 'branch refs/heads/' + branch || (absent ? flags.length !== 1 || !flags[0].startsWith('prunable ') : flags.length) ||
        repositoryOf(await git(['remote', 'get-url', 'origin'])) !== project.repository.toLowerCase() ||
        (await git(['for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads/codex/' + key.slice(3), 'refs/heads/codex/' + prefix + '*'])).trim() !== 'refs/heads/' + branch + ' ' + head ||
        (await git(['rev-parse', '--verify', 'refs/remotes/origin/' + branch])).trim() !== publishedHead) invalid();
    const index = await git(['--git-dir=' + admin, '--work-tree=' + worktree, 'ls-files', '-v', '--stage', '-z']);
    const tree = (await git(['ls-tree', '-rz', head])).split('\0').filter(Boolean);
    if (!tree.length || tree.some(row => !/^(100644|100755|120000) blob [0-9a-f]{40}\t/.test(row)) ||
        tree.map(row => 'H ' + row.replace(' blob ', ' ').replace('\t', ' 0\t') + '\0').join('') !== index) invalid();
    for (const row of tree.filter(row => row.startsWith('120000 '))) {
        const link = await git(['cat-file', 'blob', row.slice(12, 52)]);
        if (isAbsolute(link) || !resolve(dirname(resolve(worktree, row.slice(53))), link).startsWith(worktree + '/')) invalid();
    }
    if (!absent) {
        owned(worktree, true);
        owned(resolve(worktree, '.git'));
        if (readFileSync(resolve(worktree, '.git'), 'utf8').trimEnd() !== 'gitdir: ' + admin) invalid();
        const local = originalGit(execute, worktree);
        if (repositoryOf(await local(['remote', 'get-url', 'origin'])) !== project.repository.toLowerCase()) invalid();
        const snapshot = await readCandidate((_, args, options) => local(args, { timeout: options?.timeout,
            env: { GIT_OPTIONAL_LOCKS: '0' } }), worktree);
        if (snapshot.head !== head || snapshot.branch !== branch || snapshot.dirty) invalid();
    }
    const stable = () => {
        if (registration(admin, worktree, branch, head) !== proof) invalid();
    };
    stable();
    return { absent, restore: async () => {
        if (!absent || head !== publishedHead) invalid();
        stable();
        // Neither a raced directory nor a raced file can be overwritten. Leave partial work for inspection.
        mkdirSync(worktree, { mode: 0o700 });
        writeFileSync(resolve(worktree, '.git'), 'gitdir: ' + admin + '\n', { flag: 'wx', mode: 0o600 });
        await execute('git', ['checkout-index', '--all'], { cwd: worktree, timeout: 60000 });
    } };
}
