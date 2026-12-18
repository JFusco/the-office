import { afterEach, expect, test, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { cleanupRetiredCheckouts } from '../../../../server/delivery/candidate/retired-checkout';
import { retireCompletedIssues } from '../../../../server/delivery/recovery/owner-completion/observe';
import { closedImplementation } from '../recovery/owner-completion/fixture';
import { cleanupFakes, HEAD } from '../support/fake-github';

afterEach(cleanupFakes);

test.each(['legacy refusal', 'reroute without stop'])('a retired %s still needs the ticket to be free before checkout removal', async shape => {
    const { f, job } = closedImplementation();
    f.state.localBranches.add(job.branch);
    job.approach = { plan: 'reviewed', review: 'full', validation: 'independent-checks', checks: ['unit tests'], reason: 'Broad impact' };
    if (shape === 'legacy refusal') {
        job.stop = { kind: 'unclassified', at: job.requestedAt };
        job.detail = 'Error: Resolve new findings before changing the route';
        job.decisions = [{ role: 'developer', stage: 'implement', approach: job.approach, at: job.requestedAt }];
    } else {
        delete job.stop;
        job.steps.push({ stage: 'implement', result: { outcome: 'reroute', summary: 'Plan first', approach: job.approach,
            receipts: [], findings: [], evidence: [], paidRuns: 0, blocker: '', commit: HEAD, branch: job.branch,
            worktree: job.worktree, prId: 0, qaRunDir: '', previewUrl: '' } });
    }
    const owner = { status: 'clear', matches: [] };
    const view = { fresh: true, complete: true, project: f.store.project.id, key: job.key, ownership: owner };
    const refresh = vi.fn(async () => {});
    f.delivery.sessionBridge = { refresh, forProject: () => view } as unknown as typeof f.delivery.sessionBridge;
    await retireCompletedIssues(f.delivery);
    expect(job.candidateCleanup).toMatchObject({ status: 'pending', retired: true });
    const saved = JSON.parse(job.steps.at(-1)!.result.receipts[0].detail);
    expect(saved.prior.stop?.planningHold).toBeUndefined();
    if (shape === 'legacy refusal') expect(job.stop?.planningHold).toBe(true);
    const clean = () => cleanupRetiredCheckouts(f.delivery, () => new Map([[f.store.project.id, f.store]]));
    for (const status of ['owned', 'uncertain', 'unavailable']) {
        owner.status = status;
        await clean();
        expect(existsSync(job.worktree)).toBe(true);
    }
    owner.status = 'clear';
    refresh.mockImplementationOnce(async () => { owner.status = 'owned'; });
    await clean();
    expect(existsSync(job.worktree)).toBe(true);
    owner.status = 'clear';
    const execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        const response = await execute(program, args, options);
        if (args[0] === 'worktree' && args[1] === 'list' && !args.includes('-z')) owner.status = 'owned';
        return response;
    };
    await clean();
    expect(owner.status).toBe('owned');
    expect(job.candidateCleanup).toMatchObject({ status: 'pending', retired: true });
    expect(existsSync(job.worktree)).toBe(true);
    expect(f.state.localBranches.has(job.branch)).toBe(true);
    f.delivery.execute = execute;
    owner.status = 'clear';
    await clean();
    expect(job.candidateCleanup, job.candidateCleanup?.detail).toMatchObject({ status: 'done' });
    expect(existsSync(job.worktree)).toBe(false);
    expect(f.state.mutations).toEqual([]);
});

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
    expect(job.candidateCleanup?.detail).toContain('already on the remote');
    expect(job.candidateCleanup?.detail).not.toContain('[skip release]');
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
