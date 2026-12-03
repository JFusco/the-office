import { activeImplementRefusal } from '../../../src/work/implement-refusal';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { deliveryRetryDecision } from '../attempts/delivery-retry';
import { writerRestartPending } from '../attempts/restart-writer';
import { holdReason } from '../../office/project-holds';
import { deliveryAdmission } from '../harness/delivery-admission';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

export function stoppedCardEligible(store: Store, job: TicketJob): boolean {
    return !!store.project.githubProject && !store.state.paused && !store.state.draining &&
        job.status === 'blocked' && !protectedAlertOriginal(store,job) && !activeImplementRefusal(job) && !(job.publishedTargets?.length && !job.unsentDraftRecovery?.completedAt) && !(job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt) && !job.parked && !job.dependsOnPR &&
        !holdReason(store.project, job.key) && !(job.pr && holdReason(store.project, `GH-${job.pr}`)) &&
        !['paused', 'provider-checks'].includes(job.stop?.kind || '') &&
        !!deliveryAdmission(store, job) && !writerRestartPending(store, job) &&
        deliveryRetryDecision(store, job, store.clock.now()).state !== 'pending';
}

/** A historical stop may have no classified timestamp. Its recorded stage and update identify that stop. */
export function stoppedAt(job: TicketJob): string {
    const identity = [job.stage, job.head, job.stop?.at || job.updatedAt || job.requestedAt];
    const episode = job.stop?.botRedo?.episode;
    if (job.stage === 'merge' && episode) identity.push(episode);
    return JSON.stringify(identity);
}
