import { existsSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { cleanupRetiredCheckouts } from '../../../../server/delivery/candidate/retired-checkout';
import { retireCompletedIssues } from '../../../../server/delivery/recovery/owner-completion/observe';
import { closedImplementation } from '../recovery/owner-completion/fixture';
import { cleanupFakes } from '../support/fake-github';

afterEach(cleanupFakes);

test.each([
    [{ head: 'c'.repeat(40) }, 'different commit'],
    [{ branch: 'other' }, 'different branch'],
    [{ dirty: true, head: 'c'.repeat(40) }, 'uncommitted changes'],
] as const)('retired checkout preserves %o with the observed reason', async (change, reason) => {
    const { f, job } = closedImplementation();
    f.state.localBranches.add(job.branch);
    await retireCompletedIssues(f.delivery);
    const before = { ...f.state.local };
    Object.assign(f.state.local, change);
    const poll = () => cleanupRetiredCheckouts(f.delivery, () => new Map([[f.store.project.id, f.store]]));
    await poll();
    expect(job.candidateCleanup).toMatchObject({ status: 'pending', retired: true, detail: expect.stringContaining(reason) });
    expect(job.candidateCleanup?.detail).not.toContain('[skip release]');
    expect(existsSync(job.worktree)).toBe(true);
    expect(f.state.localBranches.has(job.branch)).toBe(true);
    expect(f.state.mutations).toEqual([]);
    Object.assign(f.state.local, before);
    await poll();
    expect(job.candidateCleanup?.status).toBe('done');
});
