import { afterEach, expect, test } from 'vitest';
import { existsSync, mkdirSync, readdirSync, renameSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { registrationPath, unregisterWorktree } from '../../../../server/delivery/candidate/unregister-worktree';
import { candidateDirectoryIdentity, purgeRemoved, removedRoot } from '../../../../server/delivery/candidate/move-aside';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { Coordinator } from '../../../../server/scheduling/coordination';

afterEach(cleanupFakes);
test('a later poll reaps only a confirmed removal, including when no other candidate finishes', async () => {
    const f = fakeGitHub(), job = f.candidate(), root = removedRoot(f.repo);
    f.state.fail = program => program === 'rm';
    await unregisterWorktree(f.execute, f.repo, job.worktree, async () => [], () => {}, false, candidateDirectoryIdentity(job.worktree));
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
    const registered = async () => [['worktree ' + registrationPath(job.worktree)]];
    const remove = () => unregisterWorktree(f.execute, f.repo, job.worktree, registered, () => {}, false, candidateDirectoryIdentity(job.worktree));
    await expect(remove()).rejects.toThrow('restored in place');
    expect(existsSync(job.worktree)).toBe(true);
    symlinkSync(f.repo, root, 'dir');
    await expect(remove()).rejects.toThrow('Unsafe');
    expect(existsSync(job.worktree)).toBe(true);
    purgeRemoved(f.execute, f.repo);
    expect(f.state.calls.some(c => c.startsWith('rm '))).toBe(false);
});

test.each([true, false])('an unavailable first registration read is retried after Git removal (second read succeeds=%s)', async readable => {
    const f = fakeGitHub(), job = f.candidate(), root = removedRoot(f.repo);
    let reads = 0;
    const registered = async () => {
        if (++reads === 1 || !readable) throw Error('read-back unavailable');
        return [];
    };
    const removal = unregisterWorktree(f.execute, f.repo, job.worktree, registered, () => {}, false, candidateDirectoryIdentity(job.worktree));
    if (readable) await expect(removal).resolves.toBeUndefined();
    else await expect(removal).rejects.toThrow('Staged checkout preserved');
    expect(reads).toBe(2);
    expect(existsSync(job.worktree)).toBe(false);
    expect(f.state.calls.filter(call => call.startsWith('git worktree remove '))).toHaveLength(1);
    if (readable) {
        expect(f.state.calls.filter(call => call.startsWith('rm '))).toHaveLength(1);
    } else {
        purgeRemoved(f.execute, f.repo);
        const [aside] = readdirSync(root);
        expect(existsSync(resolve(root, aside, 'package.json'))).toBe(true);
        expect(f.state.calls.filter(call => call.startsWith('rm '))).toEqual([]);
    }
});

async function leaveConfirmedRemoval(f: ReturnType<typeof fakeGitHub>, worktree: string) {
    f.state.fail = program => program === 'rm';
    await unregisterWorktree(f.execute, f.repo, worktree, async () => [], () => {}, false, candidateDirectoryIdentity(worktree));
    await new Promise<void>(done => setImmediate(done));
    f.state.fail = () => false;
}

test('immediate cleanup removes only its own confirmed disposal', async () => {
    const f = fakeGitHub(), job = f.candidate(), root = removedRoot(f.repo);
    const older = resolve(dirname(job.worktree), '4-older');
    mkdirSync(older);
    await leaveConfirmedRemoval(f, older);
    const pending = readdirSync(root);
    expect(pending).toHaveLength(1);

    await unregisterWorktree(f.execute, f.repo, job.worktree, async () => [], () => {}, false, candidateDirectoryIdentity(job.worktree));
    expect(readdirSync(root)).toEqual(pending);
    expect(f.state.calls.filter(call => call.startsWith('rm '))).toHaveLength(2);
});

function assignmentPoll(f: ReturnType<typeof fakeGitHub>, execute = f.execute) {
    const c = new Coordinator(f.store, f.engine, (program, args, options) => {
        if (program === 'gh' && args[0] === 'api' && /\/(pulls\?state=open|dependabot\/alerts\?)/.test(args[1]))
            return Promise.resolve('[[]]');
        return execute(program, args, options);
    });
    c.readAssignments = async () => [];
    return c;
}

test('a runtime-only poll leaves disposals and empty parents for a permitted background poll', async () => {
    const f = fakeGitHub(), c = assignmentPoll(f), parent = f.repo + '-worktrees';
    const checkout = resolve(parent, '4-older');
    mkdirSync(checkout, { recursive: true });
    await leaveConfirmedRemoval(f, checkout);
    const root = removedRoot(f.repo), pending = readdirSync(root);
    expect(pending).toHaveLength(1);
    c.initializeTriage();
    await c.poll();
    expect(c.state.listener.error).toBe('');
    expect(readdirSync(root)).toEqual(pending);
    expect(f.state.calls.filter(call => call.startsWith('rm '))).toHaveLength(1);

    c.activate();
    await c.poll();
    await new Promise<void>(done => setImmediate(done));
    expect(c.state.listener.error).toBe('');
    expect(existsSync(parent)).toBe(false);
    expect(f.state.calls.filter(call => call.startsWith('rm '))).toHaveLength(2);
});

test.each(['paused', 'draining', 'runtime-only'] as const)('a poll that becomes %s during retired checkout reads leaves earlier disposals', async state => {
    const f = fakeGitHub(), job = f.candidate({ status: 'cancelled',
        candidateCleanup: { status: 'pending', retired: true, detail: '', at: '' } });
    const older = resolve(dirname(job.worktree), '4-older'), root = removedRoot(f.repo);
    mkdirSync(older);
    await leaveConfirmedRemoval(f, older);
    const pending = readdirSync(root);
    let changed = false;
    const c = assignmentPoll(f, async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (program === 'git' && args[0] === 'remote') {
            changed = true;
            if (state === 'runtime-only') c.state.backgroundActivatedAt = null;
            else f.store.state[state] = true;
        }
        return result;
    });
    c.initializeTriage();
    c.activate();
    await c.poll();
    expect(changed).toBe(true);
    expect(c.state.listener.error).toBe('');
    expect(readdirSync(root)).toEqual(pending);
    expect(f.state.calls.filter(call => call.startsWith('rm '))).toHaveLength(1);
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
