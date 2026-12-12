import { existsSync, rmSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD, REPOSITORY } from '../support/fake-github';
import { STOPPED } from './retry-fixture';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { reconcileReadRetries } from '../../../../server/scheduling/read-retries';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { assertNoModelFallback } from '../../../../server/delivery/attempts/retry-entry';
import { bindRetry } from '../../../../server/delivery/attempts/retry-binding';
import type { EffectIntent, TicketJob } from '../../../../src/shared';

afterEach(cleanupFakes);
const MERGE = 'f'.repeat(40), PR_URL = `https://github.com/${REPOSITORY}/pull/200`;
const READ_499 = 'Error: gh exited 1: gh: HTTP 499';
type Fake = ReturnType<typeof fakeGitHub>;

/**
 * A hands-off closeout of a merged PR: the PR's closing directive already closed the issue and board automation moved
 * its card to Done. By default the closeout stopped on a transient read before it saved its result.
 */
function mergedCloseout(extra: Partial<TicketJob> = {}) {
    const f = fakeGitHub();
    f.store.state.paused = false;
    const job = f.candidate({ stage: 'closeout', status: 'blocked', pr: 200, prUrl: PR_URL, mergeCommit: MERGE, detail: READ_499, stop: { kind: 'transient', at: STOPPED }, ...extra });
    f.state.prs.push({ number: 200, html_url: PR_URL, state: 'closed', draft: false, body: 'Closes #5', head: { sha: HEAD, ref: job.branch }, base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } }, merged_at: '2026-10-31T13:00:00Z', merge_commit_sha: MERGE });
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    f.state.cards[0].status = 'done';
    f.state.runs = [{ name: 'Quality', head_sha: MERGE, event: 'push', head_branch: 'main', status: 'completed', conclusion: 'success' }];
    return { f, job };
}
const decide = (f: Fake, job: TicketJob) => deliveryRetryDecision(f.store, job, new Date());
const unsettled = (f: Fake, workKey: string, attemptId: string) =>
    f.store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES(?, ?, ?, ?)').run('e', workKey, 'uncertain', JSON.stringify({ id: 'e', attemptId, operation: 'github-issue-comment', status: 'uncertain' }));
const commentPosts = (f: Fake) => f.state.mutations.filter(m => m.method === 'POST' && m.target.endsWith('/comments'));
const cardWrites = (f: Fake, item: string) => f.state.mutations.filter(m => m.method === 'GRAPHQL' && JSON.parse(m.args[0]).item === item);
const effects = (f: Fake) => (f.store.db.prepare('SELECT body FROM effects').all() as { body: string }[]).map(row => JSON.parse(row.body) as EffectIntent);

/** Pumps the job once under a scheduler claim, as the coordinator does, failing any model worker it starts. */
async function pumpClaimed(f: Fake, job: TicketJob) {
    const runs: string[] = [];
    f.engine.agents.run = (async (_role: string, _task: string, _schema: unknown, options: { stage: string }) => { runs.push(options.stage); throw new Error(`stop at ${options.stage}`); }) as any;
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    try { await withAssignment(claim, 'delivery', () => new Coordinator(f.store, f.engine, f.execute as any).pump({ kind: 'delivery', id: job.id })); }
    finally { f.store.finishClaim(claim.id, 'completed'); }
    return runs;
}
/** Plans the stop's retry, queues it when due and enters it under a scheduler claim. */
async function retried(f: Fake, job: TicketJob, change: () => void = () => {}) {
    reconcileReadRetries(f.store, new Date());
    expect(job.retry, job.detail).toMatchObject({ attempts: 0, stage: 'closeout', head: HEAD, binding: { mode: 'read', stage: 'closeout', head: HEAD } });
    reconcileReadRetries(f.store, new Date(job.retry!.nextAt));
    expect(job, job.detail).toMatchObject({ status: 'queued', detail: 'Automatic read retry 1/3 queued. Closeout adopts what it already wrote and sends only writes not yet sent. Original failure retained in retry history.' });
    change();
    return pumpClaimed(f, job);
}

