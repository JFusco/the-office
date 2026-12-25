import type { Store } from '../../../store/store';
import { hasBackgroundAuthority } from '../../../triage/settings';
import { handsOff } from '../../harness/scope';
import { alertScanWindow } from './alert-scan-interval';
import type { AlertCounts } from './alerts';

type Phase = 'alerts' | 'pulls';
type Attempt = { at: string; limited: boolean; result: 'started' | 'failed' | 'complete' | 'limited' };
interface History {
    lastAttempt: Attempt;
    lastComplete?: { at: string; open: number; untracked: AlertCounts };
    lastFailure?: { at: string; phase: Phase };
    failures: Record<Phase, number>;
}

const observations = new WeakMap<Store, History>();

/** One bounded summary per store. Times identify the poll, as on the interval clock. No provider text. */
export function beginAlertScan(store: Store, now: Date, limited: boolean) {
    const attempt: Attempt = { at: now.toISOString(), limited, result: 'started' };
    const history: History = observations.get(store) ?? { lastAttempt: attempt, failures: { alerts: 0, pulls: 0 } };
    history.lastAttempt = attempt;
    observations.set(store, history);
    const counts: AlertCounts = { grace: 0, unknownDate: 0, matchingPull: 0, unanswered: 0 };
    return {
        counts,
        failed(phase: Phase) {
            attempt.result = 'failed';
            history.failures[phase]++;
            history.lastFailure = { at: attempt.at, phase };
        },
        finished(open: number) {
            if (attempt.result !== 'started') return;
            attempt.result = limited ? 'limited' : 'complete';
            if (!limited) history.lastComplete = { at: attempt.at, open, untracked: counts };
        },
    };
}

/** Normal scan eligibility is separate from the last quota observation. Health never starts a scan. */
export function alertScanHealth(store: Store, now: Date) {
    if (store.project.provider !== 'github' || !handsOff(store)) return;
    const { paused, draining, coordination } = store.state;
    const deferred = Date.parse(coordination?.listener?.deferredUntil ?? '');
    const history = observations.get(store);
    return {
        project: store.project.id, since: 'process-start',
        paused: !!paused, draining: !!draining, background: !!coordination && hasBackgroundAuthority(coordination),
        quotaDeferredUntil: deferred > now.getTime() ? new Date(deferred).toISOString() : null,
        fullScan: alertScanWindow(store, coordination?.jobs ?? [], now),
        lastAttempt: history ? { ...history.lastAttempt } : null,
        lastFailure: history?.lastFailure ? { ...history.lastFailure } : null,
        failures: history ? { ...history.failures } : { alerts: 0, pulls: 0 },
        lastComplete: history?.lastComplete ? { ...history.lastComplete, untracked: { ...history.lastComplete.untracked } } : null,
    };
}
