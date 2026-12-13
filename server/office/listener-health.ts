import type { OfficeSnapshot, ServiceHealth } from '../../src/shared';
import { quotaLow } from '../github/quota-governor';
import { IDLE_POLL_INTERVAL_MS, POLL_INTERVAL_MS } from '../scheduling/assignment-poll-interval';

/** Explain polling freshness using the saved source and scheduler state. */
export function listenerHealth(snapshot: OfficeSnapshot, now = Date.now()): ServiceHealth | undefined {
    const coordination = snapshot.coordination, listener = coordination?.listener;
    if (!listener) return;
    const pending = coordination?.requests?.find(r => r.action === 'poll' && ['queued', 'working'].includes(r.status));
    // After a GitHub poll with nothing in motion the next check is set the idle interval out (server/scheduling/assignment-poll-interval.ts),
    // read here from how far the saved next check lies past the last successful read; that read stays fresh for as much longer.
    const idle = snapshot.project?.provider === 'github' && !listener.error && !listener.deferredUntil &&
        Date.parse(listener.nextCheckAt || '') - Date.parse(listener.lastCheckedAt || '') >= IDLE_POLL_INTERVAL_MS;
    const window = 150000 + (idle ? IDLE_POLL_INTERVAL_MS - POLL_INTERVAL_MS : 0);
    const checkedAt = listener.lastCheckedAt || '', age = now - Date.parse(checkedAt), fresh = age >= 0 && age < window;
    const paused = snapshot.paused || coordination?.enabled === false;
    // A GitHub quota hold that deferred the poll's reads is said plainly; an earlier error stands behind it.
    const deferred = !paused && listener.deferredUntil && Date.parse(listener.deferredUntil) > now ? listener.deferredUntil : '';
    return {
        id: `listener:${snapshot.project?.id}`, name: `${snapshot.project?.name || 'Project'} · assignment listener`, kind: 'listener',
        status: paused || deferred ? 'unknown' : listener.error ? 'warning' : fresh ? 'connected' : 'unknown',
        statusLabel: snapshot.paused ? 'Paused' : coordination?.enabled === false ? 'Not enabled' : deferred ? 'Waiting for GitHub quota' : listener.error ? 'Check failed' : fresh ? 'Up to date' : pending?.status === 'working' ? 'Checking assignments' : pending ? 'Check queued' : 'Check overdue',
        detail: snapshot.paused ? 'Assignment checks wait until this project resumes.' : coordination?.enabled === false ? 'Assignment checks wait until the listener is enabled.' : deferred ? quotaLow({ until: deferred }) : listener.error ? 'The latest assignment check failed; the last successful result is retained. Ellis and Morgan own the follow-up.' : fresh ? 'A recent assignment check succeeded.' : pending ? `The next assignment check is ${pending.status === 'working' ? 'running' : 'queued with the scheduler'}. The timestamp below belongs to the last successful check.` : `No successful assignment check in the last ${idle ? '3½' : '2½'} minutes. This is a polling delay, not evidence of a provider login failure.`,
        checkedAt, checkedLabel: 'Last successful assignment check',
        expiresAt: !paused ? new Date(fresh ? Date.parse(checkedAt) + window : now + 150000).toISOString() : undefined,
    };
}
