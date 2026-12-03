import { randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { spawnCommand } from '../../../../../server/workers/spawn-command';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import { candidateStatusSandbox } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';
import { assertProtectedStatus } from './checkout-status-fixture';
import { prewriterFixture, providerFixture } from './provider-fixture';

type Shape = 'merge' | 'squash-one' | 'squash' | 'rebase' | 'fixed-boundary' | 'independent-fix' | 'gitlinks';
export type FixtureOptions = {
    shape?: Shape;
    stale?: 'merge-present' | 'merge-missing' | 'head-missing';
    queued?: boolean;
    history?: number;
    lockChanges?: number;
    recurrence?: boolean;
    sideParent?: boolean;
    realCandidate?: boolean;
    payloadBytes?: number;
};

export function syntheticGit(cwd: string, args: string[], input?: string) {
    return execFileSync('/usr/bin/git', args, {
        cwd, input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'],
        env: { PATH: '/usr/bin:/bin', HOME: cwd, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' },
    }).trimEnd();
}

function scratchFiles(path: string): number[] {
    const stat = lstatSync(path);
    return stat.isDirectory() ? readdirSync(path).flatMap(name => scratchFiles(resolve(path, name))) : [stat.size];
}

function createOrigin(f: ReturnType<typeof providerFixture>, options: FixtureOptions) {
    const shape = options.shape ?? 'merge', origin = resolve(f.root, 'origin.git');
    const git = (args: string[], input?: string) => syntheticGit(f.root, args, input);
    git(['init', '--bare', '--initial-branch=main', origin]);
    const data = (bytes: string) => 'data ' + Buffer.byteLength(bytes) + '\n' + bytes + '\n';
    const lock = (v: number, tag = '') => "lockfileVersion: '9.0'\n# " + tag + '\npackages:\n  ' + f.record.package + '@' + v + '.0.0: {}\nsnapshots:\n  ' + f.record.package + '@' + v + '.0.0: {}\n';
    let mark = 0;
    const commands: string[] = [];
    const blob = (bytes: string) => {
        const id = ':' + ++mark;
        commands.push('blob\nmark ' + id + '\n' + data(bytes));
        return id;
    };
    const changes = (path: string, bytes: string) => 'M 100644 ' + blob(bytes) + ' ' + path;
    const lockfile = (v: number, tag?: string) => changes('pnpm-lock.yaml', lock(v, tag));
    const payload = (bytes: string) => changes('payload.bin', bytes);
    const gitlink = (letter: string) => 'M 160000 ' + letter.repeat(40) + ' vendor/sub';
    const commit = (ref: string, parent: string | undefined, files: string[], other?: string) => {
        const id = ':' + ++mark;
        commands.push('commit ' + ref + '\nmark ' + id + '\ncommitter Fixture <test@example.invalid> ' + (1700000000 + mark) +
            ' +0000\n' + data('Synthetic commit ' + mark) + (parent ? 'from ' + parent + '\n' : '') +
            (other ? 'merge ' + other + '\n' : '') + files.join('\n') + '\n\n');
        return id;
    };
    const main = 'refs/heads/main', pullRef = 'refs/pull/' + f.owner.pr + '/head';
    const startRef = 'refs/heads/checkout-start', landedRef = 'refs/heads/checkout-landed', firstRef = 'refs/heads/pr-first';
    const base = commit(startRef, undefined, [lockfile(1), payload('old\0bytes'), ...(options.payloadBytes ? [changes('random.txt', randomBytes(options.payloadBytes).toString('base64'))] : []), ...(shape === 'gitlinks' ? [gitlink('1')] : [])]);
    const one = shape === 'squash-one';
    const first = commit(firstRef, base, [lockfile(2), ...(one ? [payload('new\0bytes')] : []), ...(shape === 'gitlinks' ? [gitlink('2')] : [])]);
    const pr = one ? first : commit(pullRef, first, [payload('new\0bytes')]);
    if (one) commands.push('reset ' + pullRef + '\nfrom ' + first + '\n\n');
    const alreadyFixed = shape === 'fixed-boundary' || shape === 'independent-fix';
    const before = commit('refs/heads/pre-update', base, [changes('target.txt', 'independent target work'), ...(alreadyFixed ? [lockfile(2)] : [])]);
    const next = shape === 'rebase' ? commit('refs/heads/rebase-first', before, [lockfile(2)]) :
        shape === 'fixed-boundary' ? commit('refs/heads/rebase-first', before, [lockfile(1)]) : before;
    const merge = commit(landedRef, next, [
        ...(shape === 'rebase' || shape === 'independent-fix' ? [] : [lockfile(2)]), payload('new\0bytes'),
        ...(shape === 'gitlinks' ? [gitlink('3')] : []),
    ], shape === 'merge' ? pr : undefined);
    let tip = options.sideParent ? commit('refs/heads/side-parent', before, [lockfile(2)], merge) : merge;
    if (options.recurrence) tip = commit('refs/heads/recurrence', tip, [lockfile(1)]);
    for (let i = 0; i < (options.history ?? 0); i++) {
        tip = commit('refs/heads/target-tail', tip, [changes('tail.txt', 'Tail ' + i), ...(i < (options.lockChanges ?? 0) ? [lockfile(2, String(i))] : [])]);
    }
    tip = commit(main, tip, options.recurrence ? [lockfile(2)] : [changes('later.txt', 'Separate work')]);
    git(['--git-dir=' + origin, 'fast-import', '--quiet'], commands.join('') + 'done\n');
    const [start, firstHead, head, previous, landing, target] = git(['--git-dir=' + origin, 'rev-parse',
        startRef, firstRef, pullRef, 'refs/heads/pre-update', landedRef, main]).split('\n');
    return { start, firstHead, head, previous, landing, target, origin, one };
}

/** Keep the production fetch visible to the fixture, then substitute only the local upload-pack transport. */
export function localUploadPack(origin: string, runner: Execute = spawnCommand): Execute {
    return (program, args, options) => {
        const url = args.findIndex(arg => arg.startsWith('https://github.com/'));
        if (basename(program) !== 'git' || !args.includes('fetch') || url < 0) return runner(program, args, options);
        const local = [...args];
        local[url] = origin;
        return runner(program, local, { ...options, replaceEnv: { ...options?.replaceEnv, GIT_ALLOW_PROTOCOL: 'file' } });
    };
}

export function realHistoryFixture(options: FixtureOptions = {}) {
    // An open accepted PR read allows a subsequently changed covering head, while the original candidate stays exact.
    const seed = options.queued ? prewriterFixture() : providerFixture(true);
    const graph = createOrigin(seed, options);
    const f = options.realCandidate ? providerFixture(true, { candidateHead: graph.start }) : seed;
    f.store.clock = { now: () => new Date('2026-12-02T12:00:00Z'), monotonic: () => performance.now() };
    const { repo, job } = f;
    const git = (args: string[], cwd = repo) => syntheticGit(cwd, args);
    rmSync(resolve(repo, '.git'), { recursive: true, force: true });
    git(['init', '--initial-branch=main']);
    const localTip = options.stale === 'merge-missing' ? graph.start :
        options.stale === 'merge-present' ? graph.landing : graph.target;
    git(['-c', 'fetch.unpackLimit=1000', 'fetch', '--no-tags', graph.origin, localTip]);
    git(['switch', '-C', 'main', localTip]);
    if (!options.stale && options.shape !== 'merge') git(['fetch', '--no-tags', graph.origin, graph.head]);
    git(['remote', 'add', 'origin', 'https://github.com/' + f.store.project.repository + '.git']);
    git(['config', 'diff.ignoreSubmodules', 'all']);
    Object.assign(f.owner, { head: graph.head, mergeCommit: graph.landing });
    Object.assign(f.pr, { merge_commit_sha: graph.landing, commits: graph.one ? 1 : 2 });
    f.pr.head.sha = graph.head;
    f.state.targetTip = graph.target;
    f.history.commits = graph.one ? [{ sha: graph.head, parents: [{ sha: graph.start }] }] : [
        { sha: graph.firstHead, parents: [{ sha: graph.start }] }, { sha: graph.head, parents: [{ sha: graph.firstHead }] }
    ];
    f.history.activities = [{
        id: 71, before: graph.previous, after: graph.landing, ref: 'refs/heads/main', activity_type: 'pr_merge',
        timestamp: f.pr.merged_at, actor: f.pr.merged_by,
    }];
    // Keep the existing synthetic checkout and publication receipts for the stopped observation.
    // The linked-checkout fixture below exercises native status separately.
    const candidate = options.realCandidate ? realCandidateCheckout(f, repo, graph.origin, graph.start) : undefined;
    if (!options.queued && !candidate) {
        const admin = resolve(repo, '.git', 'worktrees', 'candidate');
        mkdirSync(admin, { recursive: true });
        writeFileSync(resolve(admin, 'gitdir'), resolve(job.worktree, '.git') + '\n');
    }
    if (!options.queued) f.assess();
    const downloads: { args: string[]; cwd: string; retained: number; largest: number }[] = [];
    const diffs: Buffer[] = [];
    const local = localUploadPack(graph.origin);
    const nativeRunner: Execute = async (program, args, opts) => {
        if (args.includes('fetch')) {
            const entry = { args, cwd: opts!.cwd!, retained: 0, largest: 0 };
            downloads.push(entry);
            try { return await local(program, args, opts); }
            finally {
                const files = scratchFiles(dirname(entry.cwd));
                entry.retained = files.reduce((total, size) => total + size, 0);
                entry.largest = files.reduce((largest, size) => Math.max(largest, size), 0);
            }
        }
        const output = await local(program, args, opts);
        if (args.includes('diff') && opts?.stdoutPath) diffs.push(readFileSync(opts.stdoutPath));
        return output;
    };
    const execute: Execute = (program, args, opts) => {
        if (program === candidateStatusSandbox && candidate && opts?.cwd === candidate.path) {
            assertProtectedStatus(program, args);
            return nativeRunner(program, args, opts);
        }
        return basename(program) === 'git' && args[0] !== 'ls-remote' &&
            (program !== 'git' || candidate || opts?.cwd === repo && (args[0] !== 'worktree' && !args.includes('--git-common-dir')))
            ? nativeRunner(program, args, opts) : f.execute(program, args, opts);
    };
    f.delivery.execute = execute;
    const snapshot = () => ({
        index: readFileSync(resolve(repo, '.git/index')),
        files: [readFileSync(resolve(repo, 'pnpm-lock.yaml')), readFileSync(resolve(repo, 'payload.bin'))],
        refs: git(['show-ref']),
        filesOnDisk: readdirSync(resolve(repo, '.git', 'objects')).map(name => name + ':' + readdirSync(resolve(repo, '.git', 'objects', name)).sort().join(',')),
    });
    return { ...f, graph, git, execute, downloads, diffs, snapshot, localTip, candidate };
}

export function realCandidateCheckout(f: ReturnType<typeof providerFixture>, repo: string, origin: string, base: string) {
    const path = f.job.worktree, git = (args: string[], cwd = repo) => syntheticGit(cwd, args);
    rmSync(path, { recursive: true, force: true });
    git(['fetch', '--no-tags', origin, base]);
    git(['worktree', 'add', '-b', f.job.branch, path, base]);
    const admin = git(['rev-parse', '--absolute-git-dir'], path);
    const file = resolve(path, 'pnpm-lock.yaml'), index = resolve(admin, 'index');
    utimesSync(file, 1, 1); // An ordinary status would refresh this index's stale stat data.
    chmodSync(index, 0o600);
    return { path, file, index, exists: () => existsSync(index) };
}
