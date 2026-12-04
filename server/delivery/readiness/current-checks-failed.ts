import { stripVTControlCharacters } from 'node:util';
import { sanitize } from '../../office/security';
import { actionsRunId } from './check-job-agreement';
import type { selectCurrentChecks } from './github-check-selection';

type Selection = Awaited<ReturnType<typeof selectCurrentChecks>>;
export const completedCheckFailed = (check: any) => check.status === 'completed' && ['failure', 'timed_out', 'action_required'].includes(check.conclusion);
export const commitStatusFailed = (status: any) => ['failure', 'error'].includes(status.state);

export class CurrentChecksFailed extends Error {
    automation?: { bot: string; pr: any; adoption: string };

    constructor(readonly head: string, readonly selection: Selection, readonly statuses: { statuses: any[] },
        readonly jobSnapshot?: string) {
        super('Current-head checks have not all passed');
    }
}

function safeName(value: unknown, fallback: string): string {
    if (typeof value !== 'string') return fallback;
    return sanitize(stripVTControlCharacters(value).replace(/[\s\p{Cc}\p{Cf}]+/gu, ' ')).trim().slice(0, 80) || fallback;
}

export function selectedFailureSummary(failure: CurrentChecksFailed, repository: string): string {
    const { selection, statuses } = failure;
    const checks = selection.effective.filter(completedCheckFailed);
    const jobRuns = new Set(checks.filter(check => check.app?.slug === 'github-actions')
        .map(check => actionsRunId(check, repository)));
    const names = [
        ...checks.map(check => safeName(check.name, 'Unnamed check')),
        ...selection.workflows.filter(run => completedCheckFailed(run) && !jobRuns.has(run.id)).map(run => `Workflow ${run.id}`),
        ...statuses.statuses.filter(commitStatusFailed).map(status => safeName(status.context, 'Unnamed commit status')),
    ];
    const displayed = names.slice(0, 8);
    if (names.length > displayed.length) displayed.push(`and ${names.length - displayed.length} more`);
    return `Current-head checks failed: ${displayed.join(', ')}.`;
}
