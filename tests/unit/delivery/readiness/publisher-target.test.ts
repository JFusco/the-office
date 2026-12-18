import { afterEach, expect, test, vi } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { base, ciFixture, oldHead } from '../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { ProjectProgress } from '../../../../server/delivery/board/project-progress';
import * as policy from '../../../../server/office/project-policy';
import { currentMergeChecks, CurrentChecksWait } from '../../../../server/delivery/readiness/github-check-selection';
import { publisherBase, publisherReviewStart, publisherTarget } from '../../../../server/delivery/readiness/publisher-target';
import { refreshMergeReview } from '../../../../server/delivery/readiness/refresh-merge-review';

const tip = 'c'.repeat(40), merge = 'd'.repeat(40);
const releasePath = 'actions/workflows/release.yml/runs?branch=main&per_page=100';
afterEach(() => { vi.restoreAllMocks(); });

function setup() {
    const f = ciFixture(), { job, delivery, store, issue } = f;
    vi.spyOn(policy, 'projectPolicy').mockReturnValue(policy.resolveProjectPolicy(store.project, { npmPublisher: 'push' }));
    const pr = { ...f.pr, merged: false, merge_commit_sha: merge, mergeable_state: 'clean' };
    Object.assign(job, { stage: 'merge', status: 'blocked', prUrl: pr.html_url, pr: pr.number });
    Object.assign(job.steps[0].result, { outcome: 'passed', summary: 'Ready', blocker: '' });
    store.state.coordination!.merges = { enabled: true, authorizedAt: store.clock.now().toISOString() };
    job.reviewContext = { head: oldHead, baseSha: base, target: 'main', prUpdatedAt: pr.updated_at, issueUpdatedAt: issue.updated_at, step: 0 };
    const ref = { ref: 'refs/pull/323/merge', object: { type: 'commit', sha: merge } };
    const testMerge = { sha: merge, parents: [{ sha: tip }, { sha: oldHead }] };
    const ancestry = { status: 'ahead', ahead_by: 1, behind_by: 0, base_commit: { sha: base }, merge_base_commit: { sha: base } };
    const now = store.clock.now().toISOString();
    const fresh = structuredClone(pr), branch = { sha: tip, commit: { message: 'feature', committer: { date: now } }, parents: [{ sha: base }] };
    const check = { ...f.check, conclusion: 'success' as string | null };
    const checks = { total_count: 1, check_runs: [check] };
    const statuses = { sha: oldHead, state: 'success', total_count: 0, statuses: [] };
    const release = { id: 25, created_at: now, head_branch: 'main', head_sha: tip, path: '.github/workflows/release.yml',
        repository: pr.base.repo, head_repository: pr.head.repo, event: 'push', status: 'completed', conclusion: 'success' };
    const responses = new Map<string, unknown>([['git/commits/' + merge, testMerge], ['git/ref/pull/323/merge', ref],
        ['compare/' + base + '...' + tip, ancestry], ['commits/main', branch], ['pulls/323', fresh], ['issues/322', issue],
        [`commits/${oldHead}/check-runs?per_page=100`, checks], [`commits/${oldHead}/status`, statuses],
        [releasePath, { total_count: 1, workflow_runs: [release] }]]);
    const api = vi.spyOn(delivery, 'api').mockImplementation(async path => {
        if (!responses.has(path)) throw Error('Unexpected read ' + path);
        return responses.get(path);
    });
    vi.spyOn(delivery, 'verifyPR').mockResolvedValue(pr);
    return { ...f, pr, api, fresh, testMerge, ancestry, ref, branch, check, checks, statuses, responses };
}

