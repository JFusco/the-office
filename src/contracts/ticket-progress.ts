import type { Role, TicketJob } from '../shared';

export const deliveryRoles: Partial<Record<TicketJob['stage'], Role>> = { 'ci-recovery': 'pm', implement: 'developer', 'scope-repair': 'developer', 'update-base': 'developer', review: 'lead', validate: 'qa', draft: 'developer', 'lead-pr': 'lead', 'prepare-pr': 'lead', closeout: 'pm' };

export interface TicketProgress {
    phase: string;
    owner: string;
    /** The next action the Office recorded, never the error; empty when none is recorded. */
    next: string;
    /** Why the work is stopped or waiting, said once. Absent where the phase says it all. */
    cause?: string;
    state: 'working' | 'queued' | 'waiting' | 'blocked' | 'passed';
    /** A semantic visit, stable across observation timestamps and heartbeats. */
    visit: string;
}

export interface JiraQueueProgress {
    project: string;
    projectName: string;
    key: string;
    title: string;
    at: string;
    progress: TicketProgress;
}

/** Read-only projection. A chat reply can describe this visit but cannot advance it. */
export interface DeliveryProgress extends TicketProgress {
    /** The accepted worker for this visit, when progress is working. */
    workerId?: string;
    /** The current scheduled retry, after checking its eligibility and binding. */
    retryAt?: string;
    decision?: true;
    operation?: string;
    request?: string;
}

/** Order jobs oldest first, with a stable identity tie-break when both dates are known. */
export function compareDeliveryJobs(a: TicketJob, b: TicketJob) {
    return (a.requestedAt || '').localeCompare(b.requestedAt || '') ||
        (a.requestedAt && b.requestedAt ? a.id.localeCompare(b.id) : 0);
}

/** A stop can recur on an unchanged head. Poll, board and heartbeat timestamps are deliberately absent. */
export function deliveryVisit(project: string, job: TicketJob, stop = job.stop?.at, episode = job.stop?.botRedo?.episode) {
    return JSON.stringify([project, job.id, job.key, job.requestedAt, job.stage, job.head || job.candidateBase, job.mergeCommit,
        stop, job.parked?.at, null, job.steps?.length, job.steps?.at(-1)?.workerId,
        ...(episode === undefined ? [] : [episode])]);
}

/** The old slot held a stopped-card ID assigned after the stop. Keep saved visits readable. */
export function matchesDeliveryVisit(saved: string | undefined, current: string) {
    if (!saved || saved === current) return saved === current;
    try {
        const parts: unknown = JSON.parse(saved);
        if (!Array.isArray(parts) || typeof parts[9] !== 'string') return false;
        parts[9] = null;
        return JSON.stringify(parts) === current;
    } catch {
        return false;
    }
}
