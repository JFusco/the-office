import { expect, test } from 'vitest';
import { observePollSource, PollTimings } from '../../../server/scheduling/poll-timings';

const HOUR = 3_600_000;

test('reports the source spans, completed read and tail before and across the hour boundary', async () => {
    let now = 0;
    const timings = new PollTimings(() => now);
    const first = timings.begin();
    first.start();
    now = 10;
    await observePollSource(first, 'issues', async dispatched => { dispatched(); now = 15; });
    await observePollSource(first, 'board', async dispatched => { dispatched(); now = 20; });
    first.readComplete();
    now = 30;
    first.finish('completed');
    now = 60;
    const failed = timings.begin();
    failed.start();
    const error = new Error('read failed');
    await expect(observePollSource(failed, 'issues', async dispatched => { dispatched(); now = 80; throw error; })).rejects.toBe(error);
    failed.finish('failed');
    expect(timings.report()).toMatchObject({
        window: { from: 0, to: 80, complete: false }, maximaMs: { pollStartGap: 60, pollTail: 10 },
        polls: [{ startedAt: 0, reads: [{ source: 'issues', startedAt: 10, endedAt: 15 }, { source: 'board', startedAt: 15, endedAt: 20 }],
            readCompletedAt: 20, endedAt: 30, outcome: 'completed' }, { reads: [{ endedAt: 80 }], readCompletedAt: null, outcome: 'failed' }],
    });
    now = HOUR + 100;
    const next = timings.begin();
    next.start();
    await observePollSource(next, 'issues', async dispatched => { dispatched(); });
    next.readComplete();
    next.finish('completed');
    expect(timings.report()).toMatchObject({
        window: { from: 100, to: now, complete: true }, polls: [{ startedAt: now }],
        maximaMs: { pollStartGap: now - 60, effectiveSourceGap: now - 10, enqueueToClaim: null },
    });
    const restarted = new PollTimings(() => now);
    expect(restarted.report()).toMatchObject({ window: { from: now, to: now, complete: false }, polls: [], maximaMs: { effectiveSourceGap: null } });
});

test('a request queued ahead of its first due tick has no measured due-to-enqueue delay', () => {
    const timings = new PollTimings(() => 20);
    const request = { id: 'manual', status: 'queued' as const, requestedAt: new Date(5).toISOString() };
    timings.scheduled(request, 12);
    const poll = timings.begin(request);
    poll.finish('skipped');
    expect(timings.report()).toMatchObject({ polls: [{ dueAt: null, enqueuedAt: 5, claimedAt: null, startedAt: null, outcome: 'skipped' }] });
});

test('a claim after an hour still uses the original queued row and measures the full wait', () => {
    let now = 0;
    const timings = new PollTimings(() => now);
    now = 100;
    const request = { id: 'poll', status: 'queued' as const, requestedAt: new Date(now).toISOString() };
    timings.scheduled(request, 10);
    now += HOUR + 500;
    timings.scheduled(request, 200);
    expect(timings.report()).toMatchObject({ polls: [{ outcome: 'enqueued', dueAt: 10, enqueuedAt: 100 }],
        maximaMs: { dueToEnqueue: null, enqueueToClaim: null } });
    const trace = timings.begin(request, { id: 'claim', work: { kind: 'reconciliation', projectId: 'brain', id: 'poll' },
        stage: 'poll', owner: 'fixture', status: 'running', claimedAt: new Date(now).toISOString(), endedAt: '' });
    trace.start();
    trace.finish('completed');
    expect(timings.report()).toMatchObject({ polls: [{ outcome: 'completed', dueAt: 10, enqueuedAt: 100 }],
        maximaMs: { dueToEnqueue: null, enqueueToClaim: HOUR + 500 } });
});
