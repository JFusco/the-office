import { afterEach, expect, test } from 'vitest';
import { conflictRefreshesUsed } from '../../../../server/delivery/repairs/conflict-refresh-budget';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { unpublishedSourceRepairs } from '../support/unpublished-source-repairs';

afterEach(cleanupFakes);

function candidate() {
    const job = fakeGitHub().candidate({ pr: 471, prUrl: 'https://github.com/JFusco/cms-field-vocabulary/pull/471' });
    job.steps = unpublishedSourceRepairs(job);
    return job;
}

test('charges published updates at later heads and permits a typed validation-origin source repair', () => {
    const job = candidate();
    job.steps[1].stage = 'validate';
    const prior = job.head;
    job.head = 'c'.repeat(40);
    job.steps.push({ stage: 'update-base', result: { ...job.steps[11].result, commit: job.head } });
    expect(conflictRefreshesUsed(job)).toBe(1);
    expect(job.steps[11].result.commit).toBe(prior);
});

test('a later publication cannot erase an earlier ambiguous PR boundary', () => {
    const job = candidate();
    job.steps[0].result.prId = 19;
    expect(conflictRefreshesUsed(job)).toBe(3);
    job.steps[0].result.prId = 0;
    job.steps[11].result.receipts[0].target += '/changed';
    expect(conflictRefreshesUsed(job)).toBe(3);
    job.steps[11].result.receipts = [];
    expect(conflictRefreshesUsed(job)).toBe(3);
});

test('unproven steps are charged individually, including a zero-PR sequence after publication', () => {
    const job = candidate();
    job.steps.push(...structuredClone(job.steps.slice(1, 4)));
    expect(conflictRefreshesUsed(job)).toBe(1);
    job.steps[6].result.commit = 'd'.repeat(40);
    expect(conflictRefreshesUsed(job)).toBe(2);
    job.steps[2].result.findings = [];
    expect(conflictRefreshesUsed(job)).toBe(3);
    job.steps[4].result.commit = 'e'.repeat(40);
    expect(conflictRefreshesUsed(job)).toBe(4);
});

test('an absent typed request or missing named disposition keeps the original charge', () => {
    const job = candidate();
    job.steps[1].result.resolution = null;
    job.steps[4].result.findings.pop();
    job.steps[4].result.findings.pop();
    job.steps[7].result.outcome = 'failed';
    expect(conflictRefreshesUsed(job)).toBe(3);
});

test.each(['review', 'validate'])('a foreign %s source head still consumes the third allowance', stage => {
    const job = candidate();
    const request = job.steps[1];
    request.stage = stage;
    request.result.commit = 'd'.repeat(40);
    for (const evidence of request.result.evidence) evidence.commit = request.result.commit;
    for (const commit of ['e'.repeat(40), 'f'.repeat(40)]) {
        job.steps.push({ stage: 'update-base', result: { ...job.steps[11].result, commit } });
    }
    expect(conflictRefreshesUsed(job)).toBe(3);
});

test('a diagnosis matching its original review still needs the owned writer head', () => {
    const job = candidate();
    for (const request of job.steps.slice(5, 7)) {
        request.result.commit = 'd'.repeat(40);
        for (const evidence of request.result.evidence) evidence.commit = request.result.commit;
    }
    // The foreign review also fails to confirm the preceding update.
    expect(conflictRefreshesUsed(job)).toBe(2);
});

test('a writer-origin request establishes its own unpublished candidate', () => {
    const job = candidate();
    job.steps.shift();
    job.steps[0].stage = 'implement';
    expect(conflictRefreshesUsed(job)).toBe(0);
});

test('a review reroute before work supplies no independent verdict on the repaired head', () => {
    const job = candidate();
    job.steps[8].result.outcome = 'reroute';
    job.steps[8].result.approach = job.approach;
    expect(conflictRefreshesUsed(job)).toBe(1);
});
