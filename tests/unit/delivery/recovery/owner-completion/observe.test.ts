import { afterEach, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import type { EffectIntent } from '../../../../../src/shared';
import { retireCompletedIssues } from '../../../../../server/delivery/recovery/owner-completion/observe';
import { nativeDeliveryResolved } from '../../../../../server/it/native-delivery-resolved';
import { syncOutbox } from '../../../../../server/conversations/outbox';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation, closedVerdict } from './fixture';

afterEach(cleanupFakes);

test('an accepted blocked verdict retires once when its issue is closed as completed, and its PM row and outbox item go', async () => {
    const { f, job } = closedVerdict();
    syncOutbox(f.store.state);
    expect(f.store.state.outbox.find(item => item.id === 'ticket-job:' + job.id)?.status).toBe('open');
    const prior = JSON.parse(JSON.stringify(job));
    await Promise.all([f.delivery.observe(), f.delivery.observe()]);
    expect(job.status).toBe('cancelled');
    expect(job.detail).toBe('GH-5 was closed as completed. Retired the Office job at implement; its history is kept. Office completion is not claimed.');
    expect(job.stop).toEqual(prior.stop);
    expect(job.steps.map(step => step.stage)).toEqual(['implement', 'external-delivery-readback']);
    const receipt = job.steps[1].result.receipts[0];
    expect(receipt).toMatchObject({ id: 'external-delivery:' + job.id, action: 'external-delivery-readback', target: f.issueUrl, verified: true, uncertain: false });
    expect(JSON.parse(receipt.detail)).toMatchObject({ prior, closure: { issue: f.issueUrl, closedAt: '2026-12-05T21:12:50Z' } });
    expect(nativeDeliveryResolved(f.store, 'native-delivery:' + job.id)).toBe(true);
    const reopened = f.reopen(), saved = reopened.delivery.jobs.find(j => j.id === job.id)!;
    await reopened.delivery.observe();
    expect(saved.steps).toEqual(job.steps);
    expect(reopened.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toHaveLength(1);
    expect(pmQueueItems({ ...reopened.store.state, teamQueue: [{ project: f.store.project.id, projectName: 'fixture', job: saved }] })).toEqual([]);
    syncOutbox(reopened.store.state);
    expect(reopened.store.state.outbox.find(item => item.id === 'ticket-job:' + job.id)?.status).toBe('resolved');
    expect(f.state.mutations).toEqual([]);
});

test('an ended writer whose result was never accepted retires with its checkout, attempts and wait record handled', async () => {
    const { f, job, work } = closedImplementation();
    job.ownerCompletionWait = { stopAt: job.stop!.at, detail: 'Missing closing pull request on the latest issue closure.' };
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('cancelled');
    expect(job.detail).toContain('its history is kept and checkout cleanup is scheduled');
    expect(job.ownerCompletionWait).toBeUndefined();
    expect(existsSync(job.worktree)).toBe(true);
    expect(job.steps.at(-1)!.result).toMatchObject({ worktree: job.worktree, branch: job.branch });
    expect(f.store.state.workLog).toEqual([work]);
    expect(f.state.mutations).toEqual([]);
});

test('a job whose park never published retires with the park kept, once the comment it sent is settled', async () => {
    const { f, job } = closedVerdict();
    job.parked = { stage: 'implement', reason: 'Decision needed', at: job.stop!.at, published: false };
    const comment = { id: `harness:${job.id}:park-comment:1`, work: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id, operation: 'github-issue-comment', target: f.issueUrl,
        authorization: 'office-harness', payload: {}, expectedState: {}, status: 'uncertain', createdAt: job.stop!.at, dispatchedAt: job.stop!.at, verifiedAt: '', receipt: null, error: '', elapsedMs: null } as EffectIntent;
    f.store.putEffect(comment);
    const parked = structuredClone(job.parked);
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('blocked');
    f.store.putEffect({ ...comment, status: 'verified', verifiedAt: job.stop!.at });
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('cancelled');
    expect(job.parked).toEqual(parked);
    expect(f.state.mutations).toEqual([]);
});

test('a project in runtime-only triage retires the job triage admitted and leaves one it may not run', async () => {
    const { f, job } = closedVerdict();
    Object.assign(f.store.state.coordination!, { triage: { enabled: true, generation: 1, assignee: 'JFusco' }, backgroundActivatedAt: null });
    await f.delivery.observe();
    expect(job.status).toBe('blocked');
    job.triageEffect = 'backlog-promotion:fixture';
    await f.delivery.observe();
    expect(job.status).toBe('cancelled');
    expect(f.state.mutations).toEqual([]);
});

test.each(['open', 'closed as not planned', 'unreadable', 'paused', 'draining', 'working', 'its own pull request', 'held locally'])('a job whose issue or state is %s stays as it is', async fault => {
    const { f, job } = closedVerdict();
    if (fault === 'open') Object.assign(f.state.issue, { state: 'open', state_reason: null });
    if (fault === 'closed as not planned') f.state.issue.state_reason = 'not_planned';
    if (fault === 'unreadable') f.delivery.api = async () => { throw new Error('GitHub is unavailable'); };
    if (fault === 'paused') f.store.state.paused = true;
    if (fault === 'draining') f.store.state.draining = true;
    if (fault === 'working') job.status = 'working';
    if (fault === 'its own pull request') Object.assign(job, { pr: 200, prUrl: 'https://github.com/JFusco/cms-field-vocabulary/pull/200' });
    if (fault === 'held locally') job.dependsOnPR = 7;
    const prior = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    expect(f.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toEqual([]);
    expect(f.state.mutations).toEqual([]);
});

test('a stale open row in the inventory does not replace the fresh read, and a local hold costs no read', async () => {
    const { f, job } = closedVerdict(), api = f.delivery.api.bind(f.delivery);
    let reads = 0;
    f.delivery.api = (async (...args: Parameters<typeof api>) => { reads++; return api(...args); }) as typeof api;
    f.store.state.coordination!.listener.assigned.push({ key: job.key, status: 'open' } as never);
    job.dependsOnPR = 7;
    await retireCompletedIssues(f.delivery);
    expect([reads, job.status]).toEqual([0, 'blocked']);
    delete job.dependsOnPR;
    await retireCompletedIssues(f.delivery);
    expect([reads, job.status]).toEqual([1, 'cancelled']);
});

test('a draft whose saved result names its published pull request stays, though the job\'s own fields are empty', async () => {
    const { f, job } = closedVerdict();
    job.stage = 'draft';
    job.steps.push({ stage: 'draft', result: { ...job.steps[0].result, outcome: 'passed', prId: 119,
        receipts: [{ id: 'publish', action: 'push branch and create draft PR', target: 'https://github.com/JFusco/cms-field-vocabulary/pull/119', verified: true, uncertain: false, detail: '' }] } });
    const prior = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    expect(f.state.mutations).toEqual([]);
});

test('a pull request number a worker wrote into its blocked verdict does not keep the job', async () => {
    const { f, job } = closedVerdict();
    job.steps[0].result.prId = 1337;
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('cancelled');
});

test.each(['a claim taken and finished', 'a verified comment written'])('%s while the closure is read keeps the job for that pass only', async fault => {
    const { f, job } = closedVerdict(), api = f.delivery.api.bind(f.delivery);
    let during = true;
    f.delivery.api = (async (...args: Parameters<typeof api>) => {
        if (during && fault === 'a claim taken and finished')
            f.store.finishClaim(f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'another', 'implement', 'delivery')!.id, 'completed');
        if (during && fault === 'a verified comment written')
            f.store.putEffect({ id: 'comment', work: { projectId: f.store.project.id, kind: 'issue', id: '5' }, attemptId: 'other', operation: 'github-issue-comment', target: f.issueUrl,
                authorization: 'office-harness', payload: {}, expectedState: {}, status: 'verified', createdAt: job.stop!.at, dispatchedAt: job.stop!.at, verifiedAt: job.stop!.at,
                receipt: null, error: '', elapsedMs: null } as EffectIntent);
        during = false;
        return api(...args);
    }) as typeof api;
    const prior = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    expect(f.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toEqual([]);
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('cancelled');
});

test('a project that enters runtime-only triage while the closure is read keeps a job it may no longer run', async () => {
    const { f, job } = closedVerdict(), api = f.delivery.api.bind(f.delivery);
    f.delivery.api = (async (...args: Parameters<typeof api>) => {
        Object.assign(f.store.state.coordination!, { triage: { enabled: true, generation: 1, assignee: 'JFusco' }, backgroundActivatedAt: null });
        return api(...args);
    }) as typeof api;
    const prior = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    expect(f.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toEqual([]);
});

test.each(['a claim', 'a requeue', 'a pause'])('%s taken while the closure is read keeps the job', async fault => {
    const { f, job } = closedVerdict(), api = f.delivery.api.bind(f.delivery);
    f.delivery.api = (async (...args: Parameters<typeof api>) => {
        if (fault === 'a claim') f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'another', 'implement', 'delivery');
        if (fault === 'a requeue') { job.status = 'queued'; job.detail = 'Requeued by its card.'; }
        if (fault === 'a pause') f.store.state.paused = true;
        return api(...args);
    }) as typeof api;
    await retireCompletedIssues(f.delivery);
    expect(job.status).not.toBe('cancelled');
    expect(job.steps).toHaveLength(1);
});
