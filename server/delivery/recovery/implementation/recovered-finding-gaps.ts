import type { StageResult, TicketJob } from '../../../../src/shared';

export interface RecoveredFindingGaps { missing: string[]; unresolved: string[] }

/**
 * Retained IDs of a recovered implementation candidate that a review or validation result
 * leaves without an accepted disposition: absent from the result, or present but not
 * resolved for the stage (review: not open; validation: verified on the candidate head).
 */
export function recoveredFindingGaps(job: TicketJob, stage: string, result: StageResult): RecoveredFindingGaps {
    const gaps: RecoveredFindingGaps = { missing: [], unresolved: [] };
    if (job.implementationRecovery?.kind !== 'candidate' || !['review', 'validate'].includes(stage)) return gaps;
    for (const id of job.candidateRecovery?.findingIds || []) {
        const returned = result.findings.filter(finding => finding.id === id);
        if (!returned.length) gaps.missing.push(id);
        else if (!returned.some(finding => stage === 'validate' ? finding.status === 'verified' : finding.status !== 'open')) gaps.unresolved.push(id);
    }
    return gaps;
}

/** The acceptance stop names each retained ID the result dropped or left unresolved. */
export function recoveredFindingsError(gaps: RecoveredFindingGaps): string {
    const parts = [gaps.missing.length ? `missing ${gaps.missing.join(', ')}` : '', gaps.unresolved.length ? `unresolved ${gaps.unresolved.join(', ')}` : ''].filter(Boolean);
    return `Recovered implementation findings require explicit independent disposition${parts.length ? ` (${parts.join('; ')})` : ''}`;
}
