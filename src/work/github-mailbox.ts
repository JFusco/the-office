import { githubFailureMatchesProject, githubInventoryMatchesProject, type HarnessRequest, type OfficeSnapshot } from '../shared';

function verifiedRefresh(state: OfficeSnapshot, request: HarnessRequest, requests: HarnessRequest[]) {
    const binding = request.providerRefresh, receipt = request.observation;
    const time = Date.parse(receipt?.observedAt || '');
    return binding?.provider === 'github' && binding.project === state.project?.id && binding.repository === state.project.repository &&
        request.status === 'completed' && receipt?.outcome === 'fresh' && receipt.request === request.id && !!receipt.claim &&
        time >= Date.parse(request.requestedAt) && (!receipt.prior || time > Date.parse(receipt.prior)) &&
        requests.filter(row => row.id === request.id).length === 1;
}

/** Retain the receipt that settled the failure even when another inventory is still being checked. */
export function mailboxRefreshProof(state: OfficeSnapshot, requests: HarnessRequest[], now: number) {
    const since = Date.parse(state.intake.githubFailure?.since ?? state.intake.lastChecked);
    if (!state.intake.error || state.project?.provider !== 'github') return;
    for (let index = requests.length - 1; index >= 0; index--) {
        const request = requests[index];
        if (request.action !== 'refresh' || request.lane !== 'operations' || request.key || request.head) continue;
        const observed = Date.parse(request.observation?.observedAt || '');
        if ((!Number.isFinite(since) || observed > since) && observed <= now && verifiedRefresh(state, request, requests)) return request.id;
    }
}

/** A refresh can replace a mailbox failure without running the mailbox handler. */
export function pendingGitHubMailbox(state: OfficeSnapshot, now = Date.parse(state.serverTime)) {
    const { project, intake, github } = state;
    const failure = intake.githubFailure;
    if (project?.provider !== 'github' || !intake.error || !['blocked', 'working'].includes(intake.status) ||
        !githubFailureMatchesProject(state) || github?.error || github?.board?.error ||
        !githubMailboxFailureMatchesProject(state)) return false;
    const stamp = github?.observedAt;
    if (!stamp) return true;
    const observed = Date.parse(stamp);
    const since = Date.parse(failure?.since ?? intake.lastChecked);
    if (!Number.isFinite(observed) || observed > now || observed <= since) return true;
    if (!githubInventoryMatchesProject(state)) return true;
    const direct = github.directObservation;
    if (direct) return direct.project !== project.id || direct.repository !== project.repository || direct.observedAt !== stamp;

    const requests = state.coordination?.requests ?? [];
    if (mailboxRefreshProof(state, requests, now)) return false;
    const refreshes = requests.filter(row => row.action === 'refresh' && row.lane === 'operations' && !row.key && !row.head);
    const requestId = github.inventoryOrigin?.requestId;
    const refresh = refreshes.filter(row => requestId ? row.id === requestId : row.observation?.observedAt === stamp).at(-1);
    if (!refresh) {
        // New publications name their request. For older snapshots, preserve the historical fallback
        // only when no unfinished or unverified request could have published this inventory.
        return !!requestId || refreshes.some(row =>
            (row.status === 'working' || row.status === 'completed' && (!row.observation || row.observation.outcome === 'unknown')) &&
            observed >= Date.parse(row.requestedAt) && (!row.observation?.prior || observed > Date.parse(row.observation.prior)));
    }
    return refresh.observation?.observedAt !== stamp || !verifiedRefresh(state, refresh, requests);
}

export function githubMailboxFailureMatchesProject({ project, intake }: Pick<OfficeSnapshot, 'project' | 'intake'>) {
    const failure = intake.githubFailure;
    return !failure || project?.provider === 'github' && failure.project === project.id && failure.repository === project.repository;
}
