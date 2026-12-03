import { existsSync } from 'node:fs';
import { pickupSelectionOf } from '../../workers/quota/assignment';
import type { QuotaWait } from '../../workers/quota/routing';
import { currentAssignment } from '../../workers/assignment-context';
import type { TicketJob } from '../../../src/shared';
import { assertReviewCheckoutStatus } from '../pipeline/technical-review/checkout';
import { assertMayMutate } from '../harness/guards';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import { verifyOwnedIssueStatus } from '../intake/open-job-owner';
import { resolveLane, moveLane } from '../board/move-lane';
import { statusField, projectCards } from '../board/project-graphql';
import { hasStatusWriteReceipt } from '../board/status-write-receipt';
import { activeEffectId } from '../harness/effect';
import { laneEffectKey } from '../board/lane-effect';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { DependencyStores } from '../pipeline/dependencies';
import { assertRefusalBinding } from './refusal-binding';

/** Reuse the retained checkout and bind one owner pickup to its issue Status, candidate and next worker claim. */
export async function prepareRefusalPickup(delivery: GitHubDelivery, job: TicketJob, stores?: () => DependencyStores) {
    const pickup = job.refusalPickup;
    if (!pickup || job.stage !== 'implement') return;
    const { store, execute } = delivery, claim = currentAssignment()?.claim.id;
    const prior = pickup.quotaMove;
    const refusal = job.steps[pickup.step]?.implementRefusal, card = refusal?.card;
    const local = () => {
        const rule = store.state.coordination?.pickup;
        if (!stores || !claim || !refusal?.resumed || !card || pickup !== job.refusalPickup || pickup.dispatched ||
            pickup.claim && pickup.claim !== claim || pickup.quotaMove !== prior ||
            prior && (!prior.claim || prior.claim === claim || !store.state.workLog || store.state.workLog.some(work => work.claimId === prior.claim)) ||
            !rule?.enabled || rule.status !== pickup.lane)
            throw new Error('The admitted implementation pickup or claim changed');
        requireDeliveryAuthority(store, job);
        assertMayMutate(store, delivery.jobs, job, refusal.candidate.head);
        assertRefusalBinding(store, job, pickup.step, stores(), store.clock.now());
    };
    local();
    const checkout = async () => {
        if (!job.branch || !job.worktree || job.worktree === store.project.repo || !job.candidateBase || !existsSync(job.worktree))
            throw new Error('The original implementation checkout is missing');
        if (!/^[a-f0-9]{40}$/i.test(job.candidateBase) || !refusal?.candidate.checkoutSha256)
            throw new Error('The original implementation checkout changed');
        await assertReviewCheckoutStatus(delivery, { worktree: job.worktree, branch: job.branch, head: job.head || job.candidateBase,
            checkoutSha256: refusal.candidate.checkoutSha256 });
    };
    const field = await statusField(store, execute);
    const lane = field.options.filter(option => option.name === pickup.lane), progress = resolveLane(field, 'In progress');
    if (!card || field.projectId !== card.project || field.fieldId !== card.field || lane.length !== 1 || lane[0].id !== card.pickupOption || lane[0].id === progress.id)
        throw new Error('The original board field or pickup lane changed');
    const verifyCard = async () => {
        const current = await statusField(store, execute), options = current.options.filter(option => option.name === pickup.lane);
        if (current.projectId !== card.project || current.fieldId !== card.field || options.length !== 1 ||
            options[0].id !== card.pickupOption || resolveLane(current, 'In progress').id !== progress.id)
            throw new Error('The original board field or pickup lane changed');
        const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) }]);
        if (cards.length !== 1 || cards[0].id !== card.item)
            throw new Error('The original issue card changed');
    };
    const observed = pickup.observed;
    if (!observed?.revision || observed.project !== card.project || observed.field !== card.field ||
        observed.item !== card.item || observed.option !== card.pickupOption) throw new Error('The original pickup observation changed');
    const verifyPickup = async () => {
        await verifyCard();
        if (!await verifyOwnedIssueStatus(store, execute, job, observed, observed.revision))
            throw new Error('The admitted issue owner or pickup revision changed');
        await checkout();
        local();
    };
    const target = { project: card.project, field: card.field, item: card.item, option: progress.id };
    const operation = { id: 'refusal-pickup:' + pickup.step, boundCard: target, pickupFrom: { item: card.item, option: card.pickupOption }, claim: local,
        beforeCardWrite: async (item: string) => {
            if (item !== card.item) throw new Error('The returned issue card changed');
            await verifyPickup();
        } };
    const effectId = () => activeEffectId(store, 'harness:' + job.id + ':' + laneEffectKey(operation, card.item));
    if (prior) {
        if (pickup.claim || pickup.dispatched || prior.effect !== effectId()) throw new Error('The saved quota pickup move changed');
    } else {
        await verifyPickup();
        store.transaction(() => { local(); pickup.claim = claim; });
        await moveLane(store, execute, job, 'In progress', local, 0, operation);
    }
    const originalMove = prior?.effect ?? effectId();
    const claimWorker = async () => {
        local(); await verifyCard();
        const id = effectId();
        if (id !== originalMove) throw new Error('The original pickup move changed before implementation');
        const effect = store.getEffect(id);
        if (effect?.status !== 'verified' || !hasStatusWriteReceipt(effect.receipt, target, id) ||
            !await verifyOwnedIssueStatus(store, execute, job, target, effect.receipt.revision))
            throw new Error('The verified In progress card or admitted issue owner changed before implementation');
        await checkout();
        local();
        store.transaction(() => { local(); pickup.claim = claim; pickup.dispatched = true; delete pickup.quotaMove; });
    };
    // Quota selection happens before the runtime starts a worker. A worker or an ambiguous failure spends the grant.
    const retainQuotaMove = (wait: QuotaWait, beforeWorkers: ReadonlySet<string>) => {
        const selection = pickupSelectionOf(wait);
        if (!selection || selection.project !== store.project.id || selection.job !== job.id ||
            selection.step !== pickup.step || selection.claim !== claim || !claim || pickup !== job.refusalPickup || pickup.claim !== claim || !pickup.dispatched ||
            !store.state.workLog || store.state.workLog.some(work => work.claimId === claim || !beforeWorkers.has(work.id) && work.requestId === job.id) ||
            effectId() !== originalMove || store.getEffect(originalMove)?.status !== 'verified')
            return;
        pickup.quotaMove = { effect: originalMove, claim };
        delete pickup.dispatched;
        delete pickup.claim;
    };
    return { claimWorker, retainQuotaMove };
}
