import { isDeepStrictEqual } from 'node:util';
import { officeTime } from '../../src/contracts/office-time';
import { actionMatchesProject, type HumanAction, type OfficeSnapshot, type ProviderObservation } from '../../src/shared';
import { credentialFailure } from '../office/credential-failure';
import { PROJECT_BINDINGS } from '../office/projects';
import { sanitize } from '../office/security';
import { digest } from '../store/readback-evidence';
import { githubProgressAction, timeout } from './github-progress-action';
import { providerRefresh } from './provider-refresh';

const valid = (value: string | undefined, now: Date) => value && Date.parse(value) <= now.getTime() ? value : '';
const label = (stamp: string) => stamp ? 'Last successful check ' + officeTime(stamp, 'second') + '.' : 'No successful check is recorded.';

/** A refresh can replace the builds while retaining the old deployment, or update PRs without the board. */
function observed(state: OfficeSnapshot, scope: ProviderObservation['scope']) {
    const project = state.project!;
    if (scope === 'board') return state.github?.board?.observedAt;
    if (scope !== 'staging') return state[project.provider]?.observedAt;
    const environment = PROJECT_BINDINGS.get(project.id)?.azure.deployment.environment;
    return state.azure.deployed.find(d => d.environment === environment)?.observedAt;
}

