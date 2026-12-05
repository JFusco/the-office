import { isDeepStrictEqual } from 'node:util';
import { Effects } from '../../store/effects';
import { projectCards, projectGraphql, statusField } from '../board/project-graphql';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { assertIssueOwner } from './issue-owner';
import { assertFieldSettled } from './board-write';
import { statusRevision } from './status-revision';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { EffectIntent, TicketJob } from '../../../src/shared';
import type { AttestedMetadataRecheck } from '../../../src/contracts/pr-metadata';

const settledInterval = 10 * 60_000;
const timelineQuery = `query($owner:String!,$repo:String!,$number:Int!,$since:DateTime!,$after:String){
 repository(owner:$owner,name:$repo){nameWithOwner issue(number:$number){number url timelineItems(first:100,since:$since,after:$after,
 itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT,ADDED_TO_PROJECT_V2_EVENT,REMOVED_FROM_PROJECT_V2_EVENT]){
 nodes{__typename ... on ProjectV2ItemStatusChangedEvent{id createdAt project{id}}
 ... on AddedToProjectV2Event{id createdAt project{id}} ... on RemovedFromProjectV2Event{id createdAt project{id}}}
 pageInfo{hasNextPage endCursor}}}}
}`;
const eventTypes = new Set(['ProjectV2ItemStatusChangedEvent', 'AddedToProjectV2Event', 'RemovedFromProjectV2Event']);

function originalBlock(delivery: GitHubDelivery, job: TicketJob, recheck: AttestedMetadataRecheck) {
    const { store } = delivery, card = job.stoppedCard, route = card?.route;
    if (!card || !route || card.id !== recheck.stop.episodeId || card.stop !== recheck.stop.episodeStop || card.stage !== 'lead-pr' ||
        card.repository !== store.project.repository || card.humanMoved) throw new Error('The original selected stopped card changed');
    const key = `stopped-card:${card.id}:block`, id = `harness:${job.id}:${key}`;
    const effect = store.getEffect(id);
    if (!effect || effect.id !== recheck.selection.blockEffect || !effect.dispatchedAt ||
        effect.operation !== 'github-project-status' || effect.authorization !== 'office-harness' || effect.attemptId !== job.id ||
        !isDeepStrictEqual(effect.work, { projectId: store.project.id, kind: 'delivery', id: job.id }) ||
        effect.target !== `${route.project}:${route.item}` || !isDeepStrictEqual(effect.expectedState, { key }) ||
        !isDeepStrictEqual(effect.payload, { project: route.project, item: route.item, field: route.field, option: route.block }) ||
        effect.receipt !== null || !['dispatching', 'uncertain', 'rejected'].includes(effect.status))
        throw new Error('The exact receiptless stopped-card Effect is required');
    if (store.db.prepare('SELECT 1 FROM effects WHERE id LIKE ? LIMIT 1').get(`${id}:retry-%`))
        throw new Error('Another stopped-card dispatch exists');
    assertFieldSettled(store, route, id);
    return { card, route, effect };
}

async function readBoundStatus(delivery: GitHubDelivery, job: TicketJob, route: NonNullable<NonNullable<TicketJob['stoppedCard']>['route']>) {
    const { store, execute } = delivery;
    await assertIssueOwner(store, execute, job);
    const field = await statusField(store, execute);
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) }]);
    if (field.projectId !== route.project || field.fieldId !== route.field || cards.length !== 1 || cards[0].id !== route.item ||
        field.options.filter(option => option.id === route.source && option.name.trim().toLowerCase() === 'in review').length !== 1 ||
        field.options.filter(option => option.id === route.block && option.name.trim().toLowerCase() === 'block').length !== 1)
        throw new Error('The original issue, active card, or Status options changed');
    return statusRevision(store, execute, route.item, route.field);
}

async function requireNoNewBoardEvents(delivery: GitHubDelivery, job: TicketJob, project: string, dispatched: number) {
    const { store, execute } = delivery, [owner, repo] = store.project.repository.split('/'), number = Number(job.key.slice(3));
    // Start one full second earlier to include the entire dispatch second even on an exclusive provider boundary.
    const since = new Date(Math.floor(dispatched / 1000) * 1000 - 1000).toISOString();
    const seen = new Set<string>(), cursors = new Set<string>();
    let after: string | undefined;
    for (let page = 0; page < 100; page++) {
        const result = await projectGraphql(store, execute, timelineQuery, { owner, repo, number, since, ...(after ? { after } : {}) });
        const item = result?.repository?.issue, history = item?.timelineItems;
        if (result?.repository?.nameWithOwner !== store.project.repository || item?.number !== number ||
            item.url !== `https://github.com/${store.project.repository}/issues/${number}` || !Array.isArray(history?.nodes) ||
            typeof history.pageInfo?.hasNextPage !== 'boolean') throw new Error('Complete native board timeline is required');
        for (const event of history.nodes) {
            if (!event?.id || seen.has(event.id) || !eventTypes.has(event.__typename) || !event.project?.id || !Number.isFinite(Date.parse(event.createdAt)))
                throw new Error('The board timeline contains an unverified event');
            seen.add(event.id);
            if (event.project.id === project) throw new Error('The board changed around or after the original Block attempt');
        }
        if (!history.pageInfo.hasNextPage) return;
        after = history.pageInfo.endCursor;
        if (!after || cursors.has(after)) throw new Error('Board timeline pagination did not advance');
        cursors.add(after);
    }
    throw new Error('Board timeline exceeds verification coverage');
}

