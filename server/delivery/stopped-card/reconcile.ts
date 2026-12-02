import { returnFreshCard } from '../recovery/fresh-target/card';
import { priorMove } from './board-write';
import { assertMayMutate } from '../harness/guards';
import { requireDeliveryAuthority, resolveDeliveryWork } from '../harness/delivery-authority';
import { currentAssignment } from '../../workers/assignment-context';
import { holdReason } from '../../office/project-holds';
import { stoppedAt, stoppedCardEligible } from './eligible';
import { moveStoppedCard } from './move';
import { commentOnStop } from './comment';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { HarnessRequest, TicketJob } from '../../../src/shared';

/** Reconcile a move already sent even when the job resumed while its receipt was outstanding. */
export async function reconcileStoppedCard(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest) {
    const { store, execute } = delivery, card = job.stoppedCard;
    if (!card || card.phase === 'released') return;
    if (job.freshTarget && !['complete','return-card'].includes(job.freshTarget.phase)) return;
    const head = job.head;
    const guard = () => {
        assertMayMutate(store, delivery.jobs, job, head);
        if (store.state.draining || job.parked || job.stoppedCard !== card || store.project.repository !== card.repository || job.pr && holdReason(store.project, `GH-${job.pr}`))
            throw new Error('Stopped delivery card ownership changed');
        const claim = currentAssignment()?.claim;
        const subject = claim && resolveDeliveryWork(store, claim.work);
        if (subject?.kind !== 'job' || subject.job !== job || subject.request !== request)
            throw new Error('The stopped card requires its own delivery claim');
        requireDeliveryAuthority(store, job, { request, stoppedCard: card.id });
    };
    const shouldBlock = () => card.stop === stoppedAt(job) && stoppedCardEligible(store, job);
    guard();
    if (job.freshTarget?.phase === 'return-card') {
        await returnFreshCard(delivery,job,guard);
        return;
    }
    if (card.phase === 'pending' || card.phase === 'reparking') {
        const moved = await moveStoppedCard(store, execute, job, card, false, guard, shouldBlock);
        guard();
        card.phase = moved ? 'moved' : 'released';
        store.save();
    }
    if (card.phase === 'moved') {
        await commentOnStop(store, execute, job, card, guard);
        guard();
        card.phase = 'commented';
        store.save();
    }
    if (card.phase === 'commented' && (!['blocked', 'interrupted'].includes(job.status) || priorMove(store, job, card, true)?.dispatchedAt)) {
        await moveStoppedCard(store, execute, job, card, true, guard, shouldBlock);
        guard();
        card.phase = 'released';
        store.save();
    }
}

export async function runStoppedCardRequest(delivery: GitHubDelivery, request: HarnessRequest) {
    const job = delivery.jobs.find(j => j.key === request.key && j.stoppedCard?.id === request.head);
    if (job) await reconcileStoppedCard(delivery, job, request);
}