test('an older base loses acceptance and needs a freshly proven Lead assessment', async () => {
    const { job, delivery, pr, testMerge } = setup();
    const old = job.reviewContext!;
    expect(await publisherBase(delivery, job, pr)).toBe(base);
    expect(await refreshMergeReview(delivery, job, pr)).toBe(true);
    expect(job.stage).toBe('lead-pr');
    expect(job.reviewContext).toBeUndefined();
    const start = await publisherReviewStart(delivery, job);
    expect(start.publisherTarget).toEqual({ tip, merge });
    expect(start.base.sha).toBe(base);
    Object.assign(job, { stage: 'merge', status: 'blocked', reviewContext: { ...old, publisherTarget: start.publisherTarget } });
    expect(await refreshMergeReview(delivery, job, pr)).toBe(false);
    expect(await publisherBase(delivery, job, pr)).toBe(tip);
    testMerge.parents.reverse();
    await expect(publisherBase(delivery, job, pr)).rejects.toThrow('test merge');
});

test('unknown mergeability retains the saved proof but cannot dispatch, and a subsequent changed test merge queues fresh review', async () => {
    const { job, delivery, pr, fresh, ref, testMerge, responses } = setup();
    job.reviewContext!.publisherTarget = { tip, merge };
    const context = job.reviewContext;
    const pending = { ...pr, mergeable: null, merge_commit_sha: null };
    expect(await refreshMergeReview(delivery, job, pending)).toBe(false);
    expect(job).toMatchObject({ stage: 'merge', reviewContext: context });
    job.status = 'working';
    await expect(refreshMergeReview(delivery, job, pending, true)).rejects.toThrow('mergeability is still being computed');
    expect(job.reviewContext).toBe(context);
    expect(job.stage).toBe('merge');
    job.status = 'watching';
    const changed = 'e'.repeat(40);
    pr.merge_commit_sha = fresh.merge_commit_sha = ref.object.sha = testMerge.sha = changed;
    responses.set('git/commits/' + changed, testMerge);
    expect(await refreshMergeReview(delivery, job, pr)).toBe(true);
    expect(job).toMatchObject({ stage: 'lead-pr', status: 'queued' });
    expect(job.reviewContext).toBeUndefined();
});

test.each(['issue', 'PR revision', 'human inputs', 'conflict'])('a saved proof still loses acceptance on changed %s', async kind => {
    const { job, delivery, pr, issue } = setup();
    job.reviewContext!.publisherTarget = { tip, merge };
    const pending = { ...pr, mergeable: kind === 'conflict' ? false : null };
    if (kind === 'issue') issue.updated_at = '2026-11-09T12:00:00Z';
    if (kind === 'PR revision') pending.updated_at = '2026-11-09T12:00:00Z';
    if (kind === 'human inputs') job.reviewInputSha256 = 'prior-input-digest';
    expect(await refreshMergeReview(delivery, job, pending)).toBe(true);
    expect(job.stage).toBe('lead-pr');
    expect(job.reviewContext).toBeUndefined();
});

test('merge checks reprove the advanced target and require its Release coverage', async () => {
    const { delivery, job, pr, api, check, testMerge } = setup();
    job.reviewContext!.publisherTarget = { tip, merge };
    await expect(currentMergeChecks(delivery, job, pr)).resolves.toMatchObject({ effective: [check] });
    expect(api).toHaveBeenCalledWith(releasePath);
    api.mockClear();
    testMerge.parents.reverse();
    await expect(currentMergeChecks(delivery, job, pr)).rejects.toThrow('test merge');
    expect(api).not.toHaveBeenCalledWith(releasePath);
});

