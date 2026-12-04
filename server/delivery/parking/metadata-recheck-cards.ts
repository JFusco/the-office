import { isDeepStrictEqual } from 'node:util';
import { activeEffectId, effectIdGuard, harnessEffect } from '../harness/effect';
import { statusField } from '../board/project-graphql';
import { writeStatusWithReceipt, verifyStatusWrite, hasStatusWriteReceipt, type StatusWriteReceipt } from '../board/status-write-receipt';
import { boardPreflightEvents } from '../recovery/board-preflight-event';
import { savedAuthor } from '../../github/identity/office-authors';
import { statusRevision } from '../stopped-card/status-revision';
import { REVIEWABLE } from './card-resume-route';
import { readParkInventory } from './metadata-park-inventory';
import { lanePayload, parkIntents } from './park-writes';
import type { Store } from '../../store/store';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { BoardUpdate, EffectIntent, TicketJob } from '../../../src/shared';
import type { MetadataParkRoute } from '../../../src/contracts/metadata-park';

type Park = NonNullable<TicketJob['parked']>;
type ReturnReceipt = StatusWriteReceipt | { event: string; revision: string };
type ReturnedCard = { update: BoardUpdate; revision: string };
const PR_PARK_ORIGINS = new Set([...REVIEWABLE, 'backlog', '']);
const returnKey = (park: Park, item: string) => `metadata-park-recheck:${park.metadata!.step + 1}:return:${item}`;

export function metadataReturnEffectIds(store: Store, job: TicketJob, park: Park): Set<string> {
    const route = park.metadata!.route;
    return new Set([route.issue, ...route.prs].map(item => activeEffectId(store, `harness:${job.id}:${returnKey(park, item)}`)));
}

export function withinVerifiedWindow(effect: EffectIntent, time: number): boolean {
    const sent = Date.parse(effect.dispatchedAt), verified = Date.parse(effect.verifiedAt);
    // GitHub reports whole seconds. The stored Effect clock has millisecond precision.
    return Number.isFinite(time) && verified >= sent && time >= Math.floor(sent / 1000) * 1000 && time <= verified;
}

