import type { TicketJob } from '../shared';

export function activeImplementRefusal(job: TicketJob) {
    const step = job.steps?.at(-1), refusal = step?.implementRefusal;
    if (job.stage !== 'implement' || !['blocked', 'interrupted'].includes(job.status) || !refusal) return;
    const index = job.steps.length - 1;
    if (job.parked?.refusalStep !== index && job.stop?.implementRefusalStep !== index) return;
    return step;
}

/** Show the worker's blocker and the Office refusal together, including current read-back instructions. */
export function refusalDetail(step: TicketJob['steps'][number], extra?: string) {
    const refusal = step.implementRefusal!;
    const conditions = refusal.accepted?.map(dep => dep.target.projectId + ' ' + dep.target.kind + ' ' + dep.target.id + ' (' + dep.condition + ')');
    const parts = [(step.result.blocker || step.result.summary).trim(), 'Review reduction refused. ' + refusal.reason];
    if (conditions?.length) parts.push('Waiting for ' + conditions.join(', ') + '.');
    if (refusal.diagnostic) parts.push(refusal.diagnostic);
    const detail = parts.join('\n');
    return extra && !detail.includes(extra.replace(/^Error: /, '')) && !extra.includes(detail) ? detail + '\n' + extra : detail;
}
