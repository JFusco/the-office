import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, BASE } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { landedRepairs, repairRefresh, reviewedBase, touchesUpgrade } from '../../../../../server/delivery/readiness/major-upgrades/landed-repair';
import { selectionReturn } from '../../../../../server/delivery/readiness/major-upgrades/selection-return';
import { supplementalFixture } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });
const commit = 'f'.repeat(40);

async function stoppedReview() {
    const f = await supplementalFixture(), { job, store, live } = f;
    await f.step();
    live.refuse = true;
    live.verdict.findings = ['migration', 'regression-coverage'].map(id =>
        ({ id, status: 'open', expected: 'Exercise the repaired caller' })) as never;
    await f.step();
    job.updatedAt = store.clock.now().toISOString();
    job.stoppedCard = { phase: 'released', id: 'repair', reason: job.detail, stop: stoppedAt(job), stage: job.stage, repository: store.project.repository };
    expect(selectionReturn(store, job)).toBeUndefined();
    const at = new Date(Date.parse(job.updatedAt) + 1000).toISOString();
    const fix = { ...job, id: 'repair', existingPR: false, key: 'GH-8', pr: 203, requestedAt: at, stage: 'closeout' as const,
        status: 'completed' as const, mergeCommit: commit, mergeAttempt: { at, head: job.head }, mergeIntentId: 'intent' };
    store.state.coordination!.jobs!.push(fix);
    const effect = { id: 'intent', work: { kind: 'delivery' as const, id: fix.id, projectId: store.project.id },
        attemptId: fix.id, operation: 'github-merge', authorization: 'office-harness', target: 'target',
        payload: { sha: fix.head }, expectedState: {}, status: 'verified' as const, createdAt: at, dispatchedAt: at, verifiedAt: at,
        receipt: { merged: true, sha: commit }, error: '', elapsedMs: null };
    store.putEffect(effect);
    return { ...f, fix, effect };
}

test.each(['verified', 'earlier', 'pending', 'wrong receipt', 'altered QA', 'other stop'])('reopen a review once after verified closeout (%s)', async mode => {
    const f = await stoppedReview(), { store, job, fix, effect } = f;
    if (mode === 'earlier') fix.requestedAt = job.requestedAt;
    if (mode === 'pending') fix.mergeCommit = '';
    if (mode === 'wrong receipt') store.putEffect({ ...effect, receipt: { merged: true, sha: BASE } });
    if (mode === 'altered QA') job.steps.at(-1)!.major!.seal = 'tampered';
    if (mode === 'other stop') job.stoppedCard!.stop = 'other';
    const entry = selectionReturn(store, job);
    if (mode !== 'verified') return expect(entry).toBeUndefined();
    expect(reviewedBase(store, job)).toBe(BASE);
    expect(entry?.stage).toBe('major-repair-return');
    job.steps.push(entry!);
    expect(landedRepairs(store, job)).toEqual([]);
    expect(selectionReturn(store, job)).toBeUndefined();
    expect(job.steps.at(-1)?.result.findings).toHaveLength(2);
    // Even if GitHub presents the original inputs again, the rejected pair cannot earn review credit.
    expect(await f.gate()).toBe(true);
    expect(job.stage).toBe('validate');
    f.live.base = commit;
    f.pr.merge_commit_sha = 'd'.repeat(40);
    await expect(f.gate(true)).rejects.toThrow(/stale/);
});

test.each(['current', 'ancestor', 'other path', 'diverged', 'other parents'])('verify overlapping changes on target (%s)', async mode => {
    const f = await stoppedReview();
    const input = { candidate: 'current', base: mode === 'current' ? commit : 'e'.repeat(40), head: f.job.head, after: 'd'.repeat(40) };
    f.delivery.api = async path => {
        if (path === 'commits/' + input.after) return { sha: input.after, files: [{ filename: 'config' }],
            parents: [{ sha: input.base }, { sha: mode === 'other parents' ? BASE : input.head }] };
        if (path === 'commits/' + commit) return { sha: commit, files: [{ filename: mode === 'other path' ? 'other' : 'config' }] };
        if (path === 'compare/' + commit + '...' + input.base)
            return { status: mode === 'diverged' ? 'diverged' : 'ahead', merge_base_commit: { sha: commit } };
        throw Error(path);
    };
    expect(await touchesUpgrade(f.delivery, input, landedRepairs(f.store, f.job))).toBe(['current', 'ancestor'].includes(mode));
});

test.each(['live', 'descendant', 'unrelated', 'diverged', 'different base', 'different head', 'unchanged', 'changed seal'])(
    'stale repair requires original parents and a relevant fix on the live tip (%s)', async mode => {
        const f = await stoppedReview(), { job, store, delivery, pr } = f;
        const proof = { previous: mode === 'different base' ? commit : BASE, merge: pr.merge_commit_sha,
            tip: mode === 'unchanged' ? BASE : mode === 'live' ? commit : 'd'.repeat(40) };
        if (mode === 'changed seal') job.steps.at(-1)!.major!.seal = 'other';
        delivery.api = async path => {
            if (path === 'commits/' + proof.merge) return { sha: proof.merge,
                parents: [{ sha: BASE }, { sha: mode === 'different head' ? commit : job.head }], files: [{ filename: 'workflow' }] };
            if (path === 'commits/' + commit) return { sha: commit, files: [{ filename: mode === 'unrelated' ? 'other' : 'workflow' }] };
            if (path === 'compare/' + commit + '...' + proof.tip)
                return { status: mode === 'diverged' ? 'diverged' : 'ahead', merge_base_commit: { sha: commit } };
            throw Error(path);
        };
        expect(await repairRefresh(delivery, job, proof, landedRepairs(store, job))).toBe(['live', 'descendant'].includes(mode));
        expect(f.state.mutations).toEqual([]);
    });
