import type { OfficeSnapshot, PickupPolicy } from '../shared';

/**
 * The pickup a parked GitHub card resumes from, as `effectiveParkPickup` resolves it on the server: the saved
 * setting, else `Ready` on GitHub. Unknown, and so undefined, for a project whose default the snapshot cannot resolve.
 */
export function parkPickup(snapshot: Pick<OfficeSnapshot, 'coordination' | 'project'>): PickupPolicy | undefined {
    return snapshot.coordination?.pickup ?? (snapshot.project?.provider === 'github' ? { enabled: true, status: 'Ready' } : undefined);
}
