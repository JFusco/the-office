import { afterEach, expect, test } from 'vitest';
import { resumeParked } from '../../../../server/delivery/parking/resume';
import { nextJobStage, recordJobApproach } from '../../../../server/delivery/pipeline/approach';
import { protectedPlanning } from '../../../../server/delivery/pipeline/planning-reroute';
import { retireCompletedIssues } from '../../../../server/delivery/recovery/owner-completion/observe';
import { stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { reconcileReadRetries } from '../../../../server/scheduling/read-retries';
import { requeueCandidateReview } from '../../../../server/scheduling/review-transitions';
import { cleanupFakes, HEAD } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

/** Change evidence while the Lead claim still owns its original sealed result. */
function duringLead(f: ReturnType<typeof planningFixture>, change: () => void) {
    const run = f.run.getMockImplementation()!;
    f.run.mockImplementationOnce(async (...args: Parameters<typeof run>) => {
        const result = await run(...args);
        change();
        return result;
    });
}

test('after restarts the read-only Lead must approve before the developer returns, with full candidate gates intact', async () => {
    const f = planningFixture();
    await f.step();
    f.reopen();
    const before = structuredClone(f.state.mutations);
    await f.step();
    expect(f.run.mock.calls[1]?.[0], f.job.detail).toBe('lead');
    expect(f.run.mock.calls[1][3]).toMatchObject({ readOnly: true, stage: 'plan-review' });
    expect(f.state.mutations).toEqual(before);
    expect(f.job, f.job.detail).toMatchObject({ status: 'queued', stage: 'implement', steps: [{ stage: 'plan' }, { stage: 'plan-review' }] });
    f.reopen();
    expect(nextJobStage(f.job)).toBe('review');
    expect(() => recordJobApproach(f.job, { ...f.job.approach!, review: 'focused' }, 'developer')).toThrow('approved implementation plan');
    expect(() => recordJobApproach(f.job, { ...f.job.approach!, validation: 'independent-checks' }, 'developer')).toThrow('approved implementation plan');
    await f.step();
    expect(f.run.mock.calls[2]?.[0], f.job.detail).toBe('developer');
    expect(f.state.mutations).toEqual(before);
    expect(f.run.mock.calls[2][1]).toContain('independently reviewed plan');
    expect(f.run.mock.calls[2][1]).toContain(f.proposal.summary);
    expect(f.run.mock.calls[2][1]).toContain(f.verdict.summary);
    expect(f.job.status).toBe('blocked'); // The fixture asks again. A second detour cannot start.
    expect(protectedPlanning(f.job)).toBe(true);
    expect(stoppedCardEligible(f.delivery.store, f.job)).toBe(false);
});

test.each(['owned', 'stale', 'unavailable', 'wrong project', 'wrong key', 'changed base', 'mutated issue', 'altered plan'])('before review, %s stops the handoff', async change => {
    const f = planningFixture();
    await f.step();
    if (change === 'owned') f.ownership.ownership.status = 'owned';
    if (change === 'stale') f.ownership.fresh = false;
    if (change === 'wrong project') f.ownership.project = 'other';
    if (change === 'wrong key') f.ownership.key = 'GH-9';
    if (change === 'unavailable') f.ownership.complete = false;
    if (change === 'changed base') f.state.local.head = HEAD;
    if (change === 'mutated issue') f.state.issue.body = 'A different request';
    if (change === 'altered plan') f.job.steps[0].result.summary = 'Replacement';
    const before = structuredClone(f.state.mutations);
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(1);
    expect(f.state.mutations).toEqual(before);
    expect(f.job.status).toBe('blocked');
});

test.each(['blocked', 'receipt', 'no review evidence', 'finding', 'wrong head'])('Lead verdict with %s cannot authorize implementation', async change => {
    const f = planningFixture();
    await f.step();
    if (change === 'blocked') f.verdict.outcome = 'blocked';
    if (change === 'receipt') f.verdict.receipts = [{ id: '1', action: 'write', target: 'x', verified: false, uncertain: true, detail: '' }];
    if (change === 'no review evidence') f.verdict.evidence = [];
    if (change === 'finding') f.verdict.findings = f.proposal.findings;
    if (change === 'wrong head') f.verdict.commit = HEAD;
    await f.step();
    if (change === 'receipt') expect(f.job.stop?.kind).toBe('uncertain-effect');
    expect(f.job).toMatchObject({ stage: 'review', status: 'blocked', steps: [{ stage: 'plan' }, { stage: 'plan-review', result: f.verdict }] });
});

test('after review, a competing owner stops the developer before dispatch', async () => {
    const f = planningFixture();
    await f.step();
    await f.step();
    f.ownership.ownership.status = 'owned';
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});

test('a checkout change during the last ownership refresh invalidates approval before writer launch', async () => {
    const f = planningFixture();
    await f.step();
    await f.step();
    expect(f.job.stage).toBe('implement');
    f.refresh.mockImplementationOnce(async () => {}).mockImplementationOnce(async () => { f.state.local.head = HEAD; });
    await f.step();
    expect(f.state.local.head).toBe(HEAD);
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});

test('a displaced plan review cannot block the new owner of the job', async () => {
    const f = planningFixture();
    await f.step();
    const replacement = { ...structuredClone(f.job), detail: 'Another owner has taken over' };
    const prior = structuredClone(replacement);
    f.refresh.mockImplementationOnce(async () => {
        f.jobs.splice(f.jobs.indexOf(f.job), 1, replacement);
    });
    await f.step();
    expect(f.jobs).toContainEqual(prior);
    expect(f.run).toHaveBeenCalledTimes(1);
});

test.each([true, false])('the existing writer restart must return to the approved base (matches=%s)', async same => {
    const f = planningFixture();
    await f.step();
    await f.step();
    f.job.writerRestarts = [{ workId: 'interrupted-writer', stage: 'implement', at: new Date().toISOString(),
        accepted: same ? f.job.candidateBase! : HEAD, abandoned: HEAD, ref: 'refs/fixture/abandoned' }];
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(same ? 3 : 2);
    expect(f.job.writerRestarts).toHaveLength(1);
});

async function returnedFromPark() {
    const f = planningFixture();
    await f.step();
    await f.step();
    Object.assign(f.proposal, { outcome: 'blocked', approach: null, blocker: 'Confirm the report format',
        resolution: { kind: 'human-hold', findingIds: ['note'], evidenceIds: ['context'] } });
    await f.step();
    expect(f.job.parked?.published, f.job.detail).toBe(true);
    expect(f.job.steps.map(step => step.stage)).toEqual(['plan', 'plan-review', 'implement']);
    const { store } = f.delivery;
    f.state.cards[0].status = 'ready';
    const returned = { key: f.job.key, pickupStatus: 'Ready', summary: '', url: f.state.issue.html_url, assignee: 'JFusco',
        status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false };
    expect(resumeParked(store, f.jobs, [returned], { enabled: true, status: 'Ready' },
        new Map([[store.project.id, store]]), store.clock.now())).toEqual([f.job.key]);
    return f;
}

test('a human decision after the first planned writer resumes under the existing park rules and review floor', async () => {
    const f = await returnedFromPark();
    await f.step();
    expect(f.run.mock.calls[3]?.[0], f.job.detail).toBe('developer');
    expect(() => recordJobApproach(f.job, { ...f.job.approach!, review: 'focused' }, 'developer')).toThrow('Keep the approved implementation plan');
});

test.each(['owned', 'incomplete'])('a returned writer held by %s ownership cannot move or retire the ticket', async condition => {
    const f = await returnedFromPark();
    const before = structuredClone(f.state.mutations);
    if (condition === 'owned') f.ownership.ownership.status = 'owned';
    else f.ownership.complete = false;
    await f.step();
    expect(f.job).toMatchObject({ status: 'blocked', stop: { planningHold: true } });
    expect(stoppedCardEligible(f.delivery.store, f.job)).toBe(false);
    reconcileReadRetries(f.delivery.store, f.delivery.store.clock.now());
    expect(f.job.retry?.nextAt).toBeFalsy();
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    await retireCompletedIssues(f.delivery);
    expect(f.job.status).toBe('blocked');
    expect(f.state.mutations).toEqual(before);
    expect(f.run).toHaveBeenCalledTimes(3);
});

test.each(['missing check', 'less validation', 'less review', 'extra check'])('a returning writer retains the approved checks under %s', async change => {
    const f = await returnedFromPark();
    const approach = structuredClone(f.job.approach!);
    if (change === 'missing check') approach.checks = ['different check'];
    if (change === 'less validation') approach.validation = 'independent-checks';
    if (change === 'less review') approach.review = 'focused';
    if (change === 'extra check') approach.checks.push('extra check');
    f.job.approach = approach;
    f.delivery.store.save();
    f.reopen();
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(change === 'extra check' ? 4 : 3);
    if (change !== 'extra check') expect(f.job).toMatchObject({ status: 'blocked', stop: { planningHold: true } });
});

test('a late loss of required checks also stops the authorized park return before dispatch', async () => {
    const f = await returnedFromPark();
    f.refresh.mockImplementationOnce(async () => {}).mockImplementationOnce(async () => {
        f.job.approach = { ...f.job.approach!, checks: ['different check'] };
    });
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(3);
    expect(f.job).toMatchObject({ status: 'blocked', stop: { planningHold: true } });
});

test('a sealed failed Lead verdict preserves an uncertain receipt across restart', async () => {
    const f = planningFixture();
    await f.step();
    f.verdict.outcome = 'failed';
    f.verdict.receipts = [{ id: 'write', action: 'update', target: 'x', verified: false, uncertain: true, detail: '' }];
    await f.step();
    f.reopen();
    expect(f.job).toMatchObject({ stage: 'review', status: 'blocked', stop: { kind: 'uncertain-effect' } });
    expect(f.job.steps[1]).toMatchObject({ stage: 'plan-review', result: f.verdict });
    expect(f.run).toHaveBeenCalledTimes(2);
});

test.each(['replaced', 'edited', 'extended'])('a %s plan retains the superseded Lead receipt and prevents replay or retirement', async change => {
    const f = planningFixture();
    await f.step();
    f.verdict.receipts = [{ id: 'write', action: 'update', target: 'x', verified: false, uncertain: change !== 'edited', detail: '' }];
    duringLead(f, () => {
        if (change === 'replaced') f.job.steps[0] = structuredClone(f.job.steps[0]);
        if (change === 'edited') f.job.steps[0].result.summary = 'Changed proposal';
        if (change === 'extended') f.job.steps.push({ stage: 'other', result: structuredClone(f.proposal) });
    });
    await f.step();
    const bridge = f.delivery.sessionBridge;
    f.reopen();
    f.delivery.sessionBridge = bridge;
    expect(f.job.stop?.kind).toBe('uncertain-effect');
    expect(f.job.steps.at(-1)).toMatchObject({ stage: 'superseded-stage-result', result: f.verdict });
    expect(f.job.steps.some(s => s.stage === 'plan-review')).toBe(false);
    expect(() => requeueCandidateReview(f.job, f.delivery.store)).toThrow();
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    await retireCompletedIssues(f.delivery);
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});

test('a sealed Lead receipt cannot be attached to a replacement job', async () => {
    const f = planningFixture();
    await f.step();
    const replacement = structuredClone(f.job), before = structuredClone(replacement);
    f.verdict.receipts = [{ id: 'write', action: 'update', target: 'x', verified: false, uncertain: true, detail: '' }];
    duringLead(f, () => { f.jobs.splice(f.jobs.indexOf(f.job), 1, replacement); });
    await f.step();
    expect(f.jobs).toContainEqual(before);
    expect(f.run).toHaveBeenCalledTimes(2);
});

test.each(['body', 'updated', 'closed', 'reassigned'])('a change to the issue during Lead assessment invalidates approval (%s)', async change => {
    const f = planningFixture();
    await f.step();
    const before = structuredClone(f.state.mutations);
    duringLead(f, () => {
        if (change === 'body') f.state.issue.body = 'New requirements';
        if (change === 'updated') f.state.issue.updated_at = '2026-12-01T02:00:00Z';
        if (change === 'closed') f.state.issue.state = 'closed';
        if (change === 'reassigned') f.state.issue.assignees = [{ login: 'other' }];
    });
    await f.step();
    expect(f.run).toHaveBeenCalledTimes(2);
    expect(f.job).toMatchObject({ stage: 'review', status: 'blocked' });
    expect(f.job.steps.some(s => s.stage === 'plan-review')).toBe(false);
    expect(f.state.mutations).toEqual(before);
});

test('a changed repository URL alone invalidates approval', async () => {
    const f = planningFixture();
    await f.step();
    await f.step();
    f.state.issue.html_url = 'https://github.com/other/repository/issues/5';
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});

test.each(['ready', 'block', 'progress'])('a planned writer never rewrites %s while checking the final owner', async lane => {
    const f = planningFixture();
    await f.step();
    await f.step();
    f.state.cards[0].status = lane;
    const before = structuredClone(f.state.mutations);
    f.refresh.mockImplementationOnce(async () => {}).mockImplementationOnce(async () => { f.ownership.ownership.status = 'owned'; });
    await f.step();
    expect(f.state.mutations).toEqual(before);
    expect(f.state.cards[0].status).toBe(lane);
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});

test('even a clear owner cannot consume a card returned to Ready during planning', async () => {
    const f = planningFixture();
    await f.step();
    await f.step();
    const before = structuredClone(f.state.mutations);
    f.refresh.mockImplementationOnce(async () => {}).mockImplementationOnce(async () => { f.state.cards[0].status = 'ready'; });
    await f.step();
    expect(f.state.mutations).toEqual(before);
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.job.status).toBe('blocked');
    expect(f.run).toHaveBeenCalledTimes(2);
});