test('a hands-off closeout stopped by a transient read before its result is a pending read retry with a fresh budget', () => {
    const { f, job } = mergedCloseout();
    // A spent review-stage record from before the merge is not this stop's.
    job.retry = { attempts: 3, limit: 3, nextAt: '', history: [], exhausted: true, stage: 'review', head: HEAD };
    expect(decide(f, job)).toMatchObject({ state: 'pending', mode: 'read', reason: 'harness closeout stop before its result', head: HEAD });
    reconcileReadRetries(f.store, new Date());
    expect(job.retry).toMatchObject({ attempts: 0, exhausted: false, stage: 'closeout', limit: 3, binding: { mode: 'read', stage: 'closeout' } });
    expect(f.store.state.events.find(event => event.kind === 'read-retry')?.message).toMatch(/closeout read retry 1\/3 scheduled for .*; it adopts what closeout already wrote and sends only writes not yet sent\.$/);
});

test.each([
    ['an unconfirmed step receipt', (_f: Fake, job: TicketJob) => { job.steps.push({ stage: 'prepare-pr', result: { receipts: [{ id: 'r', action: 'github-pr-ready', target: PR_URL, verified: false, uncertain: true, detail: '' }] } as any }); }, /unconfirmed write receipt/],
    ['an unconfirmed write stop', (_f: Fake, job: TicketJob) => { Object.assign(job, { detail: `Error: Board transition needs read-back: ${READ_499}`, stop: { kind: 'uncertain-effect', at: STOPPED } }); }, /write on this job is unconfirmed/],
    ['a queued recovery request', (f: Fake, job: TicketJob) => { (f.store.state.coordination!.requests ??= []).push({ id: 'request', key: job.key, status: 'queued' } as any); }, /recovery request owns this ticket/],
    ['a working recovery request', (f: Fake, job: TicketJob) => { (f.store.state.coordination!.requests ??= []).push({ id: 'request', key: job.key, status: 'working' } as any); }, /recovery request owns this ticket/],
    ['an unsettled Effect of the job', (f: Fake, job: TicketJob) => unsettled(f, `${f.store.project.id}:delivery:${job.id}`, 'other'), /unsettled in the Effects ledger/],
    ['an unsettled Effect of the issue', (f: Fake) => unsettled(f, `${f.store.project.id}:issue:5`, 'other'), /unsettled in the Effects ledger/],
    ['an unsettled Effect of the attempt', (f: Fake, job: TicketJob) => unsettled(f, `${f.store.project.id}:pr:200`, job.id), /unsettled in the Effects ledger/],
] as const)('%s vetoes the closeout retry, and the stop is a person\'s', (_name, change, reason) => {
    const { f, job } = mergedCloseout();
    change(f, job);
    const decision = decide(f, job);
    expect(decision.state).toBe('ineligible');
    expect(decision.reason).toMatch(reason);
});

test.each([
    ['a saved closeout result', (_f: Fake, job: TicketJob) => { job.steps.push({ stage: 'closeout', result: { receipts: [] } as any }); }, 'No eligible delivery read on this stage'],
    ['a model closeout worker', (f: Fake, job: TicketJob) => { (f.store.state.workLog ??= []).push({ id: 'pm', requestId: job.id, stage: 'github-closeout', role: 'pm', status: 'failed' } as any); }, 'No eligible delivery read on this stage'],
    ['a legacy recovery record', (_f: Fake, job: TicketJob) => { job.closeoutRecovery = {} as any; }, 'No eligible delivery read on this stage'],
    ['no exact head', (_f: Fake, job: TicketJob) => { job.head = ''; }, 'No eligible delivery read on this stage'],
    ['a malformed head', (_f: Fake, job: TicketJob) => { job.head = HEAD.slice(1); }, 'No eligible delivery read on this stage'],
    ['no merge commit', (_f: Fake, job: TicketJob) => { delete job.mergeCommit; }, 'No eligible delivery read on this stage'],
    ['a malformed merge commit', (_f: Fake, job: TicketJob) => { job.mergeCommit = MERGE.toUpperCase(); }, 'No eligible delivery read on this stage'],
    ['a stop that is not transient', (_f: Fake, job: TicketJob) => { Object.assign(job, { detail: 'Error: Merge-commit Actions are missing, running or failed', stop: { kind: 'unclassified', at: STOPPED } }); }, 'The stop is not a transient read'],
    ['a transient-looking detail on another kind', (_f: Fake, job: TicketJob) => { job.stop = { kind: 'unclassified', at: STOPPED }; }, 'The stop is not a transient read'],
    ['a transient stop whose detail is no read', (_f: Fake, job: TicketJob) => { job.detail = 'Error: Closeout comment could not be read back'; }, 'The stop is not a transient read'],
] as const)('%s is no closeout retry', (_name, change, reason) => {
    const { f, job } = mergedCloseout();
    change(f, job);
    expect(decide(f, job)).toMatchObject({ state: 'none', reason });
});

