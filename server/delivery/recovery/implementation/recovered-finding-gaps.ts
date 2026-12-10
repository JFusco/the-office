import type { StageResult, TicketJob } from '../../../../src/shared';

export interface RecoveredFindingGaps { missing: string[]; unresolved: string[] }

/**
 * Retained IDs of a recovered implementation candidate that a review or validation result
 * leaves without an accepted disposition: absent from the result, or present but not
 * resolved for the stage (review: not open; validation: verified). The head itself is checked separately.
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

const dispositionRequired = 'Recovered implementation findings require explicit independent disposition';

/** The acceptance stop names retained ID gaps or preserves the caller's diagnostic. */
export function recoveredFindingsError(gaps: RecoveredFindingGaps, fallback = dispositionRequired): string {
    const parts = [gaps.missing.length ? `missing ${gaps.missing.join(', ')}` : '', gaps.unresolved.length ? `unresolved ${gaps.unresolved.join(', ')}` : ''].filter(Boolean);
    return parts.length ? `${dispositionRequired} (${parts.join('; ')})` : fallback;
}
