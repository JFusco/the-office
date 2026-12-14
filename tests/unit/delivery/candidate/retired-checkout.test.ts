import { afterEach, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { cleanupRetiredCheckouts } from '../../../../server/delivery/candidate/retired-checkout';
import { retireCompletedIssues } from '../../../../server/delivery/recovery/owner-completion/observe';
import { closedImplementation } from '../recovery/owner-completion/fixture';
import { cleanupFakes, HEAD } from '../support/fake-github';

afterEach(cleanupFakes);
async function retired() {
    const { f, job, registry } = closedImplementation();
    f.state.localBranches.add(job.branch);
    await retireCompletedIssues(f.delivery);
    expect(job.candidateCleanup).toMatchObject({ status: 'pending', retired: true });
    const clean = () => cleanupRetiredCheckouts(f.delivery, () => new Map([[f.store.project.id, f.store]]));
    return { f, job, registry, clean };
}

test('a verified retirement releases its clean checkout without replaying closeout or worker actions', async () => {
    const { f, job, clean } = await retired();
    await clean();
    expect(job.candidateCleanup, job.candidateCleanup?.detail).toMatchObject({ status: 'done' });
    expect(existsSync(job.worktree)).toBe(false);
    expect(f.state.localBranches.has(job.branch)).toBe(false);
    const calls = f.state.calls.length;
    await clean();
    expect(f.state.calls.length).toBe(calls);
    expect(f.state.mutations).toEqual([]);
});

test('a changed, dirty, published or reused candidate stays intact and retry verifies it again', async () => {
    const { f, job, registry, clean } = await retired();
    registry.head = 'c'.repeat(40);
    await clean(); expect(existsSync(job.worktree)).toBe(true);
    registry.head = HEAD;
    f.state.local.dirty = true;
    await clean(); expect(existsSync(job.worktree)).toBe(true);
    f.state.local.dirty = false;
    f.state.remote[job.branch] = HEAD;
    await clean(); expect(existsSync(job.worktree)).toBe(true);
    delete f.state.remote[job.branch];
    f.delivery.jobs.push({ ...job, id: 'other', status: 'blocked' });
    await clean(); expect(existsSync(job.worktree)).toBe(true);
    f.delivery.jobs.pop();
    expect(job.candidateCleanup?.retired).toBe(true);
    await clean();
    expect(existsSync(job.worktree)).toBe(false);
});

test('an ordinary cancellation without the follow-up does not grant deletion', async () => {
    const { f, job, clean } = await retired();
    delete job.candidateCleanup;
    await clean();
    expect(existsSync(job.worktree)).toBe(true);
    expect(f.state.localBranches.has(job.branch)).toBe(true);
});
