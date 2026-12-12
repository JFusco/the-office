import { afterEach, expect, test } from 'vitest';
import { githubTriageFixture } from '../../../../fixtures/github-assignment-poll';
import { recordDeclineStop } from '../../../../../server/delivery/pipeline/technical-review/decline-stop';
import { stopReason } from '../../../../../server/delivery/pipeline/stop-reason';
import { requeueReturned } from '../../../../../server/delivery/parking/requeue-returned';
import { stoppedAt, stoppedCardEligible } from '../../../../../server/delivery/stopped-card/eligible';
import { deliveryRetryDecision } from '../../../../../server/delivery/attempts/delivery-retry';
import { writerRestartPending } from '../../../../../server/delivery/attempts/restart-writer';
import { stoppedRecord } from '../../../../../server/incidents/sources/stopped-record';
import { expectedWait } from '../../../../../server/incidents/expected-block';
import { stopCause } from '../../../../../server/scheduling/stop-cause';
import type { AssignedIssue, OfficeSnapshot, TicketJob } from '../../../../../src/shared';
import { cleanupFakes } from '../../support/fake-github';

afterEach(() => { cleanupFakes(); });

const DECLINED_AT = '2026-10-31T12:05:00Z', BEFORE_AT = '2026-10-31T12:04:00Z', RETURNED_AT = '2026-10-31T12:30:00Z';
const DECLINED = 'Technical review declined (github-instruction-readback-unavailable).';

/** A triage-admitted job whose technical review the harness just declined, as `decide-review.ts` leaves it. */
async function declinedReview() {
    const x = githubTriageFixture({ accessibility: true });
    const bridge = { refresh: async () => {}, forProject: () => ({ ownership: { status: 'clear' } }) } as unknown as typeof x.office.sessionBridge;
    x.office.sessionBridge = bridge;
    await x.office.poll();
    x.moveBacklog();
    x.readyDirect();
    await x.office.poll();
    x.reopen();
    x.office.sessionBridge = bridge;
    await x.office.poll();
    const [job] = x.office.state.jobs!;
    expect(job).toMatchObject({ key: 'GH-101', status: 'queued' });
    Object.assign(job, { stage: 'review', status: 'blocked', detail: DECLINED, updatedAt: DECLINED_AT });
    delete job.stop;
    return { x, job, store: x.office.store };
}
const card = (job: TicketJob, at: string) =>
    [{ key: job.key, pickupStatus: 'In review', pickupBoard: { revision: JSON.stringify(['value', at]) } }] as AssignedIssue[];

test('a declined review records the shared stop shape at the decision time', async () => {
    const { job } = await declinedReview();
    recordDeclineStop(job, false, DECLINED_AT);
    expect(job.stop).toEqual({ ...stopReason(new Error(DECLINED), false, new Date(DECLINED_AT)), at: DECLINED_AT });
    expect(job.stop).toEqual({ kind: 'unclassified', at: DECLINED_AT });
});

test('a decision that queues the job records no stop', async () => {
    const { job } = await declinedReview();
    job.status = 'queued';
    recordDeclineStop(job, false, DECLINED_AT);
    expect(job.stop).toBeUndefined();
});

test('a card return placed after the decline requeues the review, and one placed before it does not', async () => {
    const { store, job } = await declinedReview();
    // Without a stop, as before the fix, even a later return could not be ordered against the decline.
    expect(requeueReturned(store, [structuredClone(job)], card(job, RETURNED_AT))).toEqual([]);
    recordDeclineStop(job, false, DECLINED_AT);
    expect(requeueReturned(store, [job], card(job, BEFORE_AT))).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(requeueReturned(store, [job], card(job, RETURNED_AT))).toEqual([job.key]);
    expect(job).toMatchObject({ status: 'queued', stage: 'review' });
    expect(job.detail).toMatch(/^Card returned to In review; /);
});

test('a decline with an unconfirmed write is not rerun by a card return', async () => {
    const { store, job } = await declinedReview();
    job.detail = 'Technical review declined (review-reported-unresolved-write).';
    job.steps.push({ stage: 'review-refused', result: { outcome: 'blocked', receipts: [{ status: 'uncertain' }] } } as never);
    recordDeclineStop(job, false, DECLINED_AT);
    expect(requeueReturned(store, [job], card(job, RETURNED_AT))).toEqual([]);
    expect(job.status).toBe('blocked');
    expect(deliveryRetryDecision(store, job, store.clock.now()).state).not.toBe('pending');
});

test('every reader of stop identity reads an ordinary decline as it read the decline with no stop', async () => {
    const { x, store, job } = await declinedReview();
    const before = structuredClone(job);
    recordDeclineStop(job, false, DECLINED_AT);
    const now = store.clock.now();
    const jobs = x.office.state.jobs!;
    const read = (subject: TicketJob) => {
        jobs.splice(0, jobs.length, subject);
        const record = stoppedRecord(store.state as OfficeSnapshot, { projectId: store.project.id, kind: 'delivery', id: subject.id }, 'review');
        const retry = deliveryRetryDecision(store, subject, now);
        return {
            // Stopped-card scheduling: the same episode and the same eligibility.
            card: stoppedAt(subject), cardEligible: stoppedCardEligible(store, subject),
            // Incident observation: the same episode, the same kind once the stopped-work fallback applies, the same expected wait.
            episode: record?.episode, kind: record?.kind || 'unclassified', standing: record?.standing,
            expected: expectedWait(record?.facts ?? {}), cause: stopCause(subject),
            // Writer restart: never a review stage.
            restart: writerRestartPending(store, subject),
            // Retry binding: the same decision; only the stop identity it binds to is now the decline's own.
            retry: { state: retry.state, reason: retry.reason, stage: retry.stage, head: retry.head },
        };
    };
    const without = read(before), withStop = read(job);
    expect(withStop).toEqual(without);
    expect(withStop).toMatchObject({ episode: DECLINED_AT, kind: 'unclassified', expected: null, cause: undefined, restart: false,
        retry: { state: 'none' } });
    expect(deliveryRetryDecision(store, job, now).stop).toBe(DECLINED_AT);
});

test('a decline while the Office is paused records a paused stop, as the review refusal does', async () => {
    const { store, job } = await declinedReview();
    job.detail = 'Technical review declined (delivery-paused-or-held).';
    recordDeclineStop(job, true, DECLINED_AT);
    expect(job.stop).toEqual({ kind: 'paused', at: DECLINED_AT });
    expect(job.stop?.kind).toBe(stopReason(new Error('Current GitHub technical review instructions could not be verified.'), true, new Date(DECLINED_AT)).kind);
    // Paused work is left for deliberate reconciliation: no Block card after the Office resumes, and a person's return still reruns it.
    store.state.paused = false;
    expect(stoppedCardEligible(store, job)).toBe(false);
    expect(stopCause(job)).toBe('paused');
    expect(requeueReturned(store, [job], card(job, RETURNED_AT))).toEqual([job.key]);
});
