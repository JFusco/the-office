import { linkRepairPending } from '../repairs/bot-redo/link-wait';
import { activeEffectId } from '../harness/effect';
import { mayScheduleCard } from './checkout';
import type { CheckoutSource } from '../candidate/checkout-ownership';
import { competingCheckoutMessage } from '../candidate/competing-checkout';
import { repeatedMajorStop } from '../readiness/major-upgrades/recheck';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { priorMove } from './board-write';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { randomUUID } from 'node:crypto';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { shown } from '../parking/metadata-park-words';
import { recordAdmission } from '../../store/admission-journal';
import { stoppedAt, stoppedCardEligible } from './eligible';
import { REFUSAL_RETRY_MS, refusalWait } from './refusal-wait';
import { jobMayRun } from '../../triage/work-authority';
import type { Store } from '../../store/store';
import type { HarnessRequest, TicketJob } from '../../../src/shared';

export { waitingForCard } from './waiting-for-card';

export const CARD_ACTION = 'reconcile-stopped-card';

/** The observer only admits local work. The delivery scheduler owns all provider writes. */
export async function scheduleStoppedCards(store: Store, source?: CheckoutSource) {
    const coordination = store.state.coordination;
    if (!coordination || store.state.paused || store.state.draining) return;
    const requests = coordination.requests ??= [];
    for (const job of coordination.jobs || []) {
        // A retired delivery owns no fresh work on a ticket that may already have been picked up again.
        // Under runtime-only triage a job the project may not run gets no card (jobMayRun allows every job otherwise).
        const currentJob = () => job.status !== 'cancelled' && jobMayRun(coordination, job) && !protectedAlertOriginal(store, job);
        if (!currentJob()) continue;
        const previous = job.stoppedCard;
        if (linkRepairPending(store.state, job, store.clock.now())) {
            if (!previous) continue;
            const note = store.getEffect(activeEffectId(store, `harness:${job.id}:stopped-card:${previous.id}:comment`));
            if (![priorMove(store, job, previous, false), note, priorMove(store, job, previous, true)]
                .some(effect => effect?.dispatchedAt && ['uncertain', 'dispatching'].includes(effect.status))) continue;
        }
        if (currentAttestedRecheck(job) && previous?.phase === 'released') continue;
        if (source && previous?.phase === 'released' && previous.stop === stoppedAt(job) && !job.retry?.withdrawn) continue;
        if (source && (previous && previous.phase !== 'released' || stoppedCardEligible(store, job))) {
            if (previous?.phase === 'commented' && ['blocked', 'interrupted'].includes(job.status) && !priorMove(store, job, previous, true)?.dispatchedAt) continue;
            if (!await mayScheduleCard(source, job)) continue;
            if (job.stoppedCard !== previous || !coordination.jobs?.includes(job) || store.state.paused || store.state.draining ||
                !currentJob()) continue;
        }
        if ((!previous || previous.phase === 'released') && stoppedCardEligible(store, job)) {
            if (repeatedMajorStop(store, job)) continue;
            if (store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id) ||
                store.state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status)) ||
                assessDeliveryEligibility(store, job).conflicts.length ||
                coordination.jobs!.some(other => other !== job && other.key === job.key && other.status !== 'cancelled')) continue;
            const stop = stoppedAt(job);
            const withdrawn = job.retry?.withdrawn;
            if (previous?.stop === stop && (previous.humanMoved || !withdrawn || withdrawn.stop !== job.stop?.at ||
                priorMove(store, job, previous, true)?.status !== 'verified')) continue;
            const reason = job.detail === `Error: ${competingCheckoutMessage(job.key)}`
                ? `Another checkout was reserved for ${job.key} when delivery stopped.`
                : shown(job.detail, 2, 480);
            job.stoppedCard = { id: randomUUID(), stage: job.stage, reason,
                repository: store.project.repository, stop, phase: 'pending' };
        }
        const card = job.stoppedCard;
        if (!card || card.phase === 'released' || card.phase === 'commented' && ['blocked', 'interrupted'].includes(job.status) && !priorMove(store, job, card, true)?.dispatchedAt) continue;
        if (card.phase === 'pending' && requests.some(r => r.action === 'reconcile-base-update' && r.key === job.key &&
            r.head === job.head && r.boardMiss && r.boardPreflightId === r.boardMiss.preflight &&
            ['working', 'queued'].includes(r.status) && job.boardUpdates?.some(u => u.uncertainEffect === r.boardMiss!.effect))) continue;
        const existing = requests.find(r => r.action === CARD_ACTION && r.key === job.key && r.head === card.id);
        if (existing?.status === 'working' || existing?.status === 'queued') continue;
        if (existing?.stop) {
            const waited = store.clock.now().getTime() - Date.parse(existing.stop.at);
            if (waited < REFUSAL_RETRY_MS || existing.status === 'blocked' && waited < refusalWait(store, job, card)) continue;
        }
        store.transaction(() => {
            if (existing) { existing.status = 'queued'; delete existing.stop; }
            else {
                const request: HarnessRequest = { id: randomUUID(), action: CARD_ACTION, key: job.key, head: card.id,
                    requestedAt: store.clock.now().toISOString(), lane: 'delivery', status: 'queued', detail: 'Reconcile the stopped issue card.' };
                requests.push(request);
                recordAdmission(store.db, 'request', request.id, request.requestedAt);
            }
            store.save();
        });
    }
}
