import { projectGraphql, type ProjectCard } from '../board/project-graphql';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { BoardUpdate } from '../../../src/shared';

const second = (at: string) => Math.floor(Date.parse(at) / 1000);

interface StatusEvent {
    __typename: string;
    id: string;
    createdAt: string;
    project?: { id: string };
    actor?: { login: string };
    wasAutomated: boolean;
    previousStatus: string;
    status: string;
}

export interface LaterBoardMove {
    author: string;
    from: string;
    to: string;
    dispatch: string;
    revision: string;
    event?: string;
    /** End of the original dispatch attempt in epoch milliseconds, if retained by the caller. */
    attemptEndedAt?: number;
}

/** The one Status transition in the provider's timeline must independently corroborate the lost response. */
export async function boardPreflightEvents(delivery: GitHubDelivery, card: ProjectCard,
    move: Pick<BoardUpdate, 'at' | 'project'>, stopAt: string, optionName: string, revision: string, later: LaterBoardMove[] = [], originalAuthor?: string,
    allowedOriginalLanes: ReadonlySet<string> = new Set(card.kind === 'Issue' ? ['ready', 'in review'] : ['ready', 'in review', 'backlog', ''])): Promise<string[]> {
    const { store, execute } = delivery;
    const [owner, name] = store.project.repository.split('/');
    const since = new Date(second(move.at) * 1000).toISOString();
    const from = second(move.at), through = second(stopAt);
    const [, updatedAt] = JSON.parse(revision) as [string, string];
    if (!(from <= second(updatedAt) && second(updatedAt) <= through))
        throw new Error('The original board Status revision changed outside the dispatch and stop interval');
    const subject = card.kind === 'Issue' ? 'issue' : 'pullRequest';
    const query = `query($owner:String!,$name:String!,$number:Int!,$since:DateTime!){
        viewer{login} repository(owner:$owner,name:$name){nameWithOwner ${subject}(number:$number){number
            timelineItems(first:100,since:$since,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){
                nodes{__typename ... on ProjectV2ItemStatusChangedEvent{id createdAt project{id} actor{login} wasAutomated previousStatus status}}
                pageInfo{hasNextPage}
            }
        }}
    }`;
    const data = await projectGraphql(store, execute, query, { owner, name, number: card.number, since });
    const item = data?.repository?.[subject], page = item?.timelineItems;
    if (data?.repository?.nameWithOwner !== store.project.repository || item?.number !== card.number ||
        !(originalAuthor || data?.viewer?.login) || page?.pageInfo?.hasNextPage !== false || !Array.isArray(page.nodes) ||
        page.nodes.some((event: StatusEvent) => event?.__typename !== 'ProjectV2ItemStatusChangedEvent' || !event.project?.id))
        throw new Error('Complete original board Status history is required');
    const moves: StatusEvent[] = page.nodes.filter((event: StatusEvent) => event.project?.id === move.project);
    const [event] = moves;
    const previous = typeof event?.previousStatus === 'string' ? event.previousStatus.trim().toLowerCase() : undefined;
    if (moves.length !== 1 + later.length || !event?.id || event.actor?.login !== (originalAuthor || data.viewer.login) || event.wasAutomated !== false ||
        !(second(updatedAt) <= second(event.createdAt) && second(event.createdAt) <= through) ||
        event.status !== optionName || previous === undefined || !allowedOriginalLanes.has(previous))
        throw new Error('Original board Status history does not corroborate this move or contains a later change');
    const seen = new Set([event.id]);
    let previousTime = second(event.createdAt);
    for (const [index, expected] of later.entries()) {
        const next = moves[index + 1];
        const dispatch = second(expected.dispatch), edited = second(JSON.parse(expected.revision)[1]), at = second(next.createdAt);
        const now = Math.floor(store.clock.now().getTime() / 1000);
        const end = expected.attemptEndedAt === undefined ? now : Math.min(now, Math.floor(expected.attemptEndedAt / 1000));
        if (!next.id || seen.has(next.id) || expected.event && expected.event !== next.id || !expected.author || next.actor?.login !== expected.author ||
            next.wasAutomated !== false || next.previousStatus !== expected.from || next.status !== expected.to ||
            !(previousTime <= dispatch && dispatch <= edited && edited <= at && at <= end))
            throw new Error('The issue Status history does not corroborate the Office Block and return');
        seen.add(next.id);
        previousTime = at;
    }
    return [...seen];
}

export async function boardPreflightEvent(delivery: GitHubDelivery, card: ProjectCard, move: Pick<BoardUpdate, 'at' | 'project'>,
    stopAt: string, optionName: string, revision: string) {
    const [event] = await boardPreflightEvents(delivery, card, move, stopAt, optionName, revision);
    return event;
}
