import { afterEach, expect, test } from 'vitest';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createCandidate } from '../../../../server/delivery/candidate/create-candidate';
import { retiredBranchMerged } from '../../../../server/delivery/candidate/retired-branch';
import { retireBacklogged } from '../../../../server/delivery/parking/retire-backlogged';
import { cleanupFakes, fakeGitHub, HEAD } from '../support/fake-github';

afterEach(cleanupFakes);

test('retirement requires a live target and no published candidate', async () => {
    const f = fakeGitHub(), job = f.candidate();
    expect(await retiredBranchMerged(f.store, f.execute, job, HEAD)).toBe(true);
    f.state.remote[job.branch] = HEAD;
    await expect(retiredBranchMerged(f.store, f.execute, job, HEAD)).rejects.toThrow('unpublished');
});

test('a clean unmerged attempt releases its checkout but keeps the branch through a fresh pickup', async () => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', stage: 'review' });
    f.state.localBranches.add(job.branch);
    f.state.notAncestor = true;
    await retireBacklogged(f.store, f.execute, f.delivery.jobs, [{ key: job.key, pickupStatus: 'Backlog' } as any]);
    expect(job.candidateCleanup).toMatchObject({ status: 'done', keptLocal: true });
    expect(existsSync(job.worktree)).toBe(false);
    f.delivery.enqueue(job.key, 0, 'Ready');
    const next = f.delivery.jobs.at(-1)!;
    const created = await createCandidate(f.store, f.execute, next, f.state.issue, () => {});
    expect(created.branch).toBe(job.branch + '-' + next.id);
    expect(f.state.localBranches.has(job.branch)).toBe(true);
    expect(f.state.mutations).toEqual([]);
});

test.each([true, false])('Backlog retirement keeps a matching published ref with local ref present=%s', async local => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', stage: 'draft' });
    f.state.remote[job.branch] = HEAD;
    if (local) f.state.localBranches.add(job.branch);
    else {
        // The checkout was already removed on an earlier pass, leaving only the published ref.
        const path = job.worktree;
        await f.execute('git', ['worktree', 'remove', '--', path]);
    }
    const assigned = [{ key: job.key, pickupStatus: 'Backlog' }] as Parameters<typeof retireBacklogged>[3];
    expect(await retireBacklogged(f.store, f.execute, f.delivery.jobs, assigned)).toEqual([job.key]);
    expect(job.status).toBe('cancelled');
    expect(job.candidateCleanup).toMatchObject({ status: 'done', keptRemote: true });
    expect(job.candidateCleanup?.detail).toContain('remote branch ' + job.branch + ' for recovery');
    expect(job.candidateCleanup?.keptLocal).toBe(local ? true : undefined);
    expect(existsSync(job.worktree)).toBe(false);
    expect(await retireBacklogged(f.store, f.execute, f.delivery.jobs, assigned)).toEqual([]);

    f.delivery.enqueue(job.key, 0, 'Ready');
    const next = f.delivery.jobs.at(-1)!;
    const created = await createCandidate(f.store, f.execute, next, f.state.issue, () => {});
    expect(created.branch).toBe(job.branch + '-' + next.id);
    expect(f.state.localBranches.has(job.branch)).toBe(local);
    expect(f.state.remote[job.branch]).toBe(HEAD);
    expect(f.state.mutations).toEqual([]);
});

test.each(['moved head', 'closed PR'])('a published candidate with a %s stays pending', async reason => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', stage: 'draft' });
    f.state.localBranches.add(job.branch);
    f.state.remote[job.branch] = reason === 'moved head' ? 'c'.repeat(40) : HEAD;
    if (reason === 'closed PR') f.state.prs.push({ number: 7, state: 'closed', head: { ref: job.branch, sha: HEAD }, base: { ref: 'main' } });
    const assigned = [{ key: job.key, pickupStatus: 'Backlog' }] as Parameters<typeof retireBacklogged>[3];

    expect(await retireBacklogged(f.store, f.execute, f.delivery.jobs, assigned)).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(job.candidateCleanup?.status).toBe('pending');
    expect(existsSync(job.worktree)).toBe(true);
    expect(f.state.localBranches.has(job.branch)).toBe(true);
    expect(f.state.mutations).toEqual([]);
});

test('a matching pending retirement releases the candidate name for a fresh pickup', async () => {
    const f = fakeGitHub(), prior = f.candidate({ status: 'cancelled' });
    const sentinel = resolve(prior.worktree, 'retained.txt');
    writeFileSync(sentinel, 'keep');
    f.state.localBranches.add(prior.branch);
    f.delivery.enqueue(prior.key, 0, 'Ready');
    const next = f.delivery.jobs.at(-1)!;
    const create = () => createCandidate(f.store, f.execute, next, f.state.issue, () => {});
    await expect(create()).rejects.toThrow('will not adopt it');
    prior.candidateCleanup = { status: 'pending', retired: true, detail: '', at: '' };
    await expect(create()).resolves.toMatchObject({
        worktree: prior.worktree + '-' + next.id, branch: prior.branch + '-' + next.id,
    });
    expect(existsSync(sentinel)).toBe(true);
    expect(f.state.localBranches.has(prior.branch)).toBe(true);
});
