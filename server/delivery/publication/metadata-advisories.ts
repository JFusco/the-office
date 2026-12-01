import type { Finding, TicketJob } from '../../../src/shared';

/** Whether every open companion of the reserved finding is a nonblocking note for content lint admission. */
export function onlyMetadataAdvisories(job: Pick<TicketJob, 'steps' | 'repairCycle'>, companions: Finding[]): boolean {
    if (!companions.length) return true;
    if (companions.some(finding => finding.advisory !== true)) return false;
    const ids = new Set(companions.map(finding => finding.id));
    if (job.repairCycle?.pendingFindingIds.some(id => ids.has(id))) return false;

    // QA saves the whole result, including review notes it carried open on a passing validation.
    // A QA finding without that provenance remains protected on subsequent heads.
    let reviewHead = '';
    const reviewNotes = new Set<string>();
    for (const { stage, result } of job.steps) {
        if (stage === 'review') {
            reviewHead = result.outcome === 'passed' ? result.commit : '';
            reviewNotes.clear();
        }
        for (const finding of result.findings ?? []) {
            if (!ids.has(finding.id)) continue;
            if (stage === 'refused-qa-result') return false;
            if (stage === 'validate' && !(result.outcome === 'passed' && reviewHead && reviewHead === result.commit &&
                finding.status === 'open' && reviewNotes.has(finding.id))) return false;
            if (finding.status !== 'open') reviewNotes.delete(finding.id);
            else if (stage === 'review') reviewNotes.add(finding.id);
        }
    }
    return true;
}
