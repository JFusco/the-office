import { beginAlertScan } from './alert-scan-health';
import { observeCoveredAlert, type AlertContext } from '../../closeout/covered-alert/observe';
import { isDeepStrictEqual } from 'node:util';
import { HistoryRefusal } from '../../closeout/covered-alert/history-budget';
import { trackingIdentity } from '../../closeout/covered-alert/history-pin';
import { fixedPrewriter } from '../../closeout/covered-alert/prewriter';
import { holdReason } from '../../../office/project-holds';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { handsOff } from '../../harness/scope';
import { openDependabotPulls, readRepo } from './qualify';
import { dependabotAlert, unansweredAlerts, type DependabotAlert } from './alerts';
import { alertScanDue, recordAlertScan } from './alert-scan-interval';
import { alertMarker, closeAlertIssue, ensureAlertIssue, ensurePickupCard, listOwnIssues } from './alert-issue';
import type { Execute } from '../../board/project-graphql';
import type { PullInventory } from '../shared-pr-inventory';
import type { Store } from '../../../store/store';
import type { DependabotAlertIssue, PickupPolicy, TicketJob } from '../../../../src/shared';

function settle(store: Store, record: DependabotAlertIssue, status: DependabotAlertIssue['status'], detail: string): void {
    if (record.status === status && record.detail === detail) return;
    Object.assign(record, { status, detail, at: new Date().toISOString() });
    store.emit(`dependabot-alert-${status}`, detail, 'pm', record.issue ? `GH-${record.issue}` : '');
}

const unavailable = new WeakMap<object, string>();

/**
 * Turns a Dependabot alert that got no pull request into one Office ticket, and closes that ticket's
 * issue once the alert is gone and nothing is being delivered for it. An issue that already exists for
 * the alert, open or closed, is never duplicated or reopened. Nothing here stops the rest of the poll.
 * With `underWay` (a GitHub quota hold) only those records are worked on; no new alert is taken up.
 */
