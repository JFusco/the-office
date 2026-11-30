import type { UnsentDraftRecovery } from './unsent-draft';

export interface RefreshArtifact {
    path: string;
    sha256: string;
    ownership: string;
}

/** One additional integration from an accepted, unpublished candidate after its target advanced. */
export interface StaleDraftRefresh extends Omit<UnsentDraftRecovery, 'push' | 'claim'> {
    previousTarget: string;
    history: string;
    requirements: string;
    writerClaim?: string;
    reviewClaim?: string;
    integrated?: string;
    writerStep?: string;
    reviewStep?: string;
    writerFiles?: RefreshArtifact[];
    reviewFiles?: RefreshArtifact[];
}
