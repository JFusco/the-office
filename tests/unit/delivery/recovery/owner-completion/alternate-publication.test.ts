import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { mergedIssue } from './merged-issue';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { retireCompletedIssues } from '../../../../../server/delivery/recovery/owner-completion/observe';
import { workKey } from '../../../../../src/shared';

afterEach(cleanupFakes);
function published() {
    const setup = mergedIssue('alternate-publication'), { f, job } = setup;
    const { repository, id: projectId, target } = f.store.project;
    const branch = 'codex/5-candidate', worktree = '/preserve', pr = 8, prUrl = `https://github.com/${repository}/pull/${pr}`;
    const time = (s: number) => new Date(Date.parse(setup.issue.closedAt) + s * 1000).toISOString();
    Object.assign(job, { branch, worktree, pr, prUrl, existingPR: false, head: HEAD, stage: 'prepare-pr', requestedAt: time(-120),
        stop: { kind: 'source-closed', at: time(2) } });
    job.stoppedCard = { id: 'episode', stage: job.stage, phase: 'released', repository, reason: 'closed', stop: stoppedAt(job) };
    job.steps.push({ stage: 'draft', result: { ...job.steps[0].result, branch, worktree, prId: pr, outcome: 'passed', commit: HEAD,
        receipts: [{ id: 'draft-pr', action: 'github-pr-publish', target: prUrl, detail: '', verified: true, uncertain: false }] } });
    const work = { projectId, kind: 'delivery' as const, id: job.id };
    const effect = (key: string, operation: string, at: number, payload: object, receipt: object) => ({
        id: 'harness:' + job.id + ':' + key, work, attemptId: job.id, operation, authorization: 'office-harness',
        target: repository + ':' + branch, expectedState: { key }, payload, status: 'verified', createdAt: time(at - 1),
        dispatchedAt: time(at), verifiedAt: time(at + 1), receipt, error: '', elapsedMs: 1000,
    });
    const push = effect('push:' + HEAD, 'git-push', -30, { head: HEAD, branch }, { head: HEAD });
    const create = effect('pr-create:' + HEAD, 'github-pr-create', -20, { head: HEAD, branch, base: target }, { number: pr, url: prUrl });
    const save = (e: typeof push) => f.store.db.prepare('INSERT OR REPLACE INTO effects VALUES(?,?,?,?)')
        .run(e.id, workKey(e.work), e.status, JSON.stringify(e));
    save(push);
    save(create);
    const original = { number: pr, node_id: 'old-pr-node', html_url: prUrl, state: 'closed', merged: false, merged_at: null,
        head: { repo: { full_name: repository }, ref: branch, sha: HEAD }, base: { repo: { full_name: repository }, ref: target },
        created_at: time(-20), closed_at: time(480) };
    const raw = f.delivery.execute;
    f.delivery.execute = async (program, args, opts) => program === 'gh' && args[0] === 'api' &&
        args[1] === `repos/${repository}/pulls/${pr}` && opts?.readOnly ? JSON.stringify(original) : raw(program, args, opts);
    return { ...setup, save, push, create, original, time };
}

test('only explicit confirmation retains both PRs when another merge preceded the source-closed stop', async () => {
    const { job, f, inspect, apply, decide } = published();
    const before = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    await expect(decide(undefined)).rejects.toThrow('unpublished');
    const preview = await inspect();
    expect(preview.evidence).toMatchObject({ publication: { original: 8, head: HEAD }, closing: { pull: 7 } });
    expect(JSON.stringify(preview)).not.toContain(f.issueUrl);
    expect(job).toEqual(before);
    await apply(preview.confirmation);
    expect(f.state.mutations).toEqual([]);
    const saved = f.reopen().delivery.jobs[0];
    expect(saved).toMatchObject({ status: 'cancelled', head: HEAD, branch: before.branch, worktree: before.worktree, pr: 8, prUrl: before.prUrl });
    expect(saved.candidateCleanup).toBeUndefined();
    expect(JSON.parse(saved.steps.at(-1)!.result.receipts[0].detail)).toMatchObject({
        prior: JSON.parse(JSON.stringify(before)), evidence: preview.evidence,
    });
});

test.each([
    ['open', 'closed unmerged'], ['merged', 'closed unmerged'], ['head', 'closed unmerged'], ['repo', 'closed unmerged'],
    ['fork', 'closed unmerged'], ['base', 'closed unmerged'], ['same PR', 'closed unmerged'], ['same head', 'unrelated'],
    ['changed closure', 'Inspect the current'], ['changed receipt', 'Inspect the current'], ['failed push', 'two settled'],
    ['extra publication', 'two settled'], ['wrong receipt', 'receipt or chronology'], ['wrong payload', 'verified publication'],
    ['unverified board', 'two settled'], ['unreleased', 'released card'], ['merge intent', 'source-closed'],
    ['owner', 'ownership is not clear'], ['no draft proof', 'verified draft receipt'], ['repair', 'unpublished delivery'],
])('keeps the published job held on %s', async (change, reason) => {
    const { job, f, inspect, apply, original, pull, time, save, push, create, view } = published();
    const { confirmation } = await inspect();
    if (change === 'open') original.state = 'open';
    if (change === 'merged') original.merged = true;
    if (change === 'head') original.head.sha = 'c'.repeat(40);
    if (change === 'repo') original.base.repo.full_name = 'another/repo';
    if (change === 'fork') original.head.repo.full_name = 'fork/repo';
    if (change === 'base') original.base.ref = 'other';
    if (change === 'same PR') pull.number = original.number;
    if (change === 'same head') pull.headRefOid = original.head.sha;
    if (change === 'changed closure') original.closed_at = time(600);
    if (change === 'changed receipt') save({ ...create, receipt: { ...create.receipt, contentSha256: 'c'.repeat(64) } });
    if (change === 'failed push') save({ ...push, status: 'uncertain' });
    if (change === 'extra publication') save({ ...push, id: push.id + ':retry-1' });
    if (change === 'wrong receipt') save({ ...create, receipt: { number: 7, url: job.prUrl } });
    if (change === 'wrong payload') save({ ...push, payload: { branch: 'different', head: HEAD } });
    if (change === 'unverified board') save({ ...push, operation: 'github-project-status', id: 'other', status: 'uncertain' });
    if (change === 'unreleased') job.stoppedCard!.phase = 'pending';
    if (change === 'merge intent') job.mergeIntentId = 'active';
    if (change === 'owner') view.ownership.status = 'owned';
    if (change === 'no draft proof') job.steps.at(-1)!.result.receipts = [];
    if (change === 'repair') job.repairCycle = {} as NonNullable<typeof job.repairCycle>;
    await expect(apply(confirmation)).rejects.toThrow(reason);
    expect(job.status).toBe('blocked');
    expect(f.state.mutations).toEqual([]);
});
