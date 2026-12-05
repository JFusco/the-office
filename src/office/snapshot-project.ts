import type { OfficeSnapshot } from '../shared';
import historicalProject from '../contracts/historical-project.json' with { type: 'json' };

/** Snapshots saved before multi-project support belong to the original installation. */
export function snapshotProjectId(snapshot: Pick<OfficeSnapshot, 'project'>): string {
    return snapshot.project?.id ?? historicalProject.id;
}
