import { existsSync } from 'node:fs';
import { currentAssignment } from '../../workers/assignment-context';
import type { TicketJob } from '../../../src/shared';
import { readCandidate } from '../candidate/create-candidate';
import { assertMayMutate } from '../harness/guards';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import { openJobOwner, verifyOwnedIssueStatus } from '../intake/open-job-owner';
import { resolveLane, moveLane } from '../board/move-lane';
import { statusField, projectCards } from '../board/project-graphql';
import { hasStatusWriteReceipt } from '../board/status-write-receipt';
import { statusRevision } from '../stopped-card/status-revision';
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
    const refusal = job.steps[pickup.step]?.implementRefusal, card = refusal?.card;
    const local = () => {
        const rule = store.state.coordination?.pickup;
        if (!stores || !claim || !refusal?.resumed || !card || pickup !== job.refusalPickup || pickup.dispatched ||
            pickup.claim && pickup.claim !== claim || !rule?.enabled || rule.status !== pickup.lane)
            throw new Error('The admitted implementation pickup or claim changed');
        requireDeliveryAuthority(store, job);
        assertMayMutate(store, delivery.jobs, job, refusal.candidate.head);
        assertRefusalBinding(store, job, pickup.step, stores(), store.clock.now());
    };
    local();
    const checkout = async () => {
        if (!job.branch || !job.worktree || job.worktree === store.project.repo || !job.candidateBase || !existsSync(job.worktree))
            throw new Error('The original implementation checkout is missing');
        const observed = await readCandidate(execute, job.worktree);
        if (!/^[a-f0-9]{40}$/i.test(job.candidateBase) || observed.head !== (job.head || job.candidateBase) || observed.branch !== job.branch || observed.dirty)
            throw new Error('The original implementation checkout changed');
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
    const verifyOwner = async () => {
        if (!await openJobOwner(store, execute, job, true)) throw new Error('The original issue owner changed');
    };
    await checkout(); await verifyCard(); await verifyOwner();
    const before = await statusRevision(store, execute, card.item, card.field);
    if (!pickup.observed || before.option !== lane[0].id || before.revision !== pickup.observed?.revision ||
        pickup.observed.project !== card.project || pickup.observed.field !== card.field || pickup.observed.item !== card.item || pickup.observed.option !== card.pickupOption) throw new Error('The returned issue card left the pickup lane');
    local();
    store.transaction(() => { local(); pickup.claim = claim; store.save(); });
    const target = { project: card.project, field: card.field, item: card.item, option: progress.id };
    const operation = { id: 'refusal-pickup:' + pickup.step, boundCard: target, pickupFrom: { item: card.item, option: card.pickupOption }, claim: local,
        beforeCardWrite: async (item: string) => {
            if (item !== card.item) throw new Error('The returned issue card changed');
            await verifyCard(); await verifyOwner();
            const live = await statusRevision(store, execute, card.item, card.field);
            if (live.option !== before.option || live.revision !== before.revision) throw new Error('The owner moved the issue card after pickup');
            await checkout();
            local();
        } };
    await moveLane(store, execute, job, 'In progress', local, 0, operation);
    return async () => {
        local(); await verifyCard();
        const id = activeEffectId(store, 'harness:' + job.id + ':' + laneEffectKey(operation, card.item));
        const effect = store.getEffect(id);
        if (effect?.status !== 'verified' || !hasStatusWriteReceipt(effect.receipt, target, id) ||
            !await verifyOwnedIssueStatus(store, execute, job, target, effect.receipt))
            throw new Error('The verified In progress card or admitted issue owner changed before implementation');
        await checkout();
        local();
        store.transaction(() => { local(); pickup.dispatched = true; store.save(); });
    };
}
