import type { AssignedIssue } from '../../../src/shared';
import type { Store } from '../../store/store';
import { accessibilitySources } from '../../office/daily-checkpoint-route';
import { scannerAuthored, issueLines } from '../../maintenance/scanner-issue-evidence';
import { sourceMarker } from '../../maintenance/source-observation';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { restLogin } from '../../github/pr-observation-shape';
import { projectOwnerQuery } from '../../triage/github-cutoff';
import { boardStatusIdentity } from '../../github/issue-board-value';
import { projectGraphql, type Execute } from '../board/project-graphql';
import type { PromotionTarget } from './backlog-promotion-ledger';

const query = `query OfficeInitialBacklog($owner:String!,$name:String!,$issue:Int!,$login:String!,$board:Int!,$after:String){
    user(login:$login){login projectV2(number:$board){id number url fields(first:100){nodes{
        ... on ProjectV2SingleSelectField{id name options{id name}}
    } pageInfo{hasNextPage}}}}
    repository(owner:$owner,name:$name){nameWithOwner issue(number:$issue){id number url state body
        author{__typename login ... on Bot{databaseId}}
        assignees(first:100){nodes{login} pageInfo{hasNextPage}}
        closedByPullRequestsReferences(first:1,includeClosedPrs:false){totalCount}
        projectItems(first:100,includeArchived:false){nodes{id createdAt isArchived project{id url}
            fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId name field{... on ProjectV2SingleSelectField{id}}}}
        } pageInfo{hasNextPage}}
        timelineItems(first:100,after:$after,itemTypes:[ADDED_TO_PROJECT_V2_EVENT,REMOVED_FROM_PROJECT_V2_EVENT,PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){
            nodes{__typename
                ... on AddedToProjectV2Event{id createdAt project{id}}
                ... on RemovedFromProjectV2Event{id createdAt project{id}}
                ... on ProjectV2ItemStatusChangedEvent{id createdAt project{id} previousStatus status}
            } pageInfo{hasNextPage endCursor}
        }
    }}
}`;

const disqualifiedPlacements = new WeakMap<Store, Map<string, string>>();
const initialHistoryRequired = 'Project history does not prove an initial move into Backlog';

