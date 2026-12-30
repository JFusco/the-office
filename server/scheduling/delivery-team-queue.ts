import { deliveryProgress } from './delivery-progress';
import type { OfficeSnapshot } from '../../src/shared';
import { presentDeliveryJob } from '../../src/work/work-summary';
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
    const recoveries = new Map<string, (typeof progression)[number]>();
    for (const item of progression)
        if (item.work.projectId === project) {
            if (item.work.kind === 'delivery') scheduled.set(item.work.id, item);
            if (item.work.kind === 'reconciliation') recoveries.set(item.work.id, item);
        }
    const progress = deliveryProgress(store, at, (id, stage) => {
        const item = recoveries.get(id);
        return item?.stage === stage ? item.eligibility : undefined;
    });

    return (store.state.coordination?.jobs || []).map(job => {
        const item = scheduled.get(job.id);
        const eligibility = item?.stage === job.stage ? item.eligibility : undefined;
        const writerRecovery = writerRecoveryView(store, job, at, {
            eligibility,
            sessionOwnership: sessions && (() => sessions.forProject(store, job.key, job.id).ownership.status),
        });
        return { project, projectName, repository: store.project.repository, job: presentDeliveryJob(job),
            progress: progress(job, eligibility, writerRecovery), ...(writerRecovery && { writerRecovery }) };
    });
}
