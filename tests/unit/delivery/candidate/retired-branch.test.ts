import { afterEach, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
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
