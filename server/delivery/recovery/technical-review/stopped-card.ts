import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { savedAuthor } from '../../../github/identity/office-authors';
import type { Store } from '../../../store/store';
import { resolveLane } from '../../board/move-lane';
import { projectCards, projectGraphql, statusField } from '../../board/project-graphql';
import { activeEffectId } from '../../harness/effect';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { ReviewInstructionsSnapshot } from '../../pipeline/technical-review/instructions';
import { priorMove } from '../../stopped-card/board-write';
import { settledStoppedCard } from '../owner-completion/settled-writes';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';

export function reviewStopReceipts(store: Store, job: TicketJob) {
    const card = job.stoppedCard;
    if (!card) return;
    const target = `https://github.com/${store.project.repository}/issues/${job.key.slice(3)}`;
    settledStoppedCard(store, job, target, card);
    const lane = draftLaneReceipt(store, job, false);
    const move = priorMove(store, job, card, false);
    const key = `stopped-card:${card.id}:comment`;
    const effect = store.getEffect<{ body: string }>(activeEffectId(store, `harness:${job.id}:${key}`));
    const receipt = effect?.receipt as { id: number; url: string } | undefined;
    if (!move || move.authorization !== 'office-harness' || !isDeepStrictEqual(move.expectedState, { key: `stopped-card:${card.id}:block` }) ||
        !effect || !receipt || effect.authorization !== 'office-harness' || !isDeepStrictEqual(effect.expectedState, { key }) ||
        typeof effect.payload?.body !== 'string' || !effect.payload.body)
        throw new Error('The stopped card has no exact Office move and comment receipts');
    return { lane, move, effect, target, receipt, body: effect.payload.body };
}

const commentEditQuery = `query($id:ID!){node(id:$id){__typename ... on IssueComment {
    id fullDatabaseId url body lastEditedAt issue {number url repository{nameWithOwner}}
    userContentEdits(first:1){totalCount nodes{id} pageInfo{hasNextPage}}
}}}`;

/** Only the unedited, receipt-matched automatic stop comment may differ from the original scope. */
export async function readReviewStopComment(delivery: GitHubDelivery, job: TicketJob, source: ReviewInstructionsSnapshot['source']) {
    const { store, execute } = delivery, saved = reviewStopReceipts(store, job);
    if (!saved) throw new Error('The original review stop comment is unavailable');
    const { effect, target, body, lane, move, receipt } = saved;
    const from = Date.parse(effect.dispatchedAt ?? ''), to = Date.parse(effect.verifiedAt ?? '');
    const inside = (date: unknown) => {
        const ms = typeof date === 'string' ? Date.parse(date) : NaN;
        return Number.isFinite(from) && Number.isFinite(to) && from <= to && Number.isFinite(ms) &&
            ms >= Math.floor(from / 1000) * 1000 && ms <= Math.floor(to / 1000) * 1000;
    };
    const entries = source.comments.filter(comment => comment.id === receipt.id);
    const comment = entries[0];
    if (entries.length !== 1 || comment.html_url !== receipt.url || comment.body !== body ||
        (comment.user as { login?: string } | null)?.login !== savedAuthor(effect) || comment.created_at !== comment.updated_at ||
        !inside(comment.created_at) || !inside(source.issue.updated_at) ||
        Date.parse(source.issue.updated_at) < Date.parse(String(comment.created_at)))
        throw new Error('The provider stop comment or issue timestamp differs from the original verified Effect');

    const field = await statusField(store, execute);
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: source.issue.number }]);
    if (field.projectId !== lane.route.project || field.fieldId !== lane.route.field ||
        resolveLane(field, 'Block').id !== lane.route.block ||
        !field.options.some(option => option.id === lane.route.source && ['ready', 'in progress', 'in review'].includes(option.name.trim().toLowerCase())) ||
        cards.length !== 1 || cards[0].id !== lane.route.item)
        throw new Error('The original review stop card or configured lanes changed');

    const rest = await delivery.api(`issues/comments/${receipt.id}`);
    if (rest?.id !== receipt.id || rest.html_url !== receipt.url || rest.body !== body ||
        rest.created_at !== comment.created_at || rest.updated_at !== comment.updated_at ||
        rest.user?.login !== savedAuthor(effect) || typeof rest.node_id !== 'string' || !rest.node_id)
        throw new Error('The exact provider stop comment cannot be bound to its edit history');
    const { node } = await projectGraphql(store, execute, commentEditQuery, { id: rest.node_id }) ?? {};
    const edits = node?.userContentEdits;
    if (node?.__typename !== 'IssueComment' || node.id !== rest.node_id || String(node.fullDatabaseId) !== String(receipt.id) ||
        node.url !== receipt.url || node.body !== body || node.issue?.number !== source.issue.number ||
        node.issue.url !== target || node.issue.repository?.nameWithOwner !== store.project.repository ||
        node.lastEditedAt !== null || edits?.totalCount !== 0 || edits?.pageInfo?.hasNextPage !== false ||
        !Array.isArray(edits?.nodes) || edits.nodes.length)
        throw new Error('The original stop comment was edited or its edit history is incomplete');
    await assertDraftLane(store, job, execute, false, move.id);
    return receipt.id;
}