test('a project that is not hands-off keeps its closeout stop', () => {
    const { f, job } = mergedCloseout();
    const synthetic = Object.assign(Object.create(f.store), { project: { ...f.store.project, id: 'synthetic-web' } });
    expect(deliveryRetryDecision(synthetic, job, new Date())).toMatchObject({ state: 'none', reason: 'No eligible delivery read on this stage' });
});

test('the closeout retry allowance runs out at its limit, and a spent record stays spent', () => {
    const { f, job } = mergedCloseout();
    job.retry = { attempts: 3, limit: 3, nextAt: '', history: [], exhausted: false, stage: 'closeout', head: HEAD };
    expect(decide(f, job)).toMatchObject({ state: 'exhausted', mode: 'read', reason: 'All 3 counted retries for this stage and head failed' });
    reconcileReadRetries(f.store, new Date());
    expect(job.retry).toMatchObject({ exhausted: true, nextAt: '' });
    expect(decide(f, job)).toMatchObject({ state: 'exhausted', reason: 'The retry allowance for this stage and head is spent' });
});

test('a closeout retry never falls back to a model worker; a review read retry keeps its own route', async () => {
    for (const stage of ['closeout', 'review'] as const) {
        const { f, job } = mergedCloseout({ stage });
        const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
        job.retry = { attempts: 1, limit: 3, nextAt: '', history: [], exhausted: false, stage, head: HEAD, binding: { ...bindRetry(job, 'read', 'synthetic'), claim: claim.id } };
        const check = () => withAssignment(claim, 'delivery', async () => assertNoModelFallback(job));
        if (stage === 'closeout') await expect(check()).rejects.toThrow('Automatic read retry found no harness route for closeout; no model worker was started');
        else await expect(check()).resolves.toBeUndefined();
        f.store.finishClaim(claim.id, 'completed');
    }
});

test('an adopted PR\'s closeout retry is entered although its PR is no longer open, and closes out', async () => {
    const { f, job } = mergedCloseout({ existingPR: true, worktree: '' });
    const runs = await retried(f, job);
    expect(runs).toEqual([]);
    expect(job.retry?.withdrawn).toBeUndefined();
    expect(job, job.detail).toMatchObject({ status: 'completed', stage: 'closeout' });
    expect(job.steps.filter(step => step.stage === 'closeout')).toHaveLength(1);
});

test('closeout retry entry still verifies a recorded candidate worktree and refuses a dirty one before any write', async () => {
    const { f, job } = mergedCloseout();
    const runs = await retried(f, job, () => { f.state.local.dirty = true; });
    expect(runs).toEqual([]);
    expect(job).toMatchObject({ stage: 'closeout', status: 'blocked' });
    expect(job.detail).toContain('Repair candidate changed or is dirty');
    expect(f.state.mutations).toEqual([]);
});

