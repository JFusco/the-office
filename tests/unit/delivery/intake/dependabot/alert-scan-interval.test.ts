import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { ALERT_SCAN_INTERVAL_MS, alertScanDue, recordAlertScan, unsettledAlert } from '../../../../../server/delivery/intake/dependabot/alert-scan-interval';
import type { DependabotAlertIssue, TicketJob } from '../../../../../src/shared';
afterEach(cleanupFakes);

const T0 = new Date('2026-12-12T12:00:00Z');
const at = (ms: number) => new Date(T0.getTime() + ms);
const record = (status: DependabotAlertIssue['status'], extra: Partial<DependabotAlertIssue> = {}): DependabotAlertIssue =>
    ({ id: 'dependabot-alert-22', alert: 22, package: 'minimatch', issue: 5, status, detail: '', at: '', ...extra });
const job = (status: TicketJob['status']) => ({ key: 'GH-5', status }) as TicketJob;

test('the first call reads; after a complete scan the next read is due 15 minutes later', () => {
    const { store } = fakeGitHub();
    expect(alertScanDue(store, [], T0, false)).toBe(true);
    recordAlertScan(store, T0);
    expect(alertScanDue(fakeGitHub().store, [], at(60_000), false)).toBe(true);
    expect(alertScanDue(store, [], at(ALERT_SCAN_INTERVAL_MS - 1), false)).toBe(false);
    expect(alertScanDue(store, [], at(ALERT_SCAN_INTERVAL_MS), false)).toBe(true);
});

test('a scan that begins clears the clock, so one that does not complete leaves the next call due', () => {
    const { store } = fakeGitHub();
    recordAlertScan(store, T0);
    store.state.coordination!.alertIssues = [record('blocked')];
    expect(alertScanDue(store, [], at(60_000), false)).toBe(true);
    store.state.coordination!.alertIssues = [];
    expect(alertScanDue(store, [], at(120_000), false)).toBe(true);
});

test('a quota hold always reads and leaves the clock as it was', () => {
    const { store } = fakeGitHub();
    recordAlertScan(store, T0);
    expect(alertScanDue(store, [], at(60_000), true)).toBe(true);
    expect(alertScanDue(store, [], at(120_000), false)).toBe(false);
});

test('a clock that went back reads again', () => {
    const { store } = fakeGitHub();
    recordAlertScan(store, T0);
    expect(alertScanDue(store, [], at(-1), false)).toBe(true);
});

test('tracking, blocked and a tracked record whose ticket has no live or finished job keep every poll reading', () => {
    expect(unsettledAlert(record('tracking'), [])).toBe(true);
    expect(unsettledAlert(record('blocked'), [job('working')])).toBe(true);
    expect(unsettledAlert(record('tracked'), [])).toBe(true);
    expect(unsettledAlert(record('tracked'), [job('cancelled')])).toBe(true);
    expect(unsettledAlert(record('tracked'), [{ ...job('working'), key: 'GH-6' }])).toBe(true);
    const { store } = fakeGitHub();
    recordAlertScan(store, T0);
    store.state.coordination!.alertIssues = [record('resolved'), record('tracked', { id: 'dependabot-alert-23', alert: 23 })];
    expect(alertScanDue(store, [], at(60_000), false)).toBe(true);
});

test('a resolved record, a covered one and a tracked one whose ticket has a job do not', () => {
    expect(unsettledAlert(record('resolved'), [])).toBe(false);
    expect(unsettledAlert(record('tracked', { covered: {} as DependabotAlertIssue['covered'] }), [])).toBe(false);
    expect(unsettledAlert(record('tracked'), [job('queued')])).toBe(false);
    expect(unsettledAlert(record('tracked'), [job('blocked')])).toBe(false);
    expect(unsettledAlert(record('tracked'), [job('cancelled'), job('completed')])).toBe(false);
    const { store } = fakeGitHub();
    recordAlertScan(store, T0);
    store.state.coordination!.alertIssues = [record('resolved'), record('tracked', { id: 'dependabot-alert-23', alert: 23 })];
    expect(alertScanDue(store, [job('working')], at(60_000), false)).toBe(false);
});
