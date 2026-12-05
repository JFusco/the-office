import type { OfficeSnapshot } from '../../src/shared';
import { currentCacheDisposition } from '../delivery/recovery/cache-disposition/current';
import { writerRecoveryView } from '../delivery/attempts/writer-recovery-view';
import type { Store } from '../store/store';
import type { SessionBridge } from '../workers/session-bridge';
import type { ScheduledWork } from './scheduler';

/** Bind the presentation to the same project, job and stage as the final scheduler reading. */
export function deliveryTeamQueue(
    store: Store,
    progression: readonly Pick<ScheduledWork, 'work' | 'stage' | 'eligibility'>[],
    sessions?: Pick<SessionBridge, 'forProject'>,
): NonNullable<OfficeSnapshot['teamQueue']> {
    const at = store.clock.now(), { id: project, name: projectName } = store.project;
    const scheduled = new Map<string, (typeof progression)[number]>();
    for (const item of progression)
        if (item.work.kind === 'delivery' && item.work.projectId === project)
            scheduled.set(item.work.id, item);

    return (store.state.coordination?.jobs || []).map(job => {
        const item = scheduled.get(job.id);
        const eligibility = item?.stage === job.stage || item?.eligibility.state === 'running' ? item.eligibility : undefined;
        const writerRecovery = writerRecoveryView(store, job, at, {
            eligibility,
            sessionOwnership: sessions && (() => sessions.forProject(store, job.key, job.id).ownership.status),
        });
        return { project, projectName, repository: store.project.repository, job, ...(currentCacheDisposition(store, job) && { cacheInvestigationEnded: true as const }), ...(writerRecovery && { writerRecovery }) };
    });
}
