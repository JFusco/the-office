import type { EffectWriter } from '../../../../src/contracts/write-identity';
import type { PickupBoardValue } from '../../../../src/shared';
import { projectGraphql, type Execute } from '../../board/project-graphql';
import type { Store } from '../../../store/store';
import { TRACKER_WRITE_WINDOW_MS, type TrackerEffects } from './dependabot-tracker-effects';
import { projectAutomationActor, trackerStatusEventFields } from './relinked-tracker-lane';

const query = `query DependabotTrackerTimeline($owner:String!,$name:String!,$issue:Int!,$since:DateTime!){
    repository(owner:$owner,name:$name){nameWithOwner issue(number:$issue){number url state
        assignees(first:100){nodes{login} pageInfo{hasNextPage}}
        projectItems(first:100,includeArchived:false){nodes{id createdAt isArchived project{id number url}
            fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId name field{... on ProjectV2SingleSelectField{id}}}}
        } pageInfo{hasNextPage}}
        timelineItems(first:100,since:$since,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){
            nodes{... on ProjectV2ItemStatusChangedEvent{${trackerStatusEventFields}}} pageInfo{hasNextPage}
        }
    }}
}`;

function completeNodes(connection: any): any[] | undefined {
    if (connection?.pageInfo?.hasNextPage === false && Array.isArray(connection.nodes) && connection.nodes.every((node: unknown) => !!node))
        return connection.nodes;
}

function writerMatches(actor: any, writer: EffectWriter): boolean {
    if (writer.principal === 'operator') return actor?.__typename === 'User' && actor.login === writer.login;
    return writer.principal === 'app' && Number.isSafeInteger(writer.botId) && writer.botId! > 0 &&
        actor?.__typename === 'Bot' && actor.databaseId === writer.botId;
}

/** One complete, bounded read from dispatch is needed to distinguish the predecessor from a competing earlier move. */
export async function dependabotTrackerTimeline(store: Store, execute: Execute, issue: number, owners: string[], card: PickupBoardValue, effect: TrackerEffects): Promise<boolean> {
    const board = store.project.githubProject;
    if (!board) return false;
    const repository = store.project.repository, [owner, name] = repository.split('/');
    const from = Math.floor(effect.dispatched / 1000) * 1000;
    // Include the dispatch second even when the provider interprets `since` as strictly after.
    const data = await projectGraphql(store, execute, query, { owner, name, issue, since: new Date(from - 1000).toISOString() });
    const observed = data?.repository?.issue;
    if (data?.repository?.nameWithOwner !== repository || observed?.number !== issue || observed.state !== 'OPEN' ||
        observed.url !== `https://github.com/${repository}/issues/${issue}`) return false;
    const assignees = completeNodes(observed.assignees)?.map(node => node.login).sort();
    if (JSON.stringify(assignees) !== JSON.stringify([...owners].sort())) return false;
    const items = completeNodes(observed.projectItems);
    if (!items || items.some(candidate => !candidate.id || !candidate.project?.id || !candidate.project.url)) return false;
    const matches = items.filter(candidate => candidate.project.id === card.project || candidate.project.url === board.url);
    const [item] = matches;
    if (matches.length !== 1 || item.id !== card.item || item.isArchived !== false || item.project.id !== card.project ||
        item.project.number !== board.number || item.project.url !== board.url) return false;
    const value = item.fieldValueByName;
    const updated = Date.parse(value?.updatedAt), added = Date.parse(item.createdAt);
    if (!value?.id || value.field?.id !== card.field || value.optionId !== card.option || value.name !== 'In progress' ||
        JSON.stringify([value.id, value.updatedAt]) !== card.revision || !(added <= from && from <= updated && updated <= effect.verified + TRACKER_WRITE_WINDOW_MS))
        return false;
    const history = completeNodes(observed.timelineItems);
    if (!history || history.some((event, i) => !event.id || !event.project?.id || typeof event.previousStatus !== 'string' ||
        typeof event.status !== 'string' || !Number.isFinite(Date.parse(event.createdAt)) ||
        i > 0 && Date.parse(history[i - 1].createdAt) > Date.parse(event.createdAt)) ||
        new Set(history.map(event => event.id)).size !== history.length) return false;
    const events = history.filter(event => Date.parse(event.createdAt) >= from);
    if (events.length < 2) return false;
    const [preceding, latest] = events.slice(-2);
    if ([preceding, latest].some(event => event.project.id !== card.project || event.project.owner?.login !== board.owner || event.project.number !== board.number) ||
        !['', 'Backlog', 'In progress'].includes(preceding.previousStatus) || preceding.status !== 'In review' || preceding.wasAutomated !== false ||
        !writerMatches(preceding.actor, effect.writer) || latest.previousStatus !== 'In review' || latest.status !== 'In progress' ||
        typeof latest.wasAutomated !== 'boolean' || !projectAutomationActor(latest.actor)) return false;
    if (events.slice(0, -2).some(event => event.project.id === card.project && [event.previousStatus, event.status].includes('In review'))) return false;
    return Date.parse(preceding.createdAt) <= effect.verified + 5_000 && Date.parse(latest.createdAt) <= effect.verified + TRACKER_WRITE_WINDOW_MS;
}