test('a closeout whose candidate the harness already removed is entered without verifying the missing checkout', async () => {
    const { f, job } = mergedCloseout({ candidateCleanup: { status: 'done', detail: 'Removed the candidate worktree, local branch, remote branch.', at: STOPPED } });
    rmSync(job.worktree, { recursive: true, force: true });
    // Git cannot read a checkout that is gone; the synthetic runner ignores the directory, so the read fails here.
    f.state.fail = (program, args) => program === 'git' && args.join(' ') === 'remote get-url origin' && !existsSync(job.worktree) ? `spawn git ENOENT (cwd ${job.worktree})` : false;
    const runs = await retried(f, job);
    expect(runs).toEqual([]);
    expect(job, job.detail).toMatchObject({ stage: 'closeout', status: 'completed' });
    expect(commentPosts(f)).toHaveLength(1);
});

test('a 499 after the comment Effect verifies and before the first card update is retried with one comment POST across both claims', async () => {
    const { f, job } = mergedCloseout({ status: 'queued', detail: 'Merged; closeout queued.', stop: undefined });
    // The PR's card is still in review: the stopped run never reached its move.
    f.state.cards.push({ id: 'pr-card', kind: 'PullRequest', number: 200, status: 'review' });
    let failed = false;
    f.state.fail = (_program, args) => !failed && args[1] === 'graphql' && f.state.comments.length > 0 ? (failed = true, 'gh exited 1: gh: HTTP 499') : false;
    expect(await pumpClaimed(f, job)).toEqual([]);
    expect(failed).toBe(true);
    expect(job, job.detail).toMatchObject({ stage: 'closeout', status: 'blocked', stop: { kind: 'transient' } });
    expect(job.detail).toContain('HTTP 499');
    expect(job.steps.some(step => step.stage === 'closeout')).toBe(false);
    expect(commentPosts(f)).toHaveLength(1);
    expect(effects(f).find(effect => effect.id === `harness:${job.id}:closeout-comment`)?.status).toBe('verified');
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toEqual([]);

    expect(await retried(f, job)).toEqual([]);
    expect(job, job.detail).toMatchObject({ stage: 'closeout', status: 'completed' });
    expect(job.steps.filter(step => step.stage === 'closeout')).toHaveLength(1);
    expect(commentPosts(f)).toHaveLength(1);
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.calls.some(call => call.startsWith('gh issue close'))).toBe(false);
    expect(cardWrites(f, 'issue-card')).toEqual([]);
    // The first send the stopped run never reached is made once.
    expect(cardWrites(f, 'pr-card')).toHaveLength(1);
    expect(f.state.cards.map(card => card.status)).toEqual(['done', 'done']);
    expect(effects(f).filter(effect => effect.status !== 'verified')).toEqual([]);
});

test('an issue close and comment the stopped run sent are adopted by the retry, and the issue card it never reached is moved once', async () => {
    const { f, job } = mergedCloseout({ status: 'queued', detail: 'Merged; closeout queued.', stop: undefined });
    Object.assign(f.state.issue, { state: 'open', state_reason: null });
    f.state.cards[0].status = 'review';
    let failed = false;
    f.state.fail = (_program, args) => !failed && args[1] === 'graphql' && f.state.comments.length > 0 ? (failed = true, 'gh exited 1: gh: HTTP 499') : false;
    const closes = () => f.state.calls.filter(call => call.startsWith('gh issue close'));
    await pumpClaimed(f, job);
    expect(job, job.detail).toMatchObject({ stage: 'closeout', status: 'blocked', stop: { kind: 'transient' } });
    expect(closes()).toHaveLength(1);
    expect(commentPosts(f)).toHaveLength(1);
    expect(cardWrites(f, 'issue-card')).toEqual([]);

    await retried(f, job);
    expect(job, job.detail).toMatchObject({ stage: 'closeout', status: 'completed' });
    expect(closes()).toHaveLength(1);
    expect(commentPosts(f)).toHaveLength(1);
    expect(cardWrites(f, 'issue-card')).toHaveLength(1);
    expect(f.state.cards[0].status).toBe('done');
    expect(effects(f).filter(effect => effect.status !== 'verified')).toEqual([]);
});