test('observation keeps a reviewed publisher watching through genuinely pending checks', async () => {
    const { delivery, job, pr, fresh, check, api, calls, store } = setup();
    job.status = 'watching';
    job.reviewContext!.publisherTarget = { tip, merge };
    const context = job.reviewContext;
    pr.mergeable_state = fresh.mergeable_state = 'blocked';
    check.status = 'in_progress'; check.conclusion = null;
    await delivery.observe();
    expect(job.detail).toContain('Current-head checks are still running');
    expect(job).toMatchObject({ stage: 'merge', status: 'watching', reviewContext: context });
    expect(job.mergeAttempt).toBeUndefined();
    expect(store.getEffect(`merge:${job.id}:${job.head}`)).toBeUndefined();
    expect(calls.some(c => c.args.includes('PUT') || c.args.includes('POST'))).toBe(false);
    await expect(currentMergeChecks(delivery, job, pr)).rejects.toBeInstanceOf(CurrentChecksWait);
    check.status = 'completed'; check.conclusion = 'success';
    await expect(currentMergeChecks(delivery, job, pr)).rejects.toThrow('clean same-repository');
    await expect(refreshMergeReview(delivery, job, pr)).rejects.toThrow('clean same-repository');
    expect(api).not.toHaveBeenCalledWith(releasePath);
    pr.mergeable_state = 'clean';
    // Even if the opening PR was clean, final proof must observe the same clean state.
    await expect(currentMergeChecks(delivery, job, pr)).rejects.toThrow('clean same-repository');
    fresh.mergeable_state = 'clean';
    fresh.mergeable = false;
    await expect(currentMergeChecks(delivery, job, pr)).rejects.toThrow('changed during verification');
    fresh.mergeable = true;
    expect(await refreshMergeReview(delivery, job, pr)).toBe(false);
    await expect(currentMergeChecks(delivery, job, pr)).resolves.toBeDefined();
    expect(api).toHaveBeenCalledWith(releasePath);
});

test.each(['other PR', 'other branch', 'different commit', 'blocked', 'superseded'])('advanced base refuses a %s Lead result', async kind => {
    const { delivery, job, pr } = setup();
    job.reviewContext!.publisherTarget = { tip, merge };
    const result = job.steps[0].result;
    if (kind === 'other PR') result.prId++;
    if (kind === 'other branch') result.branch = 'other';
    if (kind === 'different commit') result.commit = base;
    if (kind === 'blocked') result.outcome = 'blocked';
    if (kind === 'superseded') job.steps.push(structuredClone(job.steps[0]));
    await expect(publisherBase(delivery, job, pr)).rejects.toThrow('fresh Lead review');
});

function teamReviewed() {
    const f = setup(), { job } = f;
    const result = job.steps[0].result;
    job.steps = [{ stage: 'review', result: structuredClone(result) }, { stage: 'validate', result: structuredClone(result) }];
    delete job.reviewContext;
    return f;
}

test.each([false, true])('a team-reviewed advanced publisher queues its first Lead assessment (scheduled=%s)', async scheduled => {
    const { job, delivery, pr, calls, store } = teamReviewed();
    const history = structuredClone(job.steps);
    expect(await publisherBase(delivery, job, pr)).toBe(base);
    if (scheduled) await claimedDelivery(store, job, () => delivery.merge(job));
    else await delivery.observe();
    expect(job).toMatchObject({ stage: 'lead-pr', status: 'queued', steps: history });
    expect(job.reviewContext).toBeUndefined();
    expect(job.mergeAttempt).toBeUndefined();
    expect(store.getEffect(`merge:${job.id}:${job.head}`)).toBeUndefined();
    expect(await refreshMergeReview(delivery, job, pr)).toBe(false);
    expect(calls.some(c => c.args.includes('PUT') || c.args.includes('POST'))).toBe(false);
});

test.each(['current base', 'non-publisher', 'conflict', 'attempted merge', 'failed technical review', 'merge disabled'])('team-reviewed refresh preserves the %s route', async kind => {
    const { job, store, delivery, pr, branch } = teamReviewed();
    if (kind === 'current base') branch.sha = base;
    if (kind === 'non-publisher') vi.mocked(policy.projectPolicy).mockReturnValue(policy.resolveProjectPolicy(store.project));
    if (kind === 'conflict') pr.mergeable = false;
    if (kind === 'attempted merge') job.mergeAttempt = { head: oldHead, at: 'prior' };
    if (kind === 'failed technical review') job.steps[0].result.outcome = 'failed';
    if (kind === 'merge disabled') store.state.coordination!.merges!.enabled = false;
    expect(await refreshMergeReview(delivery, job, pr)).toBe(false);
    expect(job.stage).toBe('merge');
    expect(job.reviewContext).toBeUndefined();
});

