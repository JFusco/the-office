import { afterEach, expect, test } from 'vitest';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { implementInstruction } from '../../../../server/delivery/harness/stage-instructions';
import { retireCompletedIssues } from '../../../../server/delivery/recovery/owner-completion/observe';
import { stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { saveEffect } from '../support/marker-records';
import { dependency } from '../support/refusal-fixture';
import { planningRejection, protectedPlanning } from '../../../../server/delivery/pipeline/planning-reroute';
import { cleanupFakes, HEAD } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

test('only explicit advisory notes survive the pre-work handoff', async () => {
    const f = planningFixture();
    await f.step();
    expect(f.job, f.job.detail).toMatchObject({ status: 'queued', stage: 'review', head: '', pr: 0,
        steps: [{ stage: 'plan', result: { outcome: 'reroute', findings: f.proposal.findings } }] });
    expect(f.run.mock.calls[0][1]).toContain('proposed steps in summary');
});

test.each([false, undefined])('a non-advisory finding (%s) retains only the supported diagnosis', async advisory => {
    const f = planningFixture();
    if (advisory === undefined) delete f.proposal.findings[0].advisory;
    else f.proposal.findings[0].advisory = advisory;
    await f.step();
    f.reopen();
    expect(f.job.status).toBe('blocked');
    expect(planningRejection(f.job), f.job.detail).toBe(advisory === false ? 'worker' : 'unknown');
    expect(f.job.steps).toHaveLength(0);
});

test.each(['dirty tree', 'published', 'commit', 'receipt', 'paid', 'blocker', 'weaker checks', 'wrong branch', 'unavailable owner'])(
    '%s cannot open the planning route', async reason => {
        const f = planningFixture();
        if (reason === 'dirty tree') f.state.local.dirty = true;
        if (reason === 'published') f.state.remote[f.job.branch] = HEAD;
        if (reason === 'commit') f.proposal.commit = HEAD;
        if (reason === 'receipt') f.proposal.receipts.push({ id: '1', action: 'write', target: 'target', verified: true, uncertain: false, detail: '' });
        if (reason === 'paid') f.proposal.paidRuns = 1;
        if (reason === 'blocker') f.proposal.blocker = 'Need an answer';
        if (reason === 'weaker checks') f.proposal.approach!.validation = 'developer-checks';
        if (reason === 'wrong branch') f.proposal.branch = 'foreign';
        if (reason === 'unavailable owner') f.ownership.complete = false;
        await f.step();
        expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement' });
        if (reason === 'receipt') expect(f.job.steps).toMatchObject([{ stage: 'implement', result: { receipts: f.proposal.receipts } }]);
        else expect(f.job.steps).toHaveLength(0);
        expect(planningRejection(f.job)).toBeUndefined();
    });

test('a prior browser requirement cannot be reduced while requesting a plan', async () => {
    const f = planningFixture();
    f.job.approach = { ...f.proposal.approach!, plan: 'brief' };
    f.proposal.approach!.validation = 'independent-checks';
    await f.step();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement', approach: { validation: 'browser' } });
});

test('an unrelated zero-finding reroute retains its existing route', async () => {
    const f = planningFixture();
    f.proposal.findings = [];
    f.proposal.approach!.plan = 'brief';
    await f.step();
    expect(f.job).toMatchObject({ status: 'queued', stage: 'implement', steps: [{ stage: 'implement', result: f.proposal }] });
});

test('an owner present before dispatch prevents a proposal from being sealed', async () => {
    const f = planningFixture();
    f.ownership.ownership.status = 'owned';
    await f.step();
    f.reopen();
    expect(f.run).not.toHaveBeenCalled();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement', steps: [] });
    expect(f.job.detail).toContain('Another checkout is reserved');
    expect(f.job.stop?.planningReroute).toBeUndefined();
});

test.each(['ownership', 'checkout'])('a sealed proposal retains bounded counts when the %s check fails', async guard => {
    const f = planningFixture();
    f.proposal.findings[0].summary = 'Private detail';
    // A competing owner appears after the writer seals the proposal.
    if (guard === 'ownership') f.refresh.mockImplementationOnce(async () => { f.ownership.ownership.status = 'owned'; });
    else f.refresh.mockImplementationOnce(async () => { f.state.local.dirty = true; });
    await f.step();
    f.reopen();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement', steps: [],
        stop: { kind: 'unclassified', planningReroute: { advisory: 1, blocking: 0, unknown: 0, prework: false } } });
    expect(f.job.detail).toContain(guard === 'ownership' ? 'ownership check' : 'clean checkout changed');
    expect(JSON.stringify(f.job.stop)).not.toContain('Private detail');
    expect(planningRejection(f.job)).toBeUndefined();
    expect(f.job.retry?.nextAt).toBeFalsy();
    expect(f.run).toHaveBeenCalledTimes(1);
});

