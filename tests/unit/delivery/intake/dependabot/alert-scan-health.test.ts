import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { alertScanHealth } from '../../../../../server/delivery/intake/dependabot/alert-scan-health';
import { trackDependabotAlerts } from '../../../../../server/delivery/intake/dependabot/track-alerts';
import type { DependabotAlertIssue } from '../../../../../src/shared';

afterEach(cleanupFakes);
const minute = (n: number) => new Date(Date.parse('2026-12-22T12:00Z') + n * 60_000);
const alert = (number: number, created_at: string, name: string) =>
    ({ number, created_at, state: 'open', dependency: { package: { name } } });

function fixture() {
    const { store } = fakeGitHub();
    const list = vi.fn(async (): Promise<string> => '[[]]');
    const pulls = vi.fn(async (): Promise<any[]> => []);
    const read = (n: number) => alertScanHealth(store, minute(n))!;
    const scan = (n: number, held = false) => trackDependabotAlerts(store, list, [], { enabled: true, status: 'Ready' },
        minute(n), { read: pulls, invalidate() {} }, held ? () => false : undefined);
    return { store, list, pulls, read, scan };
}

test('health reads do not consume a due scan, change stored state, or call providers', async () => {
    const { store, read, scan, list, pulls } = fixture();
    expect(read(0)).toMatchObject({ lastComplete: null, lastAttempt: null, fullScan: { due: true, reason: 'no-clock' } });
    await scan(0);
    const before = JSON.stringify(store.state);
    expect(read(15).fullScan).toEqual({ due: true, reason: 'interval-elapsed' });
    expect(read(-1).fullScan.reason).toBe('clock-reversal');
    expect(read(10).fullScan).toEqual({ due: false, reason: 'interval-wait', intervalEndsAt: minute(15).toISOString() });
    expect(JSON.stringify(store.state)).toBe(before);
    await scan(10);
    expect(list).toHaveBeenCalledTimes(1);
    expect(pulls).not.toHaveBeenCalled();
    store.state.coordination!.alertIssues = [{ status: 'blocked' } as DependabotAlertIssue];
    expect(read(10).fullScan.reason).toBe('unsettled');
    store.state.coordination!.alertIssues = [];
    expect(read(10).fullScan.due).toBe(false);
    expect(fixture().read(10).lastComplete).toBeNull();
});

test('repeated list failures and a failed PR inventory retain the last complete scan through recovery', async () => {
    const { store, read, scan, list, pulls } = fixture();
    await scan(0);
    const good = read(0).lastComplete;
    list.mockRejectedValueOnce(new Error('private')).mockRejectedValueOnce(new Error('private'));
    await scan(15);
    await scan(16);
    expect(store.state.events.filter(e => e.kind === 'dependabot-alerts-unavailable')).toHaveLength(1);
    expect(read(16)).toMatchObject({ lastComplete: good, lastFailure: { phase: 'alerts', at: minute(16).toISOString() }, failures: { alerts: 2 } });
    list.mockResolvedValueOnce(JSON.stringify([[alert(7, 'invalid', 'private')]]));
    pulls.mockRejectedValueOnce(new Error('private inventory'));
    await scan(17);
    expect(read(17)).toMatchObject({ lastComplete: good, lastAttempt: { result: 'failed' }, lastFailure: { phase: 'pulls' },
        failures: { alerts: 2, pulls: 1 }, fullScan: { due: true } });
    expect(JSON.stringify(read(17))).not.toContain('private');
    await scan(18);
    expect(read(18)).toMatchObject({ lastComplete: { at: minute(18).toISOString(), open: 0 }, failures: { alerts: 2, pulls: 1 } });
});

test('a limited read preserves the full scan, and pausing or draining starts no attempts', async () => {
    const { store, read, scan, list } = fixture();
    await scan(0);
    const good = read(0).lastComplete;
    await scan(1, true);
    store.state.coordination!.listener.deferredUntil = minute(8).toISOString();
    expect(read(2)).toMatchObject({ lastComplete: good, lastAttempt: { limited: true, result: 'limited' },
        quotaDeferredUntil: minute(8).toISOString(), fullScan: { due: false } });
    store.state.paused = true;
    await scan(16);
    expect(read(16)).toMatchObject({ paused: true, quotaDeferredUntil: null });
    store.state.paused = false;
    store.state.draining = true;
    await scan(17);
    expect(read(17)).toMatchObject({ draining: true, lastComplete: good });
    expect(list).toHaveBeenCalledTimes(2);
});

test('the actual matcher counts grace, unknown dates and grouped updates at the exact threshold', async () => {
    const { list, pulls, scan, read } = fixture();
    list.mockResolvedValueOnce(JSON.stringify([[alert(1, minute(-1439).toISOString(), 'young'), alert(2, 'unknown', 'broken'),
        alert(3, minute(-1440).toISOString(), 'private')]]));
    pulls.mockResolvedValueOnce([{ user: { login: 'dependabot[bot]' }, body: 'Updates `private` from 1 to 2' }]);
    await scan(0);
    expect(read(0).lastComplete).toMatchObject({ open: 3, untracked: { grace: 1, unknownDate: 1, matchingPull: 1, unanswered: 0 } });
    expect(list).toHaveBeenCalledTimes(1);
    expect(pulls).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(read(0))).not.toContain('private');
});
