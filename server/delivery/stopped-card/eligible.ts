import { linkRepairPending, missingNativeLink, uniqueLinkOwner, verifiedLinkRedo } from '../repairs/bot-redo/link-wait';
import { activeImplementRefusal } from '../../../src/work/implement-refusal';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { deliveryRetryDecision } from '../attempts/delivery-retry';
import { writerRestartPending } from '../attempts/restart-writer';
import { unreplayableQuotaWriter } from '../attempts/quota/unreplayable';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { holdReason } from '../../office/project-holds';
import { deliveryAdmission } from '../harness/delivery-admission';
import { protectedPlanning } from '../pipeline/planning-reroute';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

/**
 * A quota refusal the guard can never replay has no restart coming, whatever the restart window says.
 * A stop an effective repair wait holds stays the harness's, as the restart pass leaves it.
 */
export function stoppedCardEligible(store: Store, job: TicketJob): boolean {
    const now = store.clock.now();
    return !!store.project.githubProject && !store.state.paused && !store.state.draining &&
        job.status === 'blocked' && !linkRepairPending(store.state, job, now) && !protectedPlanning(job) && !protectedAlertOriginal(store,job) && !activeImplementRefusal(job) && !job.parked && !job.dependsOnPR &&
        !holdReason(store.project, job.key) && !(job.pr && holdReason(store.project, `GH-${job.pr}`)) &&
        !['paused', 'provider-checks'].includes(job.stop?.kind || '') &&
        !!deliveryAdmission(store, job) && (unreplayableQuotaWriter(store, job) || !writerRestartPending(store, job)) &&
        deliveryRetryDecision(store, job, now).state !== 'pending' &&
        !repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now));
}

/** A historical stop may have no classified timestamp. Its recorded stage and update identify that stop. */
export function stoppedAt(job: TicketJob): string {
    const identity = [job.stage, job.head, job.stop?.at || job.updatedAt || job.requestedAt];
    const episode = job.stop?.botRedo?.episode;
    if (job.stage === 'merge' && episode) identity.push(episode);
    return JSON.stringify(identity);
}

/** An intervening observation error changes the live stop text, not the reason saved on this card. */
export function restoredLinkCard(store: Store, job: TicketJob, card: NonNullable<TicketJob['stoppedCard']>) {
    if (card !== job.stoppedCard || card.repository !== store.project.repository || card.stage !== 'merge' ||
        !missingNativeLink(card.reason)) return false;
    const { jobs = [], adoptions = [] } = store.state.coordination ?? {};
    return adoptions.some(record => record.pr === job.pr && job.key === 'GH-' + record.issue && record.redos?.some(redo =>
        redo.settled?.linkStopCard === card.id || redo.linkWait?.restored && !redo.linkWait.conflict &&
        card.stop === stoppedAt(job) && uniqueLinkOwner(jobs, adoptions, job, record) && verifiedLinkRedo(store, record, job, redo)));
}
