import type { TicketJob } from '../../../src/shared';
import { holdReason } from '../../office/project-holds';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';

/** A provider read belongs only to the published park and attempt that requested it. */
export function returnSelection(store: Store, job: TicketJob) {
    const park = job.parked;
    const identity = () =>
        digest([
            store.project.id,
            job.id,
            job.key,
            job.stage,
            job.stop,
            job.head,
            job.parked,
            job.steps.length,
            job.steps.at(-1),
            store.state.workLog?.filter((w) => w.requestId === job.id).map((w) => [w.id, w.sessionId, w.claimId])
        ]);
    const value = identity();
    const current = () =>
        store.state.coordination?.jobs?.includes(job) &&
        job.status === 'blocked' &&
        park?.published &&
        job.parked === park &&
        identity() === value &&
        !store.state.paused &&
        !store.state.draining &&
        !holdReason(store.project, job.key) &&
        !protectedAlertOriginal(store, job);
    function assertCurrent() {
        if (!current()) throw new Error('The selected park or its recovery authority changed.');
    }
    return { value, current, assertCurrent };
}
