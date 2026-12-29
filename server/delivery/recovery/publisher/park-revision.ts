import { isDeepStrictEqual } from 'node:util';
import { workKey, type BoardUpdate, type EffectIntent, type TicketJob } from '../../../../src/shared';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';
import type { Store } from '../../../store/store';
import { settledBasePreflightWrite } from '../../attempts/base-preflight-board';
import { basePreflightLaneId } from '../../board/base-preflight-status';
import { BLOCK, harnessBlockMove } from '../../board/harness-parked-card';
import { registeredStatusEffect } from '../../board/read-status-effect';
import type { StatusTarget } from '../../board/status-write-receipt';
import { withinVerifiedWindow } from '../../parking/metadata-recheck-cards';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';

type Route = NonNullable<StoppedCard['route']>;
const isBlock = (update: BoardUpdate) => BLOCK.test(update.target.trim());

/** Block observations establish membership. Only a later verified move supersedes that evidence. */
export function publisherParkedCard(job: TicketJob, route: Route, laneClaim?: string) {
    const updates = job.boardUpdates ?? [];
    const inventories = (job.releasedParks ?? []).flatMap(({ published, pickupReturn, metadata }) =>
        published && pickupReturn && metadata?.pr.head === job.head && metadata.pr.number === job.pr && metadata.verified
            ? [{ ...metadata.verified, boardStart: metadata.boardStart, issue: metadata.route.issue }] : []);
    const items = new Set(updates.filter(update => update.status === 'verified' && isBlock(update)).map(update => update.item));
    for (const inventory of inventories)
        for (const item of inventory.items) if (item !== inventory.issue) items.add(item);
    items.delete(route.item);

    const prefix = laneClaim ? `harness:${job.id}:${basePreflightLaneId(laneClaim)}:lane:` : undefined;
    const parked = [...items].flatMap(item => {
        // The approved move records a new lane, but the retained claim must still use this park's card.
        const preflight = prefix ? updates.findIndex(update => update.item === item && update.uncertainEffect?.startsWith(prefix)) : -1;
        const history = preflight < 0 ? updates : updates.slice(0, preflight);
        let superseded = -1;
        for (const [index, update] of history.entries())
            if (update.item === item && update.project === route.project && update.field === route.field &&
                update.status === 'verified' && !update.readBack && !isBlock(update) && update.option !== route.block &&
                update.detail !== `${update.target} already verified.`) superseded = index;
        const records = history.slice(superseded + 1);
        const observed = records.some(update => update.item === item && update.status === 'verified' && isBlock(update)) ||
            inventories.some(inventory => item !== inventory.issue && inventory.items.includes(item) &&
                !(superseded >= inventory.boardStart && Date.parse(history[superseded].at) > Date.parse(inventory.at)));
        return observed ? [{ item, parkMove: harnessBlockMove(records, item), continued: preflight >= 0 }] : [];
    });
    if (parked.length > 1) throw Error('Publisher PR card membership changed');
    return parked[0];
}

function registeredParkMove(store: Store, job: TicketJob, target: StatusTarget) {
    const prefix = `park:${job.id}:`, suffix = `:lane:${target.item}`;
    const work = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    const rows = store.db.prepare("SELECT body FROM effects WHERE work_key = ? AND json_extract(body,'$.operation') = 'github-project-status'")
        .all(work) as { body: string }[];
    const sent = rows.map(row => JSON.parse(row.body) as EffectIntent).filter(effect => {
        const key = (effect.expectedState as { key?: unknown } | null)?.key;
        return typeof key === 'string' && key.startsWith(prefix) && key.endsWith(suffix) &&
            /^\d+$/.test(key.slice(prefix.length, -suffix.length)) &&
            (effect.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(effect.status)) &&
            isDeepStrictEqual(effect.payload, { ...target, head: job.head });
    });
    if (sent.length !== 1) return;
    const { key } = sent[0].expectedState as { key: string };
    return registeredStatusEffect(store, job, key.slice(0, -suffix.length), target, 'Block');
}

/** A return of the issue alone does not authorize overwriting a later human edit of the parked PR card. */
export async function verifyPublisherPark({ store, execute }: GitHubDelivery, job: TicketJob, route: Route, items: string[],
    laneClaim?: string, ownId = '') {
    const parked = publisherParkedCard(job, route, laneClaim);
    if (items.length > 1 || parked && items[0] !== parked.item) throw Error('Publisher PR card membership changed');
    if (!parked) return;
    const { item, parkMove } = parked, { project, field, block: option } = route;
    const target = { project, item, field, option };
    if (!parkMove || parkMove.project !== project || parkMove.field !== field || parkMove.option !== option || parkMove.head !== job.head)
        throw Error('Verified PR park required on the original project, Status field and Block option');
    if (parked.continued && laneClaim) {
        const move = settledBasePreflightWrite(store, job, laneClaim, item);
        if (ownId || !move || move.project !== project || move.field !== field)
            throw Error('Verified PR card base-update move required');
        const current = await statusRevision(store, execute, item, field);
        assertFieldSettled(store, target, ownId);
        if (current.option !== move.option || current.revision !== move.revision)
            throw Error('The original PR card left its verified base-update lane');
        return current;
    }
    const move = registeredParkMove(store, job, target);
    const receipt = move?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (!move?.dispatchedAt || !move.verifiedAt || move.status !== 'verified' ||
        receipt?.item !== item || receipt.option !== option) throw Error('Verified PR park required');
    const current = await statusRevision(store, execute, item, field);
    assertFieldSettled(store, target, ownId);
    // Legacy park receipts carried the item and option. The provider edit must fall in the verified write window.
    if (current.option !== option || (receipt.revision !== undefined ? receipt.revision !== current.revision :
        !withinVerifiedWindow(move, Date.parse(JSON.parse(current.revision)[1]))))
        throw Error('PR card changed after the Office park');
    return current;
}