export function isReleasedAttestedBlock(job: TicketJob, intent: EffectIntent): boolean {
    const recheck = currentAttestedRecheck(job), card = job.stoppedCard, proof = recheck?.releasedCard;
    return !!recheck && !!proof && card?.id === recheck.stop.episodeId && card.stop === recheck.stop.episodeStop && card.phase === 'released' &&
        card.route?.project === proof.project && card.route.item === proof.item && card.route.field === proof.field && card.route.source === proof.option &&
        intent.id === recheck.selection.blockEffect && intent.work.kind === 'delivery' && intent.work.id === job.id &&
        intent.attemptId === job.id && intent.authorization === 'office-harness' &&
        isDeepStrictEqual(intent.expectedState, { key: `stopped-card:${card.id}:block` }) &&
        intent.operation === 'github-project-status' && intent.status === 'rejected' && intent.notLandedAt === proof.settledAt &&
        intent.dispatchedAt === proof.dispatch && intent.receipt === null && intent.target === `${proof.project}:${proof.item}` &&
        isDeepStrictEqual(intent.payload, { project: proof.project, item: proof.item, field: proof.field, option: card.route?.block });
}

/** Reconcile and release the exact queued episode, or fail before any ordinary move can act on it. */
export async function releaseAttestedStoppedCard(delivery: GitHubDelivery, job: TicketJob, guard: () => void): Promise<boolean> {
    const recheck = currentAttestedRecheck(job);
    if (!recheck || job.stoppedCard?.id !== recheck.stop.episodeId) return false;
    const { store } = delivery;
    if (job.status !== 'queued' || job.stage !== 'lead-pr' || recheck.consumedBy) return true;
    const { card, route, effect } = originalBlock(delivery, job, recheck);
    const dispatched = Date.parse(effect.dispatchedAt);
    if (!(store.clock.now().getTime() - dispatched >= settledInterval) || card.phase !== 'pending')
        throw new Error('Waiting to read back the original Block attempt');
    guard();
    const before = await readBoundStatus(delivery, job, route);
    const [, changedAt] = before.revision ? JSON.parse(before.revision) as [string,string] : [];
    if (before.option !== route.source || !(Math.floor(Date.parse(changedAt ?? '') / 1000) < Math.floor(dispatched / 1000)))
        throw new Error('Original Block write is ambiguous; the Office will leave the card where it is');
    await requireNoNewBoardEvents(delivery, job, route.project, dispatched);
    const after = await readBoundStatus(delivery, job, route);
    store.transaction(() => {
        guard();
        if (job.status !== 'queued' || currentAttestedRecheck(job) !== recheck || !isDeepStrictEqual(originalBlock(delivery, job, recheck).effect, effect) ||
            !isDeepStrictEqual(before, after)) throw new Error('The original board read-back changed');
        if (effect.status === 'rejected') {
            const saved = recheck.releasedCard;
            if (!effect.notLandedAt || !saved || saved.dispatch !== effect.dispatchedAt || saved.settledAt !== effect.notLandedAt ||
                saved.item !== route.item || saved.field !== route.field || saved.project !== route.project ||
                saved.option !== route.source || saved.revision !== after.revision)
                throw new Error('The earlier Block settlement has no matching saved provider evidence');
        } else {
            new Effects(store).notLanded(effect.id, `Provider still shows the original Status revision, with no subsequent project events. Original response: ${effect.error}`);
            const settledAt = store.getEffect(effect.id)!.notLandedAt!;
            recheck.releasedCard = { project: route.project, item: route.item, field: route.field, option: route.source,
                revision: after.revision, dispatch: effect.dispatchedAt, settledAt };
        }
        card.phase = 'released';
        store.save();
    });
    return true;
}

export async function verifyAttestedReviewCard(delivery: GitHubDelivery, job: TicketJob): Promise<void> {
    const recheck = currentAttestedRecheck(job), proof = recheck?.releasedCard, route = job.stoppedCard?.route;
    if (!recheck || !proof || !route) throw new Error('The exact released issue-card revision is required');
    const original = delivery.store.getEffect(recheck.selection.blockEffect);
    if (!original || !isReleasedAttestedBlock(job, original)) throw new Error('The original Block read-back is unavailable');
    const live = await readBoundStatus(delivery, job, route);
    if (currentAttestedRecheck(job) !== recheck || live.option !== proof.option || live.revision !== proof.revision)
        throw new Error('The issue card changed since the Office released the stopped attempt');
}