test.each(['uncertain', 'unverified'])('a proposal reporting an %s write retains the receipt before any approach change', async mode => {
    const f = planningFixture();
    const receipt = { id: '1', action: 'write', target: 'x', verified: false, uncertain: mode === 'uncertain', detail: '' };
    f.proposal.receipts = [receipt];
    await f.step();
    f.reopen();
    expect(f.job).toMatchObject({ stage: 'implement', status: 'blocked', stop: { kind: 'uncertain-effect' },
        steps: [{ stage: 'implement', result: { receipts: [receipt] } }] });
    expect(f.job.approach).toBeUndefined();
    expect(planningRejection(f.job)).toBeUndefined();
    expect(f.run).toHaveBeenCalledTimes(1);
});

test.each(['focused', 'developer-checks'])('a first request cannot lower the retained gates to %s', async reduction => {
    const f = planningFixture();
    const previous = { ...f.proposal.approach!, plan: 'brief', validation: 'independent-checks' } as const;
    f.job.approach = previous;
    f.job.decisions = [{ role: 'developer', stage: 'implement', at: f.job.requestedAt, approach: previous }];
    const decisions = structuredClone(f.job.decisions);
    f.proposal.approach!.validation = 'independent-checks';
    if (reduction === 'focused') f.proposal.approach!.review = 'focused';
    else f.proposal.approach!.validation = 'developer-checks';
    await f.step();
    f.reopen();
    expect(f.job).toMatchObject({ stage: 'implement', status: 'blocked', approach: previous, decisions });
    expect(f.job.steps).toHaveLength(0);
});

test.each(['number', 'repository'])('a mismatched issue %s cannot enter planning', async mismatch => {
    const f = planningFixture();
    if (mismatch === 'number') f.state.issue.number++;
    else f.state.issue.html_url = 'https://github.com/other/repository/issues/5';
    // Exercise the exact issue response independent of the automatic pickup lane.
    delete f.job.automaticStatus;
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.job.steps).toHaveLength(0);
});

test('the planning invitation is only offered to eligible first writers', () => {
    const f = planningFixture(), project = f.delivery.store.project;
    const prompt = (job: typeof f.job) => implementInstruction(project, job, f.state.issue.number, f.delivery.store.dataRoot);
    const binding = { projectId: project.id, repository: project.repository, jobId: f.job.id, issue: f.state.issue.number, trackingId: 'alert', alert: 1 };
    expect(prompt(f.job)).toContain('proposed steps in summary');
    for (const exclusion of [{ prerequisites: [dependency(project.id, '9')] }, { dependabotWriterBinding: binding }, { existingPR: true },
        { refusalPickup: { step: 0, lane: 'Ready' } }, { releaseMarkerReturns: {} }])
        expect(prompt({ ...f.job, ...exclusion })).not.toContain('proposed steps in summary');
});

test('an explicit planning request with retained prerequisites has no fallback to unchecked implementation', async () => {
    const f = planningFixture();
    f.job.prerequisites = [dependency(f.delivery.store.project.id, '9')];
    await f.step();
    expect(f.run.mock.calls[0][1]).not.toContain('proposed steps in summary');
    expect(f.job).toMatchObject({ stage: 'implement', status: 'blocked', steps: [] });
    expect(protectedPlanning(f.job)).toBe(true);
    expect(planningRejection(f.job)).toBeUndefined();
});

