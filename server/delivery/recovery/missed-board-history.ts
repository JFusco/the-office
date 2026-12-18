import { isDeepStrictEqual } from 'node:util';
import { projectGraphql, type ProjectCard } from '../board/project-graphql';
import { statusRevision } from '../stopped-card/status-revision';
import { assertFieldSettled } from '../stopped-card/board-write';
import { harnessParkedCard } from '../board/harness-parked-card';
import { digest } from '../../store/readback-evidence';
import { workKey, type BoardUpdate, type EffectIntent, type TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

type Event = { __typename: string; project?: { id: string }; id: string; createdAt: string; status: string;
    actor?: { login: string }; wasAutomated: boolean };

/** Correlate the surviving revision with the last verified move, including the harness's own parked PR. */
export async function previousBoardStatus(delivery: GitHubDelivery, job: TicketJob, move: BoardUpdate,
    card: ProjectCard, option: { name: string; id: string }) {
    const { store, execute } = delivery, { project, field } = move;
    const records = (job.boardUpdates || []).filter(u => u.item === card.id && u !== move).reverse();
    const confirmation = (u: BoardUpdate) => u.detail === `${u.target} already verified.` ||
        u.target === 'In review' && u.detail === 'In review lane already verified.';
    const matches = (u: BoardUpdate) => u.status === 'verified' && u.project === project && u.field === field &&
        u.head === move.head && u.option === option.id && u.target === option.name;
    const index = records.findIndex(u => !confirmation(u));
    const prior = records[index], notes = records.slice(0, index);
    if (!prior || !matches(prior) || !['lead-pr','draft','review'].includes(prior.stage) ||
        notes.some(u => !matches(u) || u.uncertainEffect || u.readBack) ||
        (card.kind === 'Issue' ? card.id !== move.item || option.name !== 'In review' :
            !harnessParkedCard(job, card, option.id, option.name)))
        throw Error('Original review or harness park is unavailable');
    assertFieldSettled(store, prior, move.uncertainEffect!, move);
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const rows = store.db.prepare("SELECT body FROM effects WHERE work_key=? AND status='verified' AND json_extract(body,'$.target')=?")
        .all(workKey(work), project + ':' + card.id) as { body: string }[];
    const candidates = rows.map(r => JSON.parse(r.body) as EffectIntent).filter(e =>
        e.operation === 'github-project-status' && e.authorization === 'office-harness' && e.attemptId === job.id &&
        isDeepStrictEqual(e.work, work) && e.writer?.repository === store.project.repository && !!e.writer.login &&
        e.id.startsWith('harness:' + job.id + ':') && e.id.endsWith(':lane:' + card.id) &&
        isDeepStrictEqual(e.expectedState, { key: e.id.slice(('harness:' + job.id + ':').length) }) &&
        isDeepStrictEqual(e.payload, { project, field, item: card.id, option: option.id, head: job.head }) &&
        isDeepStrictEqual(e.receipt, { item: card.id, option: option.id }) && Date.parse(prior.at) <= Date.parse(e.dispatchedAt));
    const [write] = candidates;
    if (candidates.length !== 1 || !(Date.parse(write.verifiedAt) < Date.parse(move.at)) ||
        notes.some(u => !(Date.parse(write.verifiedAt) <= Date.parse(u.at) && Date.parse(u.at) < Date.parse(move.at))))
        throw Error('Missing earlier board receipt');
    const { revision, option: current } = await statusRevision(store, execute, card.id, field);
    if (current !== option.id) throw Error('Previous Status no longer matches');
    const [owner, name] = store.project.repository.split('/');
    const subject = card.kind === 'Issue' ? 'issue' : 'pullRequest';
    const query = `query($owner:String!,$name:String!,$number:Int!,$since:DateTime!){
      repository(owner:$owner,name:$name){nameWithOwner ${subject}(number:$number){number
        timelineItems(first:100,since:$since,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT,ADDED_TO_PROJECT_V2_EVENT,REMOVED_FROM_PROJECT_V2_EVENT]){
          nodes{__typename ... on ProjectV2ItemStatusChangedEvent{id createdAt project{id} actor{login} wasAutomated status}}
          pageInfo{hasNextPage}
        }}}}`;
    const second = (at: string) => Math.floor(Date.parse(at) / 1000);
    const since = new Date((second(write.dispatchedAt) - 1) * 1000).toISOString();
    const data = await projectGraphql(store, execute, query, { owner, name, number: card.number, since });
    const item = data?.repository?.[subject], history = item?.timelineItems;
    const events: Event[] = history?.nodes, event = events?.[0];
    if (data?.repository?.nameWithOwner !== store.project.repository || item?.number !== card.number ||
        history?.pageInfo?.hasNextPage !== false || !Array.isArray(events) || events.length !== 1 ||
        event?.__typename !== 'ProjectV2ItemStatusChangedEvent' || typeof event.id !== 'string' || !event.id.trim() || event.project?.id !== project ||
        event.actor?.login !== write.writer?.login || event.wasAutomated !== false || event.status !== option.name ||
        !(second(write.dispatchedAt) <= second(JSON.parse(revision)[1]) && second(JSON.parse(revision)[1]) <= second(event.createdAt) &&
            second(event.createdAt) <= second(write.verifiedAt) && second(write.verifiedAt) < second(move.at)))
        throw Error('Status history is incomplete or changed after the verified move');
    return { card: { item: card.id, option: current, revision }, event: event.id, eventAt: event.createdAt, prior: digest(write) };
}