/** Restore only cards demonstrably put in Block by this exact park. A sent return stays read-back only. */
export async function restoreMetadataRecheckCards(delivery: GitHubDelivery, job: TicketJob, park: Park, guard: () => Promise<void>, assertCurrent: (returnEffectId?: string) => void): Promise<ReturnedCard[]> {
    const { store, execute } = delivery, binding = park.metadata!, route = binding.route;
    const items = [route.issue, ...route.prs], inventory = await readParkInventory(store, execute, job);
    if (inventory.field.projectId !== route.project || inventory.field.fieldId !== route.field ||
        inventory.cards.length !== items.length || inventory.cards.some(card => !items.includes(card.id)))
        throw new Error('The original metadata park card inventory changed');
    const moves = parkIntents(store, job).filter(intent => intent.operation === 'github-project-status' && intent.status === 'verified' && !!intent.dispatchedAt);
    const selected = [];
    for (const item of items) {
        const boardCard = inventory.cards.find(card => card.id === item)!;
        const candidates = moves.filter(move => lanePayload(store, job, move).item === item);
        const lane = inventory.lanes.get(item);
        const key = returnKey(park, item), target = `${route.project}:${item}`;
        const id = activeEffectId(store, `harness:${job.id}:${key}`);
        const existing = store.getEffect<{ blockRevision: string }>(id);
        if (!candidates.length && !existing) {
            const name = inventory.field.options.find(option => option.id === lane)?.name.toLowerCase() || '';
            if (!REVIEWABLE.has(name)) throw new Error('A card is outside a review lane without a verified Office park move');
            continue;
        }
        if (candidates.length !== 1) throw new Error('Exactly one original Office Block move is required for a metadata card return');
        const [original] = candidates, receipt = original.receipt as { item?: string; option?: string };
        if (original.authorization !== 'office-harness' || original.payload.head !== job.head || receipt?.item !== item || receipt.option !== route.block.id || !(job.boardUpdates ?? []).slice(binding.boardStart).some(update =>
            update.item === item && update.project === route.project && update.field === route.field && update.option === route.block.id &&
            update.status === 'verified' && update.stage === 'lead-pr' && update.head === job.head && update.detail !== `${route.block.name} already verified.`))
            throw new Error('Original Office Block move has no matching read-back and board record');
        const value = await statusRevision(store, execute, item, route.field);
        const blockRevision = existing?.dispatchedAt ? existing.payload.blockRevision : value.revision;
        const option = route.review.id, statusTarget = { project: route.project, item, field: route.field, option };
        const payload = { ...statusTarget, head: job.head, park: park.marker, parkAt: park.at,
            resultSha256: binding.resultSha256, original: original.id, blockRevision };
        if (existing && (existing.target !== target || existing.operation !== 'github-project-status' || existing.work.projectId !== store.project.id ||
            existing.authorization !== 'office-harness' || existing.work.kind !== 'delivery' || existing.work.id !== job.id || existing.attemptId !== job.id || !isDeepStrictEqual(existing.payload, payload)))
            throw new Error('Saved metadata card return differs from the original route');
        if (!blockRevision || !withinVerifiedWindow(original, Date.parse(JSON.parse(blockRevision)[1])))
            throw new Error('The card Status revision does not match the original Office Block move');
        const originalMove = { at: original.dispatchedAt, project: route.project };
        const originalLanes = boardCard.kind === 'Issue' ? REVIEWABLE : PR_PARK_ORIGINS;
        if (existing?.dispatchedAt) {
            if (value.option !== option) throw new Error('The original metadata card return still needs read-back');
        } else {
            if (value.option !== route.block.id) throw new Error('The original Office Block lane changed');
            await boardPreflightEvents(delivery, boardCard, originalMove, original.verifiedAt, route.block.name, blockRevision, [], savedAuthor(original), originalLanes);
        }
        selected.push({ item, key, target, payload, blockRevision, boardCard, original, originalMove, originalLanes, id, statusTarget });
    }
    await guard();

    const returned: ReturnedCard[] = [];
    for (const card of selected) {
        const readBack = async (): Promise<ReturnReceipt | null> => {
            const current = await statusRevision(store, execute, card.item, route.field);
            if (current.option !== route.review.id) return null;
            const effect = store.getEffect(card.id);
            if (!effect?.dispatchedAt || !current.revision) return null;
            if (hasStatusWriteReceipt(effect.receipt, card.statusTarget, card.id))
                return effect.receipt.revision === current.revision ? effect.receipt : null;
            if (effect.elapsedMs == null || !Number.isFinite(effect.elapsedMs) || effect.elapsedMs < 0) return null;
            const attemptEndedAt = Date.parse(effect.dispatchedAt) + effect.elapsedMs;
            if (!Number.isFinite(attemptEndedAt)) return null;
            const [, event] = await boardPreflightEvents(delivery, card.boardCard, card.originalMove, card.original.verifiedAt, route.block.name, card.blockRevision,
                [{ author: savedAuthor(effect), from: route.block.name, to: route.review.name, dispatch: effect.dispatchedAt, revision: current.revision, attemptEndedAt }],
                savedAuthor(card.original), card.originalLanes);
            return event ? { event, revision: current.revision } : null;
        };
        if (store.getEffect(card.id)?.status !== 'verified') await harnessEffect<ReturnReceipt | null>(store, job, {
            key: card.key, operation: 'github-project-status', target: card.target, payload: card.payload,
            board: route.project, field: route.field, assertCurrent: () => assertCurrent(card.id),
            guard: effectIdGuard(async id => {
                if (id !== card.id) throw new Error('The original metadata card return Effect changed');
                await guard();
                const current = await statusRevision(store, execute, card.item, route.field);
                if (current.option !== route.block.id || current.revision !== card.blockRevision)
                    throw new Error('The Block Status revision changed before the Office card return');
                assertCurrent(card.id);
            }),
            dispatch: id => writeStatusWithReceipt(store, execute, card.statusTarget, id!),
            verify: async receipt => hasStatusWriteReceipt(receipt, card.statusTarget, card.id) &&
                await verifyStatusWrite(store, execute, card.statusTarget, receipt),
            readBack,
        });
        const effect = store.getEffect(card.id);
        const receipt = effect?.status === 'verified' ? await readBack() : null;
        if (!receipt || !isDeepStrictEqual(effect?.receipt, receipt)) throw new Error('Metadata card return remains unverified');
        returned.push({ revision: receipt.revision, update: {
            stage: 'lead-pr', head: job.head, project: route.project, item: card.item, field: route.field,
            option: route.review.id, target: route.review.name, status: 'verified', at: store.clock.now().toISOString(),
            detail: `Office metadata park return verified by Effect ${card.id}.`,
        } });
    }
    return returned;
}

/** Before handoff, check the verified return revisions and the lanes of cards left in place. */
export async function assertMetadataRecheckCardsCurrent(delivery: GitHubDelivery, route: MetadataParkRoute, returned: ReturnedCard[]): Promise<void> {
    const { store, execute } = delivery;
    const untouched = [route.issue, ...route.prs].filter(item => !returned.some(card => card.update.item === item));
    if (untouched.length) {
        const field = await statusField(store, execute);
        if (field.projectId !== route.project || field.fieldId !== route.field)
            throw new Error('The board or its Status field changed during metadata recheck');
        for (const item of untouched) {
            const { option } = await statusRevision(store, execute, item, route.field);
            const name = field.options.find(lane => lane.id === option)?.name.toLowerCase() || '';
            if (!REVIEWABLE.has(name)) throw new Error('An untouched metadata card left a reviewable lane');
        }
    }
    for (const { update, revision } of returned) {
        const current = await statusRevision(store, execute, update.item, update.field);
        if (current.option !== update.option || current.revision !== revision)
            throw new Error('A returned metadata card changed from its verified review Status revision');
    }
}
