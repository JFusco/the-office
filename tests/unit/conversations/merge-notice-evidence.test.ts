import { expect, test } from 'vitest';
import { MergeNoticeEvidence } from '../../../server/conversations/merge-notice-evidence';

const first = { key: 'GH-1', pr: 17 }, second = { key: 'GH-2', pr: 17 };
const hour = 3_600_000;

test('startup, a truncated hour, and the return to full coverage have distinct evidence', () => {
    let time = 0;
    const evidence = new MergeNoticeEvidence(() => time, 2);
    expect(evidence.report().window.complete).toBe(false);
    evidence.record(first, 'read-issue');
    time = hour;
    evidence.record(second, 'read-issue');
    evidence.record(second, 'issue-verified');
    expect(evidence.report()).toMatchObject({ window: { complete: false }, historyTruncated: true,
        events: [{ key: 'GH-2', outcome: 'read-issue' }, { key: 'GH-2', outcome: 'issue-verified' }] });
    time++;
    expect(evidence.report()).toMatchObject({ window: { from: 1, complete: true }, historyTruncated: false });
    time += hour;
    expect(evidence.report().events).toEqual([]);
});

test('expiry is counted on a live recheck and respects the PR or issue scope, settings and reopen', () => {
    let time = 0;
    const evidence = new MergeNoticeEvidence(() => time);
    evidence.wait(first, 'issue', 20, 'a');
    evidence.verify(second, 'a');
    time = 20;
    evidence.verify(first, 'a');
    evidence.verify(first, 'a');
    evidence.wait(first, 'pr', 30, 'a');
    time = 30;
    evidence.verify(second, 'a');
    evidence.wait(first, 'issue', 40, 'a');
    evidence.wait(first, 'pr', 40, 'a');
    evidence.open(second);
    time = 50;
    evidence.verify(first, 'a');
    evidence.wait(first, 'issue', 60, 'a');
    time = 70;
    evidence.verify(first, 'b');
    const report = evidence.report();
    expect(report.events.filter(row => row.expiredAt !== undefined).map(row => [row.key, row.expiredAt])).toEqual([['GH-1', 20], ['GH-2', 30]]);
    expect(report.observedExpiryRechecks).toBe(2);
});

test('an evicted deadline leaves the recheck unexplained', () => {
    let time = 0;
    const evidence = new MergeNoticeEvidence(() => time, 1);
    evidence.wait(first, 'issue', 1, 'a');
    evidence.wait(second, 'issue', 1, 'a');
    time = 2;
    evidence.verify(first, 'a');
    expect(evidence.report()).toMatchObject({ deadlineEvictionsSinceStart: 1, observedExpiryRechecks: 0 });
});
