import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';

/** A writer that has already run and its explicit continuations keep their original delivery route. */
export function trackedFirstWriter(store: Store, job: TicketJob) {
    if (job.stage !== 'implement' || job.pr || job.existingPR) return false;
    const tracked = job.dependabotWriterBinding || job.dependabotWriterObservation || job.dependabotWriterWait ||
        store.state.coordination?.alertIssues?.some(row => job.key === 'GH-' + row.issue);
    if (!tracked) return false;
    return !(job.retry?.binding || job.writerRestarts?.length || job.implementationRecovery || job.implementationContinuation ||
        job.releaseMarkerReturns || store.state.workLog?.some(w =>
            w.requestId === job.id && w.stage === 'github-implement' && !!w.endedAt));
}

export function trackingRow(store: Store, job: TicketJob): DependabotAlertIssue | undefined {
    const rows = store.state.coordination?.alertIssues ?? [];
    const row = rows.find(r => job.key === 'GH-' + r.issue);
    if (!row || !Number.isSafeInteger(row.issue) || row.issue <= 0 ||
        !Number.isSafeInteger(row.alert) || row.alert <= 0 || row.id !== 'dependabot-alert-' + row.alert ||
        rows.filter(r => r.id === row.id || r.issue === row.issue || r.alert === row.alert).length !== 1) return;
    const binding = job.dependabotWriterBinding ?? job.dependabotWriterObservation;
    if (binding && (binding.projectId !== store.project.id || binding.repository !== store.project.repository ||
        binding.jobId !== job.id || binding.issue !== row.issue || binding.trackingId !== row.id || binding.alert !== row.alert)) return;
    return row;
}

/** Keep a validated tracking identity on the original job across reads and restarts. */
export function saveWriterBinding(store: Store, job: TicketJob, row: DependabotAlertIssue) {
    if (job.dependabotWriterBinding) return job.dependabotWriterBinding;
    const binding = { projectId: store.project.id, repository: store.project.repository, jobId: job.id,
        issue: row.issue, trackingId: row.id, alert: row.alert };
    store.transaction(() => { job.dependabotWriterBinding = binding; });
    return binding;
}

/** Capture identity even when the job is waiting for admission or reconciliation. */
export function captureWriterBinding(store: Store, job: TicketJob) {
    if (job.dependabotWriterBinding || !trackedFirstWriter(store, job)) return;
    const row = trackingRow(store, job);
    if (row) saveWriterBinding(store, job, row);
}

export function alertIssueHasActiveOwner(store: Store, key: string): boolean {
    return !!(store.state.coordination?.requests?.some(request => request.key === key && ['queued', 'working'].includes(request.status)) ||
        store.state.workLog?.some(work => work.ticket === key && ['running', 'stopping'].includes(work.status)));
}

export function coveringDeliveryOwnsAlert(row: DependabotAlertIssue | undefined): boolean {
    // #1057 owns the optional covering record, including its writes and historical reader.
    return !!(row && 'covered' in row && row.covered);
}

export function fixedWriterHandoff(store: Store, job: TicketJob) {
    const hint = job.dependabotWriterObservation;
    return !!(job.dependabotWriterWait?.fixedHandoff && hint?.state === 'fixed' && hint.projectId === store.project.id &&
        hint.repository === store.project.repository && hint.jobId === job.id && job.key === 'GH-' + hint.issue &&
        hint.trackingId === 'dependabot-alert-' + hint.alert);
}

export type Decision = { state: 'open' } | { state: 'fixed'; fixedAt: string | null } | { state: 'pending'; reason: string; deadline?: number };


export function alertState(raw: any, repository: string, alert: number): Decision {
    const api = 'https://api.github.com/repos/' + repository + '/dependabot/alerts/' + alert;
    const html = 'https://github.com/' + repository + '/security/dependabot/' + alert;
    if (raw?.number !== alert || !(raw.url || raw.html_url) || ('url' in raw && raw.url !== api) || ('html_url' in raw && raw.html_url !== html))
        return { state: 'pending', reason: 'The exact alert response did not match the configured repository and alert number.' };
    if (raw.state === 'fixed' && (raw.fixed_at === null || typeof raw.fixed_at === 'string' && Number.isFinite(Date.parse(raw.fixed_at))))
        return { state: 'fixed', fixedAt: raw.fixed_at };
    if (raw.state === 'open' && raw.security_advisory?.withdrawn_at === null && !raw.fixed_at && !raw.dismissed_at) return { state: 'open' };
    return { state: 'pending', reason: raw.security_advisory?.withdrawn_at ? 'The open alert advisory was withdrawn.' :
        'The exact alert has an ambiguous disposition (' + String(raw.state).slice(0, 50) + ').' };
}