/** A single item owns both the stale data and the team handoff. No request is created or retried here. */
export function providerProgressAction(state: OfficeSnapshot, now: Date, old?: HumanAction): HumanAction | undefined {
    const project = state.project;
    if (!project) return;
    const { provider, repository, id } = project, source = state[provider];
    const name = provider === 'github' ? 'GitHub' : 'Azure';
    if (old && !actionMatchesProject(old, project)) old = undefined;
    const active = old && (old.status !== 'resolved' || !old.observation) ? old : undefined;
    const saved = active?.observation;
    const check = providerRefresh(state, project, now);
    const request = check.request;
    const board = provider === 'github' && state.github?.board?.error;
    const builds = provider === 'azure' ? state.azure?.builds : undefined;
    const retainedBuild = builds?.find(build => build.id === saved?.buildId);
    const failedBuild = retainedBuild?.timingError ? retainedBuild : builds?.find(build => build.timingError);
    const error = source?.error || board || failedBuild?.timingError || '';
    const errorScope = source?.error ? provider === 'azure' && source.error.startsWith('Running staging version not refreshed:') ? 'staging' : 'inventory'
        : board ? 'board' : failedBuild ? 'timing' : undefined;
    // An inventory failure leaves the narrower evidence and its recovery requirement in place.
    const scope = errorScope === 'inventory' && saved ? saved.scope : errorScope ?? saved?.scope ?? 'inventory';
    const timingBuild = scope === 'timing' ? (errorScope === 'timing' ? failedBuild : retainedBuild) : undefined;
    const buildId = timingBuild?.id ?? (scope === 'timing' ? saved?.buildId : undefined);
    const subject = scope === 'staging' ? 'The running staging version' : scope === 'board' ? 'The GitHub project board' :
        scope === 'timing' ? 'Azure build timings' : provider === 'github' ? 'GitHub issues, pull requests and Actions' : 'Azure pull requests, builds and deployments';
    // A fully refreshed inventory can replace the saved build. Its timestamp never
    // certifies an older timeline when that build is still listed.
    const replaced = scope === 'timing' && buildId !== undefined && Array.isArray(builds) && !timingBuild && check.fresh && !error;
    const current = valid(scope === 'timing' && !replaced ? timingBuild?.timingObservedAt : observed(state, scope), now);
    const sameData = saved?.scope === scope && saved.buildId === buildId;
    const known = sameData ? saved.observedAt : '';
    const since = (sameData ? saved.since : !saved && active?.updatedAt) || now.toISOString();
    const newer = (!known || Date.parse(current) > Date.parse(known)) && Date.parse(current) >= Date.parse(since) &&
        (scope !== 'staging' || Date.parse(current) <= Date.parse(source?.observedAt || ''));
    const complete = !error && check.fresh && (check.direct || request && Date.parse(request.requestedAt) >= Date.parse(since)) &&
        newer && (scope === 'timing' || !request || check.direct || Date.parse(current) >= Date.parse(request.requestedAt));
    if (active && complete) {
        return { ...active, status: 'resolved', updatedAt: now.toISOString(),
            title: name + ' data refreshed', nextAction: label(current),
            detail: 'The Office verified a new check for ' + project.name + '.\n' + active.detail,
            observation: { project: id, provider, repository, scope: replaced ? 'inventory' : scope, state: 'fresh', observedAt: current, since, needsYou: false,
                ...(!replaced && buildId !== undefined && { buildId }) } };
    }
    const failed = !check.direct && ['failed', 'partial', 'deferred'].includes(check.outcome);
    if (!active && !error && !failed) return old;

    const queued = request?.status === 'queued', working = source?.status === 'working';
    const quota = provider === 'github' && !!check.quotaUntil;
    const phase = working ? 'working' : queued ? 'queued' : quota ? 'quota' :
        check.outcome === 'failed' || check.outcome === 'partial' ||
        error && (!request || check.outcome === 'fresh' || check.directFailure) ? 'failed' : 'unknown';
    const login = (!state.it?.projectId || state.it.projectId === id) && state.it?.reports.at(-1)?.followUps.some(f =>
        f.owner === 'You' && (f.id === 'login:' + provider || f.id === 'login:' + provider + ':' + id));
    const credentials = credentialFailure.test(error) || provider === 'azure' && /Please run ['"]?az login|Before you can run Azure DevOps commands, you need to run the login command|AADSTS(?:700082|50173)\b/i.test(error);
    const needsYou = credentials && !login && !check.owner && request?.status !== 'working' && !['queued', 'working', 'quota'].includes(phase);
    const title = !error ? (phase === 'quota' ? 'GitHub checks are waiting for quota' : name + ' data is still unverified')
        : credentials ? needsYou ? 'Restore the ' + name + ' connection' : name + ' rejected the Office credentials'
        : errorScope === 'board' ? 'The GitHub project board could not be refreshed'
        : errorScope === 'timing' ? 'Azure build timings could not be refreshed'
        : errorScope === 'staging' ? (timeout.test(error) ? 'The Azure staging check timed out' : 'The Azure staging check failed')
        : provider === 'github' ? githubProgressAction(state.github!) : timeout.test(error) ? 'Azure timed out' : 'Azure data could not be refreshed';
    const stamp = known || (error || phase === 'quota' ? current : scope === 'inventory' ? check.prior : '');
    const observation: ProviderObservation = { project: id, provider, repository, scope, state: phase, observedAt: stamp, since, needsYou,
        ...(request && { requestId: request.id }), ...(check.owner && { owner: check.owner }),
        ...(check.directFailure && { directFailureId: check.directFailure }), ...(buildId !== undefined && { buildId }) };
    const next = phase === 'working' ? 'A new check is in progress.' : phase === 'queued' ? 'A new check is queued.' :
        phase === 'quota' ? 'GitHub quota is on hold until ' + officeTime(check.quotaUntil, 'second') + '.' :
        needsYou ? 'Check the Office account and restore its credentials.' :
        phase === 'unknown' ? 'The latest check has no verified result.' :
        check.outcome === 'failed' ? 'The latest check failed.' : 'A successful check is still needed.';
    const nextAction = [next, check.owner && (check.owner === 'IT' ? 'Ellis' : check.owner) + ' owns the follow-up.',
        phase === 'failed' && check.scheduled && 'Next IT check ' + officeTime(check.scheduled, 'second') + '.'].filter(Boolean).join(' ');
    const diagnosis = error ? sanitize(error) : active && (!saved ? sanitize(active.detail) : active.detail.split('\n').slice(1).join('\n'));
    const detail = subject + (scope === 'board' || scope === 'staging' ? ' is' : ' are') + ' out of date. ' + label(stamp) +
        (diagnosis ? '\n' + diagnosis : '');
    // A blocked GitHub check can still be requested through the original action, without counting it as a decision.
    const canAsk = provider === 'github' && source?.status === 'blocked' && source.error && !check.owner && !login && !queued && !quota && request?.status !== 'working';
    const item: HumanAction = { id: provider, role: 'pm', ticket: '', url: '', title, detail, nextAction, observation,
        status: needsYou || canAsk ? 'open' : 'watching', createdAt: old?.createdAt || now.toISOString(), updatedAt: old?.updatedAt || now.toISOString() };
    if (old && isDeepStrictEqual({ ...item, projectedRevision: undefined }, { ...old, projectedRevision: undefined })) return old;
    if (error || saved || request) item.updatedAt = now.toISOString();
    // A displayed check and its admission can be separate reads before any save. Bind to the failed attempt, not the render time.
    if (provider === 'github' && item.status === 'open') {
        const { since: _since, ...identity } = observation;
        item.projectedRevision = { updatedAt: item.updatedAt,
            value: digest([old?.status, old?.updatedAt, identity, title, detail, nextAction, request?.observation?.claim]) };
    }
    return item;
}