export async function initialBacklogStatus(store: Store, execute: Execute, issue: AssignedIssue) {
    const board = store.project.githubProject, observed = issue.pickupBoard;
    if (!board || !observed?.revision) throw new Error('The observed Backlog card has no exact Status revision');
    const repository = store.project.repository, [owner, name] = repository.split('/'), number = Number(issue.key.slice(3));
    const url = `https://github.com/${repository}/issues/${number}`;
    if (!Number.isSafeInteger(number) || number < 1 || issue.url !== url) throw new Error('The issue identity is incomplete');
    const placement = JSON.stringify([url, observed.project, observed.item, observed.field, observed.revision]);
    const disqualified = disqualifiedPlacements.get(store) ?? new Map<string, string>();
    const triage = store.state.coordination?.triage;
    if (!triage && disqualified.get(issue.key) === placement) throw new Error(initialHistoryRequired);
    const events = [], seen = new Set<string>(), cursors = new Set<string>();
    let after = '', previousTime = -Infinity, proof;
    do {
        const data = await projectGraphql(store, execute, query.replace('user(login:$login)', projectOwnerQuery(board.url, '$login')), { owner, name, issue: number, login: board.owner,
            board: board.number, ...(after ? { after } : {}) });
        const project = data?.user?.projectV2, remote = data?.repository?.issue;
        if (data?.user?.login !== board.owner || project?.id !== observed.project || project.number !== board.number || project.url !== board.url ||
            data?.repository?.nameWithOwner !== repository || !remote?.id || remote.number !== number || remote.url !== url || remote.state !== 'OPEN')
            throw new Error('The open issue or configured board changed');
        if (!triage && remote.closedByPullRequestsReferences?.totalCount !== 0) throw new Error('A closing pull request exists or its coverage is incomplete');
        const scanner = { ...remote, node_id: remote.id, user: { login: remote.author ? restLogin(remote.author, 'Issue') : undefined, id: remote.author?.databaseId } };
        const markers = issueLines(scanner).filter(line => sourceMarker.test(line));
        if (accessibilitySources(store.project) && scannerAuthored(scanner) && markers.length) {
            const released = triage && markers.length === 1 && store.state.maintenance?.runs.some(run => {
                const receipt = run.sourceTriageReleases?.[issue.key];
                return !run.retirement && !!receipt && receipt.node === remote.id && receipt.marker === markers[0] && receipt.card === observed.item;
            });
            if (!released) throw new Error('The Accessibility scanner owns the source handoff');
        }
        const identity = Array.isArray(project.fields?.nodes) ? boardStatusIdentity(project) : undefined;
        const from = identity?.options.find(option => option.name === 'Backlog'), ready = identity?.options.find(option => option.name === 'Ready');
        const items = remote.projectItems, owners = remote.assignees;
        if (items?.pageInfo?.hasNextPage !== false || !Array.isArray(items.nodes) || items.nodes.some((item: any) => !item?.project?.id || !item.project.url) ||
            owners?.pageInfo?.hasNextPage !== false) throw new Error('The current project membership or assignment read is incomplete');
        const humans = issueAssignees(owners.nodes);
        if (!humans || !humans.length && owners.nodes.length) throw new Error('The issue has no usable human assignment');
        const cards = items.nodes.filter((item: any) => item.project.id === observed.project || item.project.url === board.url);
        const [card] = cards, value = card?.fieldValueByName, added = Date.parse(card?.createdAt);
        if (cards.length !== 1 || card.id !== observed.item || card.isArchived !== false ||
            card.project.id !== observed.project || card.project.url !== board.url || !Number.isFinite(added) ||
            !identity || !ready?.id || !from?.id || from.id !== observed.option || identity.field !== observed.field ||
            value?.field?.id !== observed.field || value.optionId !== from.id || value.name !== 'Backlog' || !value.id ||
            !Number.isFinite(Date.parse(value.updatedAt)) || JSON.stringify([value.id, value.updatedAt]) !== observed.revision)
            throw new Error('The active card, Backlog revision or Ready option changed');
        const target: PromotionTarget = { project: observed.project, item: observed.item, field: observed.field,
            option: ready.id, beforeRevision: observed.revision };
        const current = { target, source: observed.option, issueId: remote.id as string, owners: humans, added };
        if (proof && JSON.stringify(proof) !== JSON.stringify(current)) throw new Error('The issue changed while reading Status history');
        proof = current;
        const timeline = remote.timelineItems;
        if (!Array.isArray(timeline?.nodes) || typeof timeline.pageInfo?.hasNextPage !== 'boolean') throw new Error('The project history is incomplete');
        for (const event of timeline.nodes) {
            const at = Date.parse(event?.createdAt);
            if (!event?.id || seen.has(event.id) || !event.project?.id || !Number.isFinite(at) || at < previousTime)
                throw new Error('The project history has ambiguous identity or order');
            seen.add(event.id);
            previousTime = at;
            if (event.project.id === observed.project) events.push(event);
        }
        after = timeline.pageInfo.hasNextPage ? timeline.pageInfo.endCursor : '';
        if (timeline.pageInfo.hasNextPage && (typeof after !== 'string' || !after || cursors.has(after))) throw new Error('Project history pagination did not advance');
        cursors.add(after);
    } while (after);
    if (triage) {
        const revisionTime = Date.parse(JSON.parse(observed.revision)[1]);
        const recent = [...events].reverse();
        const membership = recent.find(event => event.__typename === 'AddedToProjectV2Event' || event.__typename === 'RemovedFromProjectV2Event');
        const change = recent.find(event => event.__typename === 'ProjectV2ItemStatusChangedEvent');
        const changedAt = Date.parse(change?.createdAt);
        // GitHub can append the transition a few seconds after writing the field value.
        // The five-second upper bound only pairs that event with the observed revision.
        if (!proof || membership?.__typename !== 'AddedToProjectV2Event' || !change || change.status !== 'Backlog' ||
            recent.indexOf(change) >= recent.indexOf(membership) || change.previousStatus === 'Backlog' ||
            changedAt < Math.max(proof.added, Date.parse(membership.createdAt), Math.floor(revisionTime / 1000) * 1000) ||
            changedAt > revisionTime + 5_000)
            throw new Error('Project history does not prove entry into the observed Backlog placement');
        const anchor = triage.github?.departureAnchors?.[issue.key];
        if (anchor) {
            const earlier = Date.parse(JSON.parse(anchor)[1]);
            const departure = recent.slice(recent.indexOf(change) + 1, recent.indexOf(membership)).find(event =>
                event.__typename === 'ProjectV2ItemStatusChangedEvent' && event.previousStatus === 'Backlog' &&
                typeof event.status === 'string' && !!event.status && event.status !== 'Backlog' &&
                Date.parse(event.createdAt) > earlier + 1000);
            if (!departure) throw new Error('Project history does not prove a fresh departure and return to Backlog');
        }
        return { ...proof, events: [membership.id as string, change.id as string] };
    }
    // Cache only positive evidence of a later move or membership change in a complete history.
    const additions = events.filter(event => event.__typename === 'AddedToProjectV2Event');
    const changes = events.filter(event => event.__typename === 'ProjectV2ItemStatusChangedEvent');
    if (additions.length > 1 || changes.length > 1 || changes.some(event => typeof event.previousStatus === 'string' && event.previousStatus !== '') ||
        events.some(event => event.__typename === 'RemovedFromProjectV2Event')) {
        disqualified.set(issue.key, placement);
        disqualifiedPlacements.set(store, disqualified);
    }
    const [add, status] = events;
    if (!proof || events.length !== 2 || add.__typename !== 'AddedToProjectV2Event' ||
        status.__typename !== 'ProjectV2ItemStatusChangedEvent' || status.previousStatus !== '' || status.status !== 'Backlog' ||
        Date.parse(status.createdAt) < proof.added) throw new Error(initialHistoryRequired);
    return { ...proof, events: [add.id as string, status.id as string] };
}
