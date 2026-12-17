import { afterEach, expect, test, vi } from 'vitest';
import { retireCompletedIssues } from '../../../../../server/delivery/recovery/owner-completion/observe';
import { retireInactiveDeliveries } from '../../../../../server/delivery/recovery/retire-unstarted-delivery';
import { SessionBridge, type LiveSession } from '../../../../../server/workers/session-bridge';
import { cleanupFakes } from '../../support/fake-github';
import { planningFixture } from '../../support/planning-fixture';
import { closedVerdict } from './fixture';

afterEach(cleanupFakes);

test.each(['awaiting review', 'approved then stopped'])('a plan %s waits for clear ownership before completed closure can retire it', async phase => {
    const f = planningFixture();
    await f.step();
    if (phase === 'approved then stopped') {
        await f.step();
        f.ownership.ownership.status = 'owned';
        await f.step();
        expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement', steps: [{ stage: 'plan' }, { stage: 'plan-review' }] });
    } else expect(f.job).toMatchObject({ status: 'queued', stage: 'review', steps: [{ stage: 'plan' }] });
    const prior = structuredClone(f.job), writes = structuredClone(f.state.mutations);
    const read = vi.spyOn(f.delivery, 'api');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed', closed_at: new Date().toISOString() });
    f.ownership.ownership.status = 'owned';
    await retireCompletedIssues(f.delivery);
    f.ownership.ownership.status = 'clear';
    f.ownership.complete = false;
    await retireCompletedIssues(f.delivery);
    f.ownership.complete = true;
    const bridge = f.delivery.sessionBridge;
    f.delivery.sessionBridge = undefined;
    await retireCompletedIssues(f.delivery);
    expect(read).not.toHaveBeenCalled();
    expect(f.job).toEqual(prior);
    f.delivery.sessionBridge = bridge;
    f.refresh.mockImplementationOnce(async () => { f.ownership.ownership.status = 'owned'; });
    await retireCompletedIssues(f.delivery);
    expect(read).toHaveBeenCalledTimes(1);
    expect(f.job).toEqual(prior);
    expect(f.job.candidateCleanup).toBeUndefined();
    f.ownership.ownership.status = 'clear';
    await retireCompletedIssues(f.delivery);
    await retireCompletedIssues(f.delivery);
    expect(read).toHaveBeenCalledTimes(2);
    expect(f.job.status).toBe('cancelled');
    expect(f.job.steps.map(step => step.stage)).toEqual([...prior.steps.map(step => step.stage), 'external-delivery-readback']);
    expect(f.state.mutations).toEqual(writes);
});

function rejectedPlan() {
    const { f, job } = closedVerdict();
    job.steps = [];
    job.detail = 'Error: Resolve new findings before changing the route';
    job.approach = { plan: 'reviewed', review: 'full', validation: 'independent-checks', reason: 'Broad change', checks: ['unit tests'] };
    job.decisions = [{ stage: 'implement', role: 'developer', at: job.stop!.at, approach: job.approach }];
    // Legacy rejections have no saved step. The session check must survive work-log pruning too.
    f.store.state.workLog = [];
    const sessions = new SessionBridge(() => [f.store], f.execute);
    sessions.current = { observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 45_000).toISOString(),
        sessions: [], sources: [], complete: true };
    const owner: LiveSession = { id: 'external', provider: 'codex', cwd: f.repo, title: '', branch: '',
        status: 'active', source: 'fixture', project: f.store.project.id, ticket: job.key };
    const refresh = vi.fn(async () => sessions.current);
    f.delivery.sessionBridge = { refresh, forProject: sessions.forProject.bind(sessions) };
    return { f, job, sessions, owner, refresh, read: vi.spyOn(f.delivery, 'api') };
}

test.each(['owned', 'owned with advisory findings', 'owned with blocking findings', 'uncertain', 'expired', 'incomplete', 'missing'])('a rejected planning request waits without a provider read when ownership is %s', async fault => {
    const { f, job, sessions, owner, read } = rejectedPlan();
    if (fault.startsWith('owned')) sessions.current.sessions.push(owner);
    if (fault === 'owned with advisory findings') job.stop!.planningReroute = { prework: true, advisory: 1, blocking: 0, unknown: 0 };
    if (fault === 'owned with blocking findings') job.stop!.planningReroute = { prework: true, advisory: 0, blocking: 1, unknown: 0 };
    if (fault === 'uncertain') sessions.current.sessions.push({ ...owner, status: 'loaded' });
    if (fault === 'expired') sessions.current.expiresAt = new Date(0).toISOString();
    if (fault === 'incomplete') sessions.current.complete = false;
    if (fault === 'missing') f.delivery.sessionBridge = undefined;
    const prior = structuredClone(job);
    await retireInactiveDeliveries(f.delivery);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    expect(read).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual([]);
});

test('a session taking ownership during the issue read holds retirement until a later clear, completed observation', async () => {
    const { f, job, sessions, owner, refresh, read } = rejectedPlan();
    refresh.mockImplementationOnce(async () => {
        sessions.current.sessions.push(owner);
        return sessions.current;
    });
    const prior = structuredClone(job);
    await retireCompletedIssues(f.delivery);
    expect(read).toHaveBeenCalledTimes(1);
    expect(job).toEqual(prior);
    sessions.current.sessions = [{ ...owner, status: 'idle' }];
    f.state.issue.state_reason = 'not_planned';
    await retireInactiveDeliveries(f.delivery);
    await retireCompletedIssues(f.delivery);
    expect(job).toEqual(prior);
    f.state.issue.state_reason = 'completed';
    await retireCompletedIssues(f.delivery);
    await retireCompletedIssues(f.delivery);
    expect(read).toHaveBeenCalledTimes(3);
    expect(job.status).toBe('cancelled');
    expect(job.steps.map(step => step.stage)).toEqual(['external-delivery-readback']);
    expect(job.steps[0].result.receipts[0]).toMatchObject({ target: f.issueUrl, verified: true, uncertain: false });
    expect(f.delivery.jobs).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});
