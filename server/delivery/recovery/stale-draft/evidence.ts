import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import type { RefreshArtifact } from '../../../../src/contracts/stale-draft';
import { artifact, digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';

export function snapshotArtifacts(files: ReturnType<typeof artifact>[]): RefreshArtifact[] {
    return files.map(file => ({ path: file.path, sha256: file.sha256, ownership: digest(file.ownership) }));
}

/** Compare the owned bytes Sam evaluates with the ones accepted for guarded publication. */
export function assertRefreshEvidence(store: Store, job: TicketJob, bothStages: boolean) {
    const saved = job.staleDraftRefresh;
    if (!saved) return;
    const groups = bothStages ? [saved.writerFiles, saved.reviewFiles] : [saved.writerFiles];
    for (const group of groups) {
        if (!group?.length || !isDeepStrictEqual(group, snapshotArtifacts(group.map(f => artifact(store, f.path)))))
            throw new Error('The retained native result or exact-head evidence changed');
    }
}
