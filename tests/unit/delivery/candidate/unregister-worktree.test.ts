import { afterEach, expect, test } from 'vitest';
import { existsSync, mkdirSync, renameSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { registrationPath, unregisterWorktree } from '../../../../server/delivery/candidate/unregister-worktree';
import { purgeRemoved, removedRoot } from '../../../../server/delivery/candidate/move-aside';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);
test('a later poll reaps only a confirmed removal, including when no other candidate finishes', async () => {
    const f = fakeGitHub(), job = f.candidate(), root = removedRoot(f.repo);
    f.state.fail = program => program === 'rm';
    await unregisterWorktree(f.execute, f.repo, job.worktree, async () => [], () => {}, false);
    await new Promise<void>(done => setImmediate(done));
    expect(existsSync(root)).toBe(true);
    const other = resolve(root, 'notes');
    writeFileSync(other, 'keep');
    f.state.fail = () => false;
    purgeRemoved(f.execute, f.repo);
    await new Promise<void>(done => setImmediate(done));
    expect(existsSync(other)).toBe(true);
    expect(f.state.calls.filter(c => c.startsWith('rm '))).toHaveLength(2);
    expect(f.state.calls.some(c => c.includes('worktree prune'))).toBe(false);
});

test('failure restores the original and a symlinked disposal directory is never followed', async () => {
    const f = fakeGitHub(), job = f.candidate(), root = removedRoot(f.repo);
    f.state.fail = (_program, args) => args[1] === 'remove';
    const remove = () => unregisterWorktree(f.execute, f.repo, job.worktree, async () => [], () => {}, false);
    await expect(remove()).rejects.toThrow('restored in place');
    expect(existsSync(job.worktree)).toBe(true);
    symlinkSync(f.repo, root, 'dir');
    await expect(remove()).rejects.toThrow('Unsafe');
    expect(existsSync(job.worktree)).toBe(true);
    purgeRemoved(f.execute, f.repo);
    expect(f.state.calls.some(c => c.startsWith('rm '))).toBe(false);
});

test('an aliased sibling is refused, an empty real sibling is trimmed, and concurrent work survives', () => {
    const f = fakeGitHub(), job = f.candidate(), parent = dirname(job.worktree);
    purgeRemoved(f.execute, f.repo);
    expect(existsSync(job.worktree)).toBe(true);
    renameSync(parent, parent + '-saved');
    symlinkSync(parent + '-saved', parent, 'dir');
    expect(() => registrationPath(job.worktree)).toThrow('changed');
    const other = resolve(f.root, 'another');
    mkdirSync(other + '-worktrees');
    purgeRemoved(f.execute, other);
    expect(existsSync(other + '-worktrees')).toBe(false);
});
