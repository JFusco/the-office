import { githubFailureMatchesProject, type OfficeSnapshot } from '../shared';

/** A refresh can replace a mailbox failure without running the mailbox handler. */
export function pendingGitHubMailbox(state: OfficeSnapshot, now = Date.parse(state.serverTime)) {
    const { project, intake, github } = state;
    const failure = intake.githubFailure;
    if (project?.provider !== 'github' || !intake.error || !['blocked', 'working'].includes(intake.status) ||
        !githubFailureMatchesProject(state) || github?.error || github?.board?.error ||
        failure && (failure.project !== project.id || failure.repository !== project.repository)) return false;
    const stamp = github?.observedAt;
    if (!stamp) return true;
    const observed = Date.parse(stamp);
    const since = Date.parse(failure?.since || intake.lastChecked);
    if (!Number.isFinite(observed) || observed > now || observed < since) return true;
    const direct = github.directObservation;
    if (direct) return direct.project !== project.id || direct.repository !== project.repository || direct.observedAt !== stamp;
    // A newer queued check does not invalidate the last completed observation.
    const requests = state.coordination?.requests ?? [];
    const refresh = requests.filter(row => row.action === 'refresh' && row.lane === 'operations' &&
        !row.key && !row.head && row.providerRefresh && row.observation?.observedAt === stamp).at(-1);
    if (!refresh) return false;
    const binding = refresh.providerRefresh!;
    return binding.project !== project.id || binding.provider !== 'github' || binding.repository !== project.repository ||
        requests.filter(row => row.id === refresh.id).length !== 1 || refresh.status !== 'completed' ||
        refresh.observation?.outcome !== 'fresh' || refresh.observation.request !== refresh.id ||
        !refresh.observation.claim || !(observed >= Date.parse(refresh.requestedAt)) ||
        !!refresh.observation.prior && !(observed > Date.parse(refresh.observation.prior));
}
