import type { Store } from '../../../store/store';
import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';

/** How long a project with no unsettled alert record goes between reads of its open alert list. */
export const ALERT_SCAN_INTERVAL_MS = 15 * 60 * 1000;

/** The poll time of each project's last complete full scan, in this process only: a restart reads on the first poll. */
const scanned = new WeakMap<object, number>();

/**
 * A record the list must be read for on every poll: one being turned into a ticket (`tracking`), one
 * retried each poll (`blocked`), and a tracked one whose ticket has no job yet other than a cancelled
 * one, so its open issue can still be admitted and must be closed first if its alert went away.
 */
export function unsettledAlert(record: DependabotAlertIssue, jobs: readonly TicketJob[]): boolean {
    if (record.status === 'tracking' || record.status === 'blocked') return true;
    return record.status === 'tracked' && !record.covered &&
        !jobs.some(job => job.key === `GH-${record.issue}` && job.status !== 'cancelled');
}

/**
 * Whether this call reads the open alert list: always under a quota hold (`held`), and otherwise on the
 * first call, while any record is unsettled, or once the interval has passed since the last complete
 * scan. A full scan that begins clears the clock, so one that fails leaves the next call due.
 */
export function alertScanDue(store: Store, jobs: readonly TicketJob[], now: Date, held: boolean): boolean {
    if (held) return true;
    const last = scanned.get(store), at = now.getTime();
    const due = last === undefined || at - last >= ALERT_SCAN_INTERVAL_MS || at < last ||
        (store.state.coordination?.alertIssues ?? []).some(record => unsettledAlert(record, jobs));
    if (due) scanned.delete(store);
    return due;
}

/** Records a full scan that read the list, and the Dependabot pull requests when it needed them, and completed. */
export function recordAlertScan(store: Store, now: Date): void {
    scanned.set(store, now.getTime());
}
