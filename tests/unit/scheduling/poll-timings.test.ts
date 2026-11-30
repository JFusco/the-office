import { expect, test } from 'vitest';
import { observePollSource, PollTimings } from '../../../server/scheduling/poll-timings';

const HOUR = 3_600_000;

test('reports the source spans, completed read and tail before and across the hour boundary', async () => {
    let now = 0;
    const timings = new PollTimings(() => now);
    const first = timings.begin();
    first.start();
    now = 10;
    await observePollSource(first, 'issues', async () => { now = 15; });
    await observePollSource(first, 'board', async () => { now = 20; });
    first.readComplete();
    now = 30;
    first.finish('completed');
    now = 60;
    const failed = timings.begin();
    failed.start();
    const error = new Error('read failed');
    await expect(observePollSource(failed, 'issues', async () => { now = 80; throw error; })).rejects.toBe(error);
    failed.finish('failed');
    expect(timings.report()).toMatchObject({
        window: { from: 0, to: 80, complete: false }, maximaMs: { pollStartGap: 60, pollTail: 10 },
        polls: [{ startedAt: 0, reads: [{ source: 'issues', startedAt: 10, endedAt: 15 }, { source: 'board', startedAt: 15, endedAt: 20 }],
            readCompletedAt: 20, endedAt: 30, outcome: 'completed' }, { reads: [{ endedAt: 80 }], readCompletedAt: null, outcome: 'failed' }],
    });
    now = HOUR + 100;
    const next = timings.begin();
    next.start();
    await observePollSource(next, 'issues', async () => {});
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
