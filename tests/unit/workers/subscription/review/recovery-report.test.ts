import { expect, it } from 'vitest';
import { recoveryReport } from '../../../../../server/workers/subscription/review/recovery-report';
import type { RecoveryEntry } from '../../../../../server/workers/subscription/review/recovery-order';

const key = ['A','OK','B','A','OK','B','OK','B','A','OK'] as const;
const pairs = key.flatMap((outcome, i) => {
    const order = i % 2 ? ['checklist','native'] as const : ['native','checklist'] as const;
    return order.map((approach): RecoveryEntry => ({
        id: String(i + 1).padStart(2, '0'), approach, attempt: 'first', outcome,
    }));
});
const failed = { ...pairs[0], outcome: 'format-retryable' };
const retry = { ...pairs[0], attempt: 'retry' };

it.each([
    ['A', 1, 0, 0], ['B', 0, 1, 0], ['OK', 0, 1, 0], ['HELP', 0, 0, 1],
])('reports retry %s separately even when it restores format only', (outcome, correct, incorrect, deferred) => {
    const before = recoveryReport([failed, ...pairs.slice(1)]);
    const after = recoveryReport([failed, { ...retry, outcome }, ...pairs.slice(1)]);
    expect(after.status).toBe('complete');
    expect(after.requests).toBe(21);
    expect(after.native.first).toEqual(before.native.first);
    expect(after.native.first).toMatchObject({ requests: 10, correct: 9, formatFailures: 1, interventions: 1 });
    expect(after.native.retries).toEqual({ requests: 1, recovered: 1, correct, incorrect, deferred, formatFailures: 0 });
    expect(after.checklist).toEqual(before.checklist);
});

it.each(['format-invalid', 'format-retryable'])('counts a first %s once without grading it', outcome => {
    const { native } = recoveryReport([{ ...failed, outcome }]);
    expect(native.first).toEqual({
        requests: 1, correct: 0, missed: 0, falseAlarms: 0, deferred: 0, formatFailures: 1, interventions: 1,
    });
    expect(native.retries.requests).toBe(0);
});

it('keeps losses, deferrals and skipped opportunities in the first cohort', () => {
    const report = recoveryReport([failed, { ...pairs[1], outcome: 'B' }, { ...pairs[2], outcome: 'A' },
        { ...pairs[3], outcome: 'HELP' }, ...pairs.slice(4)]);
    expect(report.requests).toBe(20);
    expect(report.native.first).toMatchObject({ correct: 8, deferred: 1, formatFailures: 1, interventions: 2 });
    expect(report.checklist.first).toMatchObject({ correct: 8, falseAlarms: 1, missed: 1, interventions: 2 });
    expect(report.native.retries.requests).toBe(0);
});

it('shows interrupted attempts and limits without credit or a completed score', () => {
    expect(recoveryReport([]).status).toBe('in-progress');
    for (const [outcome, status, formatFailures] of [
        [null, 'held', 0],
        ['limit', 'limit', 0],
        ['format-invalid', 'retry-failed', 1],
        ['format-retryable', 'retry-failed', 1],
    ] as const) {
        const result = recoveryReport([failed, { ...retry, outcome }]);
        expect(result.status).toBe(status);
        expect(result.native.first.interventions).toBe(1);
        expect(result.native.retries).toMatchObject({ requests: 1, recovered: 0, correct: 0, formatFailures });
    }
});

it('bounds a complete experiment to twenty first attempts plus at most twenty retries', () => {
    const all = pairs.flatMap(row => [{ ...row, outcome: 'format-retryable' }, { ...row, attempt: 'retry' }]);
    expect(recoveryReport(all.slice(0, 1))).toMatchObject({
        status: 'in-progress', firstAttemptsComplete: false, retryAvailable: true,
    });
    const lastOffer = recoveryReport(all.slice(0, -1));
    expect(lastOffer).toMatchObject({ status: 'complete', firstAttemptsComplete: true, retryAvailable: true });
    const pending = recoveryReport([...all.slice(0, -1), { ...all.at(-1), outcome: null }]);
    expect(pending).toMatchObject({ status: 'held', firstAttemptsComplete: true, retryAvailable: false });
    const lastLimit = recoveryReport([...all.slice(0, -2), { ...all.at(-2), outcome: 'limit' }]);
    expect(lastLimit).toMatchObject({ status: 'limit', firstAttemptsComplete: false, retryAvailable: false });
    const complete = recoveryReport(all);
    expect(complete).toMatchObject({ status: 'complete', requests: 40, firstAttemptsComplete: true, retryAvailable: false });
    expect(complete.native.first).toEqual(lastOffer.native.first);
    expect(complete.checklist.first).toEqual(lastOffer.checklist.first);
    for (const arm of [complete.native, complete.checklist]) {
        expect(arm.first).toMatchObject({ requests: 10, correct: 0, interventions: 10 });
        expect(arm.retries).toMatchObject({ requests: 10, recovered: 10, correct: 10 });
    }
    expect(() => recoveryReport([...all, all[0]])).toThrow();
});
