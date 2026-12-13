import { test, expect } from 'vitest';
import { blockedSummary } from '../../../src/health/blocked-summary';

test('shows historical failures after stops with no recorded cause', () => {
    expect(blockedSummary({"blocked":2,"blockedCauses":{"needs-decision":0,"awaiting-repair":0,"interrupted":0,"unconfirmed":0,"dependency":0,"paused":0,"failed":1,"unclassified":1}})).toBe("2 stopped: 1 with no recorded cause · 1 failed (history)");
});