test('the first fresh adopted-head Lead review receives and retains its target proof', async () => {
    const { job, delivery, store, engine, pr, fresh, testMerge, artifactRoot, check, checks, statuses, responses } = setup();
    const movedHead = 'e'.repeat(40);
    Object.assign(job, { stage: 'lead-pr', status: 'queued' });
    pr.head.sha = fresh.head.sha = testMerge.parents[1].sha = movedHead;
    check.head_sha = statuses.sha = movedHead;
    responses.set(`commits/${movedHead}/check-runs?per_page=100`, checks);
    responses.set(`commits/${movedHead}/status`, statuses);
    vi.spyOn(ProjectProgress.prototype, 'reviewStarted').mockResolvedValue(undefined);
    vi.spyOn(delivery, 'readinessPolicy').mockResolvedValue({} as any);
    const path = resolve(artifactRoot, 'review.json');
    writeFileSync(path, '{}');
    const run = vi.fn(async (_role: unknown, task: string) => {
        expect(job.head).toBe(movedHead);
        expect(task).toContain(`Review against live target ${tip} and GitHub test merge ${merge}.`);
        expect(task).toContain(`passed release coverage for ${tip} using push`);
        expect(task).toContain(`live target and candidate ${movedHead}`);
        return { ...job.steps[0].result, commit: movedHead,
            evidence: [{ id: 'review', kind: 'review', summary: 'Ready', path, commit: movedHead, environment: 'test', url: '', observedAt: '' }] } as any;
    });
    engine.agents.run = run;
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(run).toHaveBeenCalledTimes(1);
    expect(job).toMatchObject({ stage: 'merge', status: 'queued', head: movedHead,
        reviewContext: { head: movedHead, baseSha: base, step: 1, publisherTarget: { tip, merge } } });
    job.status = 'watching';
    expect(await refreshMergeReview(delivery, job, pr)).toBe(false);
    expect(await publisherBase(delivery, job, pr)).toBe(tip);
});

test('a changed adopted branch still fails its original adoption guard before target verification', async () => {
    const { delivery, job, store, pr, api } = setup();
    Object.assign(job, { stage: 'lead-pr', status: 'queued' });
    pr.head.sha = 'e'.repeat(40); pr.head.ref = 'other';
    await expect(claimedDelivery(store, job, () => publisherReviewStart(delivery, job))).rejects.toThrow('same-repository review identity');
    expect(job.head).toBe(oldHead);
    expect(api).not.toHaveBeenCalled();
});

test.each(['fork', 'stale ref', 'other PR', 'different head', 'diverged', 'wrong parent', 'drift'])('rejects %s', async kind => {
    const { delivery, job, pr, ref, fresh, ancestry, testMerge, branch } = setup();
    if (kind === 'fork') pr.head.repo.full_name = 'fork/other';
    if (kind === 'stale ref') ref.object.sha = oldHead;
    if (kind === 'other PR') ref.ref = 'refs/pull/999/merge';
    if (kind === 'different head') fresh.head.sha = base;
    if (kind === 'diverged') ancestry.behind_by = 1;
    if (kind === 'wrong parent') testMerge.parents[0].sha = base;
    if (kind === 'drift') Object.defineProperty(fresh, 'merged', { get() { branch.sha = base; return false; } });
    await expect(publisherTarget(delivery, job, pr)).rejects.toThrow();
    expect(job.stage).toBe('merge');
});

test('normal bases, conflicts and attempted merges retain their original route', async () => {
    const { job, delivery, pr, branch, api } = setup();
    branch.sha = base;
    expect(await publisherTarget(delivery, job, pr)).toBeUndefined();
    branch.sha = tip;
    pr.mergeable = false;
    expect(await publisherTarget(delivery, job, pr)).toBeUndefined();
    pr.mergeable = true;
    job.mergeAttempt = { head: oldHead, at: 'prior' };
    expect(await publisherTarget(delivery, job, pr)).toBeUndefined();
    expect(api).toHaveBeenCalledTimes(1);
});
