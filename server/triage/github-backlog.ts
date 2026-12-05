import { createHash } from 'node:crypto';
import type { AssignedIssue, Coordination, GitHubBoard, TriageSettings } from '../../src/shared';
import type { Store } from '../store/store';

export function backlogIdentity(issue: AssignedIssue) {
    const card = issue.pickupBoard;
    if (!card || issue.pickupStatus !== 'Backlog') return;
    return createHash('sha256').update(JSON.stringify([issue.url, card.project, card.item, card.field, card.option, card.revision])).digest('hex');
}

function afterProviderCutoff(settings: TriageSettings, revision: string | undefined) {
    const cutoff = settings.githubCutoff?.time;
    return !!cutoff && !!revision &&
        Math.floor(Date.parse(JSON.parse(revision)[1]) / 1000) > Math.floor(Date.parse(cutoff) / 1000);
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
    const observed = Object.fromEntries(Object.entries(previous?.observed ?? {}).filter(([, row]) => row.lane === 'Backlog'));
    const current: NonNullable<typeof settings.github> = { observed, arrivals: { ...previous?.arrivals },
        departureAnchors: { ...previous?.departureAnchors }, consumed };
    for (const issue of issues) {
        const card = issue.pickupBoard;
        if (!card) continue;
        const placement = backlogIdentity(issue);
        current.observed[issue.key] = { item: card.item, lane: issue.pickupStatus || '', placement, revision: card.revision };
        delete current.arrivals[issue.key];
        delete current.departureAnchors![issue.key];
        if (!placement) continue;
        const before = previous?.observed[issue.key];
        const known = previous?.arrivals[issue.key] === placement;
        const afterCutoff = afterProviderCutoff(settings, card.revision);
        const sameBacklog = before?.item === card.item && before.lane === 'Backlog';
        // Pending placements need recorded provenance across polls and restarts.
        const anchor = known ? previous?.departureAnchors?.[issue.key] :
            !sameBacklog ? null : before.placement !== placement ? before.revision : undefined;
        const owned = state.jobs?.some(job => job.key === issue.key && job.status !== 'cancelled');
        if (owned) {
            const prior = consumed[issue.key] ??= [];
            if (!prior.includes(placement)) prior.push(placement);
        } else if (afterCutoff && anchor !== undefined && !consumed[issue.key]?.includes(placement)) {
            current.arrivals[issue.key] = placement;
            current.departureAnchors![issue.key] = anchor;
        }
    }
    store.transaction(() => { settings.github = current; });
}

export function currentBacklogArrival(state: Coordination, issue: AssignedIssue) {
    const settings = state.triage, placement = backlogIdentity(issue);
    const anchor = settings?.github?.departureAnchors?.[issue.key];
    if (settings?.enabled && placement && settings.github?.arrivals[issue.key] === placement && anchor !== undefined &&
        afterProviderCutoff(settings, issue.pickupBoard?.revision))
        return { placement, generation: settings.generation, assignee: settings.assignee, departureAnchor: anchor };
}