export async function trackDependabotAlerts(store: Store, execute: Execute, jobs: readonly TicketJob[], pickup: PickupPolicy, now = new Date(), inventory?: PullInventory, underWay?: (record: DependabotAlertIssue) => boolean, context?: AlertContext): Promise<Set<string> | undefined> {
    const retired = new Set<string>();
    if (!handsOff(store) || store.state.paused || store.state.draining) return;
    const guard = () => { if (store.state.paused || store.state.draining) throw new Error('Office paused before a Dependabot alert write'); };
    // With no unsettled record the list is read at most every 15 minutes; a skipped poll still observes covered alerts.
    const scan = alertScanDue(store, jobs, now, !!underWay);
    const observation = scan ? beginAlertScan(store, now, !!underWay) : undefined;
    let open: DependabotAlert[] = [], complete = scan && !underWay;
    if (scan) try {
        open = (await readRepo(store, execute, 'dependabot/alerts?state=open&per_page=100', true)).map(dependabotAlert).filter((a: DependabotAlert | null): a is DependabotAlert => !!a);
        unavailable.delete(store);
    }
    catch (error) {
        observation?.failed('alerts');
        const detail = `Dependabot alerts could not be read; skipped this poll: ${String(error)}`;
        if (unavailable.get(store) !== detail) store.emit('dependabot-alerts-unavailable', detail, 'pm', '');
        unavailable.set(store, detail);
        return;
    }
    const records = store.state.coordination!.alertIssues ??= [];
    const taken = (record: DependabotAlertIssue | undefined) => !underWay || !!record && underWay(record);
    // A record that is not yet tracked, blocked ones included, is tried again every poll.
    const untracked = open.filter(alert => !records.some(record => record.alert === alert.number && ['tracked', 'resolved'].includes(record.status)) && taken(records.find(record => record.alert === alert.number)));
    let issues: Promise<any[]> | undefined;
    const listed = () => issues ??= listOwnIssues(store, execute);
    if (untracked.length) {
        let due: DependabotAlert[] = [];
        try { due = unansweredAlerts(untracked, await openDependabotPulls(store, execute, inventory), now, observation?.counts); }
        catch (error) {
            complete = false;
            observation?.failed('pulls');
            const detail = `Dependabot pull requests could not be read; alerts wait for the next poll: ${String(error)}`;
            if (unavailable.get(store) !== detail) store.emit('dependabot-alerts-unavailable', detail, 'pm', '');
            unavailable.set(store, detail);
        }
        for (const alert of due) {
            let record = records.find(r => r.alert === alert.number);
            if (!record) { record = { id: `dependabot-alert-${alert.number}`, alert: alert.number, package: alert.package, issue: 0, status: 'tracking', detail: '', at: now.toISOString() }; records.push(record); store.save(); }
            try {
                const issue = await ensureAlertIssue(store, execute, record, alert, guard, listed);
                record.issue = issue.number; store.save();
                if (issue.open && pickup.enabled) await ensurePickupCard(store, execute, record, issue, pickup.status, guard);
                settle(store, record, 'tracked', issue.open ? `Dependabot alert #${alert.number} (${alert.package}) had no pull request after a day; issue #${issue.number} carries it${pickup.enabled ? ` in ${pickup.status}` : ''}.`
                    : `Dependabot alert #${alert.number} (${alert.package}) is still open; its issue #${issue.number} was closed by a person and is left closed.`);
            }
            catch (error) { settle(store, record, 'blocked', `Dependabot alert #${alert.number} (${alert.package}) could not be turned into a ticket. The Office looks again each poll but never repeats a write it could not confirm. ${record!.issue ? `Issue #${record!.issue} exists: move its card to ${pickup.status} yourself and the Office carries on.` : `File the issue by hand with the line ${alertMarker(alert.number)} in its body and the Office will use it.`} ${String(error)}`); }
        }
    }
    const pendingCovered = new Set<number>();
    if (context) for (const record of records.filter(r => r.issue && r.status === 'tracked' && taken(r))) {
        const original = () => context.delivery.jobs.filter(job => job.key === 'GH-' + record.issue &&
            !['completed', 'cancelled'].includes(job.status));
        const initial = original(), job = initial.length === 1 ? initial[0] : undefined;
        const identity = trackingIdentity(record), stoppedWriter = !!job?.stop && !!job.worktree &&
            ['blocked', 'interrupted'].includes(job.status) && job.stage === 'implement' && !job.pr && !job.existingPR;
        let hint: ReturnType<typeof fixedPrewriter> = undefined;
        try {
            if (job && !holdReason(store.project, job.key))
                hint = structuredClone(fixedPrewriter(context.delivery, job, record));
            const key = await observeCoveredAlert(context, record);
            if (key) retired.add(key);
        }
        catch (error) {
            if (hint || stoppedWriter) pendingCovered.add(identity.alert);
            const siblings = store.state.coordination?.alertIssues?.filter(r =>
                r.id === identity.id || r.alert === identity.alert || r.issue === identity.issue);
            if (record.status !== 'tracked' || siblings?.length !== 1 || siblings[0] !== record ||
                !isDeepStrictEqual(identity, trackingIdentity(record))) continue;
            const detail = `Covered alert #${record.alert} awaits its original evidence: ${error instanceof Error ? error.message.slice(0, 300) : 'readback unavailable'}`;
            if (record.covered) {
                settle(store, record, 'tracked', detail);
                continue;
            }
            const current = original();
            if (!(error instanceof HistoryRefusal) || !job || !hint || !taken(record) ||
                identity.id !== 'dependabot-alert-' + identity.alert || store.state.paused || store.state.draining ||
                current.length !== 1 || current[0] !== job || holdReason(store.project, job.key)) continue;
            try {
                if (!isDeepStrictEqual(hint, fixedPrewriter(context.delivery, job, record)) ||
                    !assessDeliveryEligibility(store, job).eligible) continue;
            } catch { continue; }
            if (record.detail !== detail) {
                record.detail = detail;
                store.emit('dependabot-alert-tracked', detail, 'pm', job.key);
            }
        }
    }
    if (scan) for (const record of records.filter(r => !pendingCovered.has(r.alert) && !r.covered && r.issue && r.status !== 'resolved' && !open.some(alert => alert.number === r.alert) && taken(r))) {
        // A delivery in flight closes its own issue through its pull request.
        if (jobs.some(job => job.key === `GH-${record.issue}` && !['completed', 'cancelled'].includes(job.status))) continue;
        try {
            // The alert's own state decides, not its absence from one list.
            const state = String((await readRepo(store, execute, `dependabot/alerts/${record.alert}`)).state || '');
            if (!state || state === 'open') continue;
            if ((await readRepo(store, execute, `issues/${record.issue}`)).state === 'open') await closeAlertIssue(store, execute, record, record.issue, record.alert, state, guard);
            settle(store, record, 'resolved', `Dependabot alert #${record.alert} (${record.package}) is ${state.replace(/_/g, ' ')}; issue #${record.issue} is closed.`);
        }
        catch (error) { settle(store, record, 'blocked', `Issue #${record.issue} for the resolved Dependabot alert #${record.alert} could not be closed: ${String(error)}`); }
    }
    store.save();
    observation?.finished(open.length);
    if (complete) recordAlertScan(store, now);
    return retired.size ? retired : undefined;
}
