import { assertDraftLane } from './lane-receipt';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { projectGraphql, type Execute } from '../board/project-graphql';
import { projectAutomationActor, trackerStatusEventFields } from '../intake/dependency-bots/relinked-tracker-lane';
import { assertFieldSettled, matchesDispatchedBlockIntent, priorMove } from './board-write';
import { statusRevisionFields, statusRevisionFrom } from './status-revision';

const query = `query StoppedCardReturn($item:ID!){
 node(id:$item){ ... on ProjectV2Item{
    ${statusRevisionFields}
    project{id number owner{... on User{login} ... on Organization{login}}}
    content{... on Issue{url timelineItems(last:3,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){
        nodes{... on ProjectV2ItemStatusChangedEvent{${trackerStatusEventFields}}}
    }}}
 }}
}`;

// Field revisions and the corresponding timeline events have separate second-resolution clocks.
function paired(field: string, event: string) {
    const lag = Date.parse(event) - Date.parse(field);
    return lag >= 0 && lag <= 2000;
}

/** Read the adjacent Block and automatic return. A third event since dispatch, even a round trip, is ambiguous. */
export async function automationReturn(store: Store, execute: Execute, job: TicketJob) {
    const card = job.stoppedCard, route = card?.route, board = store.project.githubProject;
    if (!board || !card || !route || card.phase !== 'commented' || card.commentWithheld || card.repository !== store.project.repository ||
        priorMove(store, job, card, true)) return;
    const block = priorMove(store, job, card, false);
    const receipt = block?.receipt as { item: string; option: string; revision: string } | undefined;
    if (!block || block.status !== 'verified' || !matchesDispatchedBlockIntent(store, job, card, block) ||
        receipt?.item !== route.item || receipt.option !== route.block || !receipt.revision) return;
    assertFieldSettled(store, route, '');
    const data = await projectGraphql(store, execute, query, { item: route.item });
    const node = data?.node, events = node?.content?.timelineItems?.nodes;
    if (node?.project?.id !== route.project || node.project.number !== board.number || node.project.owner?.login !== board.owner ||
        node.content?.url !== 'https://github.com/' + card.repository + '/issues/' + job.key.slice(3) ||
        !Array.isArray(events) || events.length < 2 || events.length > 3) return;
    const start = Math.floor(Date.parse(block.dispatchedAt) / 1000) * 1000;
    const move = events.at(-2), back = events.at(-1);
    const live = statusRevisionFrom(data, route.item, route.field);
    if (live.option !== route.source || !live.revision) return;
    const [id, at] = JSON.parse(receipt.revision), [value, updated] = JSON.parse(live.revision);
    if (!id || value !== id || !(Date.parse(at) >= start && Date.parse(updated) > Date.parse(move?.createdAt)) ||
        events.length === 3 && !(Date.parse(events[0]?.createdAt) < start) ||
        !move?.id || !back?.id || move.id === back.id || move.project?.id !== route.project || back.project?.id !== route.project ||
        !paired(at, move.createdAt) || !paired(updated, back.createdAt) || !projectAutomationActor(back.actor) ||
        !['Block', 'Blocked'].includes(move.status) || back.previousStatus !== move.status ||
        !move.previousStatus || move.previousStatus !== back.status || move.status === back.status) return;
    assertFieldSettled(store, route, '');
    if (job.stoppedCard !== card || priorMove(store, job, card, true) || !isDeepStrictEqual(block, priorMove(store, job, card, false))) return;
    return { event: back.id as string, block: receipt.revision, revision: live.revision };
}

/** A later human move supersedes the automatic return, even if it ends in the same lane. */
export async function currentAutomaticReturn(store: Store, execute: Execute, job: TicketJob) {
    const card = job.stoppedCard, saved = card?.automationReturn;
    if (!card || !saved) return true;
    if (card.humanMoved) return false;
    try {
        await assertDraftLane(store, job, execute, true);
        return job.stoppedCard === card && card.automationReturn === saved && !card.humanMoved;
    } catch (error) {
        if (job.stoppedCard === card && card.automationReturn === saved &&
            error instanceof Error && error.message === 'A person changed the stopped issue card') {
            card.humanMoved = true;
            store.save();
        }
        return false;
    }
}
