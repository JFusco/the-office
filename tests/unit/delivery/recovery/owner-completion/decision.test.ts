import { sessionScope } from '../../../../../server/workers/session-scope';
import { afterEach, expect, test } from 'vitest';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { resumeParked } from '../../../../../server/delivery/parking/resume';
import { cleanupFakes } from '../../support/fake-github';
import { closedVerdict } from './fixture';
import { decideClosedJob } from '../../../../../server/delivery/recovery/owner-completion/decision';
import { retireCompletedIssues } from '../../../../../server/delivery/recovery/owner-completion/observe';

afterEach(cleanupFakes);

function parked() {
    const { f, job } = closedVerdict();
    f.state.issue.node_id = 'issue-node';
    job.parked = { published: true, stage: job.stage, at: job.stop!.at, reason: 'Another checkout' };
    const stores = () => new Map([[f.store.project.id, f.store]]);
    const inspect = () => decideClosedJob(f.delivery, job.key, 'inspect-closed-job', undefined, stores, () => false);
    const apply = (proof: unknown) => decideClosedJob(f.delivery, job.key, 'retire-closed-job', proof, stores, () => false);
    return { f, job, inspect, apply };
}

test.each(['completed', 'not_planned'])('only an explicit decision settles a published park on %s', async reason => {
    const { f, job, inspect, apply } = parked();
    f.state.issue.state_reason = reason;
    const original = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    const report = await inspect();
    expect(report.closure).toEqual({ node: 'issue-node', closedAt: f.state.issue.closed_at, reason });
    const issues = (output: string) => sessionScope([
        { type: 'session_meta', payload: { id: 'preview' } },
        { type: 'event_msg', payload: { type: 'task_started' } },
        { type: 'response_item', payload: { type: 'function_call_output', output } },
    ].map(row => JSON.stringify(row)).join('\n'), 'preview', [f.store.project]).scopes.flatMap(s => s.issues);
    expect(issues(f.issueUrl)).toEqual([5]);
    expect(issues(JSON.stringify(report))).toEqual([]);
    expect(job).toEqual(original);
    await expect(apply(undefined)).rejects.toThrow('Inspect');
    await expect(apply(report.confirmation)).resolves.toMatchObject({ retired: true });
    expect(resumeParked(f.store, [job], [{ key: job.key, pickupStatus: 'Ready' } as never],
        { enabled: true, status: 'Ready' }, new Map(), new Date())).toEqual([]);
    expect(job.status).toBe('cancelled');
    expect(job.parked).toEqual(original.parked);
    expect(job.candidateCleanup).toBeUndefined();
    const receipt = job.steps.at(-1)!.result.receipts[0];
    expect(JSON.parse(receipt.detail)).toMatchObject({ closure: { issue: f.issueUrl, reason }, confirmation: report.confirmation });
    expect(f.state.mutations).toEqual([]);
    await expect(apply(report.confirmation)).rejects.toThrow('One stopped');
    expect(f.reopen().delivery.jobs[0].status).toBe('cancelled');
});

test.each([
    ['open', 'exact closed issue'], ['different issue', 'exact closed issue'], ['changed closure', 'Inspect the current'],
    ['changed job', 'Inspect the current'], ['active request', 'owns this ticket'], ['published PR', 'unpublished delivery'],
    ['unconfirmed receipt', 'needs read-back'], ['incomplete board move', 'needs settlement'], ['routed card', 'needs settlement'],
    ['attached alert', 'Dependabot alert'], ['paused', 'running GitHub'], ['draining', 'running GitHub'],
])('retains the job on %s', async (change, message) => {
    const { f, job, inspect, apply } = parked();
    const { confirmation } = await inspect();
    if (change === 'paused') f.store.state.paused = true;
    if (change === 'draining') f.store.state.draining = true;
    if (change === 'routed card') job.stoppedCard = { id: 'a', stage: job.stage, stop: '', reason: '', repository: '', phase: 'pending',
        route: { project: 'p', field: 'field', item: 'item', source: 'current', block: 'block' } };
    if (change === 'open') f.state.issue.state = 'open';
    if (change === 'different issue') f.state.issue.html_url += '0';
    if (change === 'changed closure') f.state.issue.state_reason = 'not_planned';
    if (change === 'changed job') job.detail += ' New decision';
    if (change === 'active request') (f.store.state.coordination!.requests ??= []).push({ key: job.key, status: 'queued' } as never);
    if (change === 'published PR') job.pr = 20;
    if (change === 'unconfirmed receipt') job.steps[0].result.receipts.push({ id: 'r', action: 'push', target: '', verified: false, uncertain: true, detail: '' });
    if (change === 'incomplete board move') job.stoppedCard = { id: 'a', stage: job.stage, stop: '', reason: '', repository: '', phase: 'moved' };
    if (change === 'attached alert') (f.store.state.coordination!.alertIssues ??= []).push({ issue: f.state.issue.number } as never);
    await expect(apply(confirmation)).rejects.toThrow(message);
    expect(job.status).toBe('blocked');
    expect(f.state.mutations).toEqual([]);
});

test('a decision is cancelled when the original work changes during the provider read', async () => {
    const { f, job, inspect, apply } = parked();
    const { confirmation } = await inspect();
    f.delivery.api = async () => { job.branch = 'changed'; return f.state.issue; };
    await expect(apply(confirmation)).rejects.toThrow('changed during inspection');
    expect(job.status).toBe('blocked');
});

test('an unsent card can retire with the closed issue without dispatching it', async () => {
    const { f, job, inspect, apply } = parked();
    delete job.parked;
    job.stoppedCard = { id: 'a', stage: job.stage, stop: '', reason: '', repository: f.store.project.repository, phase: 'pending' };
    await retireCompletedIssues(f.delivery);
    expect(job.status).toBe('blocked');
    await apply((await inspect()).confirmation);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination?.requests?.some(r => r.key === job.key)).toBeFalsy();
    expect(job.status).toBe('cancelled');
    expect(f.state.mutations).toEqual([]);
});

test('a planning hold requires clear ownership and survives cancellation', async () => {
    const { f, job, inspect, apply } = parked();
    job.stop!.planningHold = true;
    await expect(inspect()).rejects.toThrow('Planning ownership is not clear');
    const view = { fresh: true, complete: true, project: f.store.project.id, key: job.key, ownership: { status: 'clear', matches: [] } };
    f.delivery.sessionBridge = { refresh: async () => {}, forProject: () => view } as unknown as typeof f.delivery.sessionBridge;
    const report = await inspect();
    view.ownership.status = 'owned';
    await expect(apply(report.confirmation)).rejects.toThrow('Planning ownership is not clear');
    view.ownership.status = 'clear';
    await apply(report.confirmation);
    expect(job.stop?.planningHold).toBe(true);
    expect(job.candidateCleanup).toBeUndefined();
});
