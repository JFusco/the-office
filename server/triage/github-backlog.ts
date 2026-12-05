import { createHash } from 'node:crypto';
import type { AssignedIssue, Coordination, GitHubBoard } from '../../src/shared';
import type { Store } from '../store/store';

export function backlogIdentity(issue: AssignedIssue) {
    const card = issue.pickupBoard;
    if (!card || issue.pickupStatus !== 'Backlog') return;
    return createHash('sha256').update(JSON.stringify([issue.url, card.project, card.item, card.field, card.option, card.revision])).digest('hex');
}

export function observeBacklog(store: Store, state: Coordination, board: GitHubBoard, issues: AssignedIssue[], generation: number) {
    const settings = state.triage;
    if (!settings?.enabled || settings.generation !== generation) return;
    if (board.error || board.url !== store.project.githubProject?.url || !board.lanes.includes('Backlog') || !board.lanes.includes('Ready') ||
        board.items.some(card => card.repository === store.project.repository && card.state === 'OPEN' && card.status === 'Backlog' && !card.pickupBoard))
        throw new Error('GitHub triage cannot verify the configured board and Backlog revisions');

    const previous = settings.github, cutoff = settings.githubCutoff;
    if (cutoff && (board.projectId !== cutoff.project || board.items.some(card => card.pickupBoard && card.pickupBoard.project !== cutoff.project)))
        throw new Error('GitHub triage saw a different project node after establishing its baseline');
    const consumed = structuredClone(previous?.consumed ?? {});
    const current: NonNullable<typeof settings.github> = { observed: {}, arrivals: {}, departureAnchors: {}, consumed };
    for (const issue of issues) {
        const card = issue.pickupBoard;
        if (!card) continue;
        const placement = backlogIdentity(issue);
        current.observed[issue.key] = { item: card.item, lane: issue.pickupStatus || '', placement, revision: card.revision };
        if (!placement) continue;
        const before = previous?.observed[issue.key];
        const known = previous?.arrivals[issue.key] === placement;
        const afterCutoff = !!cutoff && Math.floor(Date.parse(JSON.parse(card.revision)[1]) / 1000) > Math.floor(Date.parse(cutoff.time) / 1000);
        const sameBacklog = before?.item === card.item && before.lane === 'Backlog';
        const entered = afterCutoff && (!sameBacklog || !!before.revision && before.placement !== placement);
        const anchor = known ? previous?.departureAnchors?.[issue.key] : sameBacklog ? before.revision : undefined;
        const owned = state.jobs?.some(job => job.key === issue.key && job.status !== 'cancelled');
        if (owned) {
            const prior = consumed[issue.key] ??= [];
            if (!prior.includes(placement)) prior.push(placement);
        } else if ((known || entered) && !consumed[issue.key]?.includes(placement)) {
            current.arrivals[issue.key] = placement;
            if (anchor) current.departureAnchors![issue.key] = anchor;
        }
    }
    store.transaction(() => { settings.github = current; });
}

export function currentBacklogArrival(state: Coordination, issue: AssignedIssue) {
    const settings = state.triage, placement = backlogIdentity(issue);
    if (settings?.enabled && placement && settings.github?.arrivals[issue.key] === placement)
        return { placement, generation: settings.generation, assignee: settings.assignee, departureAnchor: settings.github.departureAnchors?.[issue.key] };
}
