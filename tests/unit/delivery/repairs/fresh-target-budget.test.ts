import { expect, test } from 'vitest';
import type { FreshTargetEpisode } from '../../../../src/contracts/fresh-target';
import { conflictRefreshesUsed } from '../../../../server/delivery/repairs/conflict-refresh-budget';
import { digest } from '../../../../server/store/readback-evidence';
import { at, fixture, refs, type Fixture } from '../recovery/superseded-base/fixture';

function episode({ job, project, worker }: Fixture): FreshTargetEpisode {
    const input = {
        kind: 'original-stopped-update' as const, job: job.id, worker: worker.id, claim: worker.claimId!,
        pr: job.pr, stopAt: at, stopSha256: digest([job.stop, job.detail]), published: job.head,
        retained: refs.merge, checkedTarget: refs.checked, target: refs.current, snapshot: refs.checked,
        owner: 'owner', release: refs.other,
    };
    return {
        id: digest(input), input, project: project.id, repository: project.repository, worktree: job.worktree,
        branch: job.branch, targetBranch: project.target, loadedHash: refs.other, admittedAt: at,
        originalStatus: 'blocked', originalStop: job.stop!, originalDetail: job.detail,
        card: { id: crypto.randomUUID(), stage: 'update-base', stop: at, reason: job.detail, repository: project.repository, phase: 'commented' },
        revision: at, history: digest(job.steps), historyLength: job.steps.length,
        originalWorker: digest(worker), originalChecks: digest(['old']), checks: ['check'],
        requirements: digest(['check']), ownership: digest(['owner']), phase: 'writer',
    };
}

test('one reserved refresh survives reopen and a failed fresh claim alongside four historical writer restart rows', () => {
    const f = fixture(), { job } = f;
    const releaseFunded = job.writerRestarts![0];
    const ordinaryRestarts = [0, 1, 2].map(index => ({
        ...releaseFunded, workId: crypto.randomUUID(), ref: 'refs/office/salvage/synthetic/' + index,
    }));
    job.writerRestarts = [...ordinaryRestarts, releaseFunded];
    const history = structuredClone({ restarts: job.writerRestarts, grant: job.repairRelease, steps: job.steps });
    expect(conflictRefreshesUsed(job)).toBe(0);
    job.freshTarget = episode(f);
    expect(conflictRefreshesUsed(job)).toBe(1);

    job.freshTarget.phase = 'held';
    job.freshTarget.writerClaim = crypto.randomUUID();
    job.freshTarget.failure = { at, phase: 'writer', reason: 'Fixture worker stopped' };
    f.store.save();
    f.store.close();
    const reopened = f.open().state.coordination!.jobs![0];
    expect(conflictRefreshesUsed(reopened)).toBe(1);
    expect({ restarts: reopened.writerRestarts, grant: reopened.repairRelease, steps: reopened.steps }).toEqual(history);
});

test('only the exact accepted post-publication writer step covers the reservation', () => {
    const f = fixture(), { job } = f;
    const saved = job.freshTarget = episode(f);
    const result = { ...job.steps[0].result, commit: refs.other };
    const step = { stage: 'update-base', result, workerId: crypto.randomUUID(), nativeResultSha256: digest(result) };
    saved.integrated = result.commit;
    saved.writer = { index: job.steps.length, worker: step.workerId, digest: step.nativeResultSha256, files: [] };
    job.steps.push(step);
    expect(conflictRefreshesUsed(job)).toBe(1);

    const unrelated = { ...step, workerId: crypto.randomUUID() };
    job.steps.push(unrelated);
    expect(conflictRefreshesUsed(job)).toBe(2);
    saved.writer.index++;
    expect(conflictRefreshesUsed(job)).toBe(3);
    saved.writer.index--;
    const summary = step.result.summary;
    step.result.summary = 'changed after the worker receipt';
    expect(conflictRefreshesUsed(job)).toBe(3);
    step.result.summary = summary;
    step.nativeResultSha256 = digest('different receipt');
    expect(conflictRefreshesUsed(job)).toBe(3);
});

test('the existing CMS shape keeps three ordinary charges without a reservation', () => {
    const { job } = fixture('legacy');
    expect(job.freshTarget).toBeUndefined();
    expect(conflictRefreshesUsed(job)).toBe(3);
});
