import type { TicketJob } from '../../../src/shared';

/** Only the first move of a delivery admitted in Backlog may take its issue card out of that lane. */
export function initialBacklog(projectId: string, job: TicketJob): boolean {
    const a = job.admission;
    if (job.automaticStatus !== 'Backlog' || !a || a.projectId !== projectId || a.jobId !== job.id || a.key !== job.key ||
        !Number.isFinite(Date.parse(a.at)) || a.at !== job.requestedAt || !a.reference.trim() || !job.admittedAssignees?.length || job.boardUpdates?.length) return false;
    if (a.kind === 'pickup') return !job.pr && !job.existingPR && !job.head && job.stage === 'implement' && !job.steps.length;
    return a.kind === 'linked-pr' && job.existingPR === true && !!job.pr && ['prepare-pr', 'lead-pr'].includes(job.stage);
}
