import type { Finding, TicketJob } from '../../../src/shared';

/** Whether every open companion of the reserved finding is a nonblocking note for content lint admission. */
export function onlyMetadataAdvisories(job: Pick<TicketJob, 'steps' | 'repairCycle' | 'qaGateRefusal'>, companions: Finding[]): boolean {
    if (!companions.length) return true;
    if (companions.some(finding => finding.advisory !== true || !finding.id.trim())) return false;
    const ids = new Set(companions.map(finding => finding.id));
    if (job.repairCycle?.pendingFindingIds.some(id => ids.has(id))) return false;

    // QA saves the whole result, including review notes it carried open on a passing validation.
    // A QA finding without that provenance remains protected on subsequent heads.
    let reviewHead = '';
    const reviewNotes = new Set<string>();
    for (const [index, { stage, result }] of job.steps.entries()) {
        if (stage === 'review') {
            reviewHead = result.outcome === 'passed' ? result.commit : '';
            reviewNotes.clear();
        }
        const refused = stage === 'refused-qa-result' || (stage === 'validate' && job.qaGateRefusal?.step === index);
        const seen = new Set<string>();
        for (const finding of result.findings ?? []) {
            if (!ids.has(finding.id)) continue;
            if (refused) return false;
            // A repeated ID in either the review or QA result cannot prove that QA carried one open note.
            const unique = !seen.has(finding.id);
            seen.add(finding.id);
            if (stage === 'validate' && !(unique && result.outcome === 'passed' && reviewHead && reviewHead === result.commit &&
                finding.status === 'open' && reviewNotes.has(finding.id))) return false;
            if (finding.status !== 'open' || (stage === 'review' && !unique)) reviewNotes.delete(finding.id);
            else if (stage === 'review') reviewNotes.add(finding.id);
        }
    }
    return true;
}
