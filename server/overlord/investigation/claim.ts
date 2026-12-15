import type { WorkClaim } from '../../../src/shared';

export const investigationStage = 'overlord-investigation';
export const investigationOwner = 'Overlord';

/** Classify the Office's read-only investigation slot without granting delivery authority. */
export function isInvestigationClaim(claim: WorkClaim, projectId: string): boolean {
    return claim.work.projectId === projectId && claim.work.kind === 'reconciliation' &&
        claim.work.id === investigationStage && claim.stage === investigationStage &&
        claim.owner === investigationOwner && claim.lane === 'operations';
}