test.each(['wrong worker ticket', 'missing bound proof', 'mismatched seal'])('an unverified proposal (%s) retains a hold without authenticating its findings', async failure => {
    const f = planningFixture(worker => {
        if (failure === 'wrong worker ticket') worker.ticket = 'GH-9';
        if (failure === 'missing bound proof') worker.provider = 'codex';
    });
    if (failure === 'mismatched seal') {
        const run = f.run.getMockImplementation()!;
        f.run.mockImplementationOnce(async (...args) => ({ ...await run(...args), summary: 'Altered' }));
    }
    f.proposal.findings[0].advisory = false;
    await f.step();
    f.reopen();
    const { store } = f.delivery;
    expect(f.job, f.job.detail).toMatchObject({ stage: 'implement', status: 'blocked', steps: [], stop: { planningHold: true } });
    expect(f.job.stop?.planningReroute).toBeUndefined();
    expect(planningRejection(f.job)).toBeUndefined();
    expect(protectedPlanning(f.job)).toBe(true);
    expect(stoppedCardEligible(store, f.job)).toBe(false);
    expect(deliveryRetryDecision(store, f.job, store.clock.now()).state).not.toBe('pending');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed', closed_at: new Date().toISOString() });
    const before = structuredClone(f.state.mutations);
    await retireCompletedIssues(f.delivery); // No live ownership bridge after reopen.
    expect(f.job.status).toBe('blocked');
    expect(f.state.mutations).toEqual(before);
});

test('a displaced proposal cannot leave a hold on a different claim', async () => {
    const f = planningFixture(worker => { worker.ticket = 'GH-9'; });
    const replacement = structuredClone(f.job), run = f.run.getMockImplementation()!;
    replacement.detail = 'New owner';
    const before = structuredClone(replacement);
    f.run.mockImplementationOnce(async (...args) => {
        const proposal = await run(...args);
        f.jobs.splice(f.jobs.indexOf(f.job), 1, replacement);
        return proposal;
    });
    await f.step();
    expect(f.jobs).toContainEqual(before);
});

test.each(['proposal', 'lead', 'dispatch'])('an Effect appearing during the final %s checks prevents advancement', async phase => {
    const f = planningFixture();
    if (phase !== 'proposal') await f.step();
    if (phase === 'dispatch') await f.step();
    if (phase === 'proposal') f.proposal.findings[0].advisory = false;
    else f.refresh.mockImplementationOnce(async () => {});
    f.refresh.mockImplementationOnce(async () => {
        saveEffect(f.delivery.store, f.job, 'concurrent', 'git-push', phase === 'lead' ? 'verified' : 'uncertain');
    });
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('unsettled effects');
    expect(f.job.steps).toHaveLength(phase === 'proposal' ? 0 : phase === 'lead' ? 1 : 2);
    expect(f.run).toHaveBeenCalledTimes(phase === 'proposal' ? 1 : 2);
    if (phase === 'proposal') {
        expect(f.job.stop?.planningReroute?.prework).toBe(false);
        expect(planningRejection(f.job)).toBeUndefined();
    }
});

test.each(['body', 'timestamp', 'closed', 'different admitted owner'])('an issue change during proposal (%s) leaves fault unclassified', async change => {
    const f = planningFixture(), run = f.run.getMockImplementation()!;
    f.job.admittedAssignees = ['JFusco', 'other-owner'];
    f.proposal.findings[0].advisory = false;
    let writes = 0;
    f.run.mockImplementationOnce(async (...args) => {
        writes = f.state.mutations.length;
        const proposal = await run(...args);
        if (change === 'body') f.state.issue.body = 'Changed request';
        if (change === 'timestamp') f.state.issue.updated_at = '2026-12-11T00:00:00Z';
        if (change === 'closed') f.state.issue.state = 'closed';
        if (change === 'different admitted owner') f.state.issue.assignees = [{ login: 'other-owner' }];
        return proposal;
    });
    await f.step();
    expect(f.job, f.job.detail).toMatchObject({ status: 'blocked', steps: [], stop: { planningReroute: { blocking: 1, prework: false } } });
    expect(planningRejection(f.job)).toBeUndefined();
    expect(f.state.mutations).toHaveLength(writes);
});
