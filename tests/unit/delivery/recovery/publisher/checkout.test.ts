import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmdirSync, existsSync, symlinkSync, realpathSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { publisherCheckout } from '../../../../../server/delivery/recovery/publisher/checkout';

const dirs: string[] = [];
afterEach(() => { for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true }); });

function orphan() {
    const root = realpathSync(mkdtempSync(resolve(tmpdir(), 'publisher-test-')));
    dirs.push(root);
    const repo = resolve(root, 'repo'), worktree = repo + '-worktrees/5-test', branch = 'codex/5-test';
    const project = { repo, repository: 'example/project' };
    mkdirSync(repo);
    const git = (args: string[], cwd = repo) => execFileSync('git', ['--no-optional-locks', '-c', 'core.hooksPath=/dev/null', ...args], { cwd, encoding: 'utf8' });
    git(['init', '-q', '-b', 'main']);
    git(['remote', 'add', 'origin', 'https://github.com/example/project.git']);
    writeFileSync(resolve(repo, 'source'), 'published');
    git(['add', 'source']);
    git(['-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgSign=false', 'commit', '-qm', 'seed']);
    const head = git(['rev-parse', 'HEAD']).trim();
    git(['worktree', 'add', '-q', '-b', branch, worktree, head]);
    git(['update-ref', 'refs/remotes/origin/' + branch, head]);
    const inspect = (localHead = head) => publisherCheckout(project, { head: localHead, branch, worktree, key: 'GH-5' },
        async (_, args, options) => git(args, String(options?.cwd)), head);
    return { inspect, git, head, repo, worktree, orphan: () => rmSync(worktree, { recursive: true }) };
}

test('repopulates exactly one missing registered checkout without changing its head', async () => {
    const f = orphan();
    f.orphan();
    const proof = await f.inspect();
    expect(proof.absent).toBe(true);
    await proof.restore();
    expect((await f.inspect()).absent).toBe(false);
    expect(readFileSync(resolve(f.worktree, 'source'), 'utf8')).toBe('published');
    await expect(proof.restore()).rejects.toThrow();
});
test('retains a raced directory and its untracked work', async () => {
    const f = orphan();
    f.orphan();
    const proof = await f.inspect();
    mkdirSync(f.worktree);
    writeFileSync(resolve(f.worktree, 'source'), 'mine');
    await expect(proof.restore()).rejects.toThrow();
    expect(readFileSync(resolve(f.worktree, 'source'), 'utf8')).toBe('mine');
});
test.each(['staged', 'skip-worktree', 'competing', 'untracked'])('refuses %s work', async kind => {
    const f = orphan();
    if (kind === 'staged') f.git(['rm', '--cached', 'source'], f.worktree);
    if (kind === 'skip-worktree') f.git(['update-index', '--skip-worktree', 'source'], f.worktree);
    if (kind === 'competing') f.git(['branch', 'codex/5-other']);
    if (kind === 'untracked') writeFileSync(resolve(f.worktree, 'notes'), 'mine');
    else f.orphan();
    await expect(f.inspect()).rejects.toThrow();
});

test('checks all untracked paths even when Git normally hides them', async () => {
    const f = orphan();
    f.git(['config', 'status.showUntrackedFiles', 'no']);
    expect((await f.inspect()).absent).toBe(false);
    const notes = resolve(f.worktree, 'notes');
    writeFileSync(notes, 'mine');
    expect(f.git(['status', '--porcelain'], f.worktree)).toBe('');
    await expect(f.inspect()).rejects.toThrow('Cannot prove the sole published checkout');
    expect(readFileSync(notes, 'utf8')).toBe('mine');
});

test('checks the advanced local head against the published tracking ref and preserves a competing checkout', async () => {
    const f = orphan();
    const commit = ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgSign=false'];
    f.git([...commit, 'commit', '--allow-empty', '-qm', 'target']);
    f.git([...commit, 'merge', '--no-ff', 'main', '-m', 'approved merge'], f.worktree);
    const merged = f.git(['rev-parse', 'HEAD'], f.worktree).trim();
    expect(merged).not.toBe(f.head);
    expect((await f.inspect(merged)).absent).toBe(false);
    const other = f.repo + '-worktrees/5-other';
    f.git(['worktree', 'add', '-qb', 'other', other, f.head]);
    await expect(f.inspect(merged)).rejects.toThrow('Cannot prove the sole published checkout');
    expect(readFileSync(resolve(other, 'source'), 'utf8')).toBe('published');
    expect(f.git(['rev-parse', 'HEAD'], f.worktree).trim()).toBe(merged);
});

test.each(['legacy', 'empty', 'populated', 'linked', 'changed'])('checks %s worktree refs before restoring', async kind => {
    const f = orphan();
    f.orphan();
    const refs = resolve(f.repo, '.git/worktrees/5-test/refs');
    if (existsSync(refs)) rmdirSync(refs);
    if (kind === 'linked') {
        const target = resolve(f.repo, 'empty');
        mkdirSync(target);
        symlinkSync(target, refs);
    } else if (kind !== 'legacy') mkdirSync(refs);
    if (kind === 'populated') writeFileSync(resolve(refs, 'pending'), f.head);
    if (kind === 'linked' || kind === 'populated') {
        await expect(f.inspect()).rejects.toThrow('Cannot prove the sole published checkout');
    } else {
        const proof = await f.inspect();
        if (kind === 'changed') {
            rmdirSync(refs);
            await expect(proof.restore()).rejects.toThrow('Cannot prove the sole published checkout');
        } else {
            await proof.restore();
            expect((await f.inspect()).absent).toBe(false);
            return;
        }
    }
    expect(existsSync(f.worktree)).toBe(false);
});
