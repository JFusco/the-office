import type { TicketJob } from '../../../../src/shared';

/** A repaired review reached independent verification before validation parked the retained candidate. */
export function historicalValidation(job: TicketJob): boolean {
    const cycle = job.repairCycle, park = job.parked;
    if (job.status !== 'blocked' || job.stage !== 'validate' || !job.branch || !job.worktree ||
        !/^[a-f0-9]{40}$/.test(job.head) || job.stoppedCard || job.retry?.nextAt || job.retry?.binding ||
        park?.stage !== job.stage || park.published !== true || !Number.isFinite(Date.parse(park.at)) ||
        cycle?.phase !== 'verify' || cycle.owner !== 'developer' || cycle.sourceStage !== 'review' ||
        !/^[a-f0-9]{40}$/.test(cycle.sourceHead) || cycle.sourceHead === job.head ||
        cycle.proposal || cycle.diagnosisRequestId || cycle.publishedHead || cycle.diagnosisAttempted ||
        !Number.isSafeInteger(cycle.attempts) || cycle.attempts < 1 || !cycle.pendingFindingIds.length ||
        new Set(cycle.pendingFindingIds).size !== cycle.pendingFindingIds.length) return false;
    const tail = job.steps.slice(-4);
    const stages = ['review', 'update-base', 'review', 'validate'];
    const outcomes = ['blocked', 'passed', 'passed', 'blocked'];
    if (tail.length !== 4 || !tail.every(({ stage, result }, i) => stage === stages[i] && result.outcome === outcomes[i] &&
        result.commit === (i ? job.head : cycle.sourceHead) && result.worktree === job.worktree && result.branch === job.branch))
        return false;
    const resolution = tail[0].result.resolution;
    if (resolution != null) {
        if (resolution.kind !== 'source-repair' || !Array.isArray(resolution.findingIds)) return false;
        const named = new Set(resolution.findingIds);
        if (named.size !== resolution.findingIds.length || named.size !== cycle.pendingFindingIds.length ||
            !cycle.pendingFindingIds.every(id => named.has(id))) return false;
    }
    return cycle.pendingFindingIds.every(id => {
        const count = cycle.findingAttempts[id];
        return !!id && Number.isSafeInteger(count) && count > 0 && count <= cycle.attempts && tail.every(({ result }, i) => {
            const found = result.findings.filter(f => f.id === id);
            return found.length === 1 && found[0].status === ['open', 'fixed', 'verified', 'fixed'][i];
        });
    });
}
