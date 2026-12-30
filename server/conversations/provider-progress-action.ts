import { isDeepStrictEqual } from 'node:util';
import { githubCheckActivity } from '../../src/conversations/recheck';
import { officeTime } from '../../src/contracts/office-time';
import { actionMatchesProject, azureInventoryMatchesProject, azureReadMatchesProject, githubFailureMatchesProject, githubInventoryMatchesProject, type AzureBuild, type HumanAction, type OfficeSnapshot, type ProviderObservation } from '../../src/shared';
import { credentialFailure } from '../office/credential-failure';
import { PROJECT_BINDINGS } from '../office/projects';
import { sanitize } from '../office/security';
import { digest } from '../store/readback-evidence';
import { githubProgressAction, timeout } from './github-progress-action';
import { providerRefresh } from './provider-refresh';

const boardAccessAdvice = / Run gh auth refresh -h github\.com -s project in your terminal, then recheck Projects access in the Office account\.$/;
const missingScope = /\b(?:missing|requires?|insufficient)\b[^.\n]*\bscopes?\b|\bscopes?\b[^.\n]*\b(?:missing|required)\b/i;

const valid = (value: string | undefined, now: Date) => value && Date.parse(value) <= now.getTime() ? value : '';
const label = (stamp: string) => stamp ? 'Last successful check ' + officeTime(stamp, 'second') + '.' : 'No successful check is recorded.';
const newerThan = (stamp: string, known: string, since: string) =>
    (!known || Date.parse(stamp) > Date.parse(known)) && Date.parse(stamp) >= Date.parse(since);

type Timings = NonNullable<ProviderObservation['pendingTimings']>;

/** An omitted build stays pending until a complete read replaces it or verifies its own timeline. */
function pendingBuildTimings(prior: Timings, builds: AzureBuild[], inventoryAt: string, requestedAt: string, now: Date): Timings {
    const pending = prior.filter(({ buildId, observedAt, since }) => {
        if (!(Date.parse(requestedAt) >= Date.parse(since))) return true;
        const build = builds.find(row => row.id === buildId);
        const stamp = valid(build ? build.timingObservedAt : inventoryAt, now) || '';
        return !newerThan(stamp, observedAt, since);
    });
    for (const build of builds) {
        if (build.timingError && !pending.some(row => row.buildId === build.id))
            pending.push({ buildId: build.id, observedAt: valid(build.timingObservedAt, now) || '', since: now.toISOString() });
    }
    return pending;
}

/** A refresh can replace the builds while retaining the old deployment, or update PRs without the board. */
function observed(state: OfficeSnapshot, scope: ProviderObservation['scope']) {
    const project = state.project!;
    if (project.provider === 'github' ? !githubInventoryMatchesProject(state) : !azureInventoryMatchesProject(state)) return;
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
    if (provider === 'github' ? !githubFailureMatchesProject(state) : !azureReadMatchesProject(state)) return old;
    const active = old && (old.status !== 'resolved' || !old.observation) ? old : undefined;
    const saved = active?.observation;
    const check = providerRefresh(state, project, now);
    const request = check.request;
    const board = provider === 'github' && githubInventoryMatchesProject(state) && state.github?.board?.error;
    const builds = provider === 'azure' && azureInventoryMatchesProject(state) ? state.azure.builds : undefined;
    const failedBuild = builds?.find(build => build.timingError);
    const error = source?.error || board || failedBuild?.timingError || '';
    const errorScope = source?.error ? provider === 'azure' && source.error.startsWith('Running staging version not refreshed:') ? 'staging' : 'inventory'
        : board ? 'board' : failedBuild ? 'timing' : undefined;
    const priorTimings = saved?.pendingTimings ?? (saved?.scope === 'timing' && saved.buildId !== undefined
        ? [{ buildId: saved.buildId, observedAt: saved.observedAt, since: saved.since }] : []);
    const pendingTimings = Array.isArray(builds)
        ? pendingBuildTimings(priorTimings, builds, source?.observedAt ?? '', check.fresh && !error ? request?.requestedAt ?? '' : '', now)
        : priorTimings;
    // An inventory failure leaves the narrower evidence and its recovery requirement in place.
    const scope = errorScope === 'inventory' && saved ? saved.scope : errorScope ?? (pendingTimings.length ? 'timing' : saved?.scope) ?? 'inventory';
    const timing = scope === 'timing' ? pendingTimings[0] ?? priorTimings[0] : undefined;
    const buildId = timing?.buildId;
    const timingBuild = builds?.find(build => build.id === buildId);
    const subject = scope === 'staging' ? 'The running staging version' : scope === 'board' ? 'The GitHub project board' :
        scope === 'timing' ? 'Azure build timings' : provider === 'github' ? 'GitHub issues, pull requests and Actions' : 'Azure pull requests, builds and deployments';
    // A fully refreshed inventory can replace the saved build. Its timestamp never
    // certifies an older timeline when that build is still listed.
    const replaced = scope === 'timing' && buildId !== undefined && Array.isArray(builds) && !timingBuild && check.fresh && !error;
    const current = valid(scope === 'timing' && !replaced ? timingBuild?.timingObservedAt : observed(state, scope), now);
    const sameData = saved?.scope === scope && saved.buildId === buildId;
    const known = timing?.observedAt ?? (sameData ? saved.observedAt : '');
    const since = timing?.since || (sameData ? saved.since : !saved && active?.updatedAt) || now.toISOString();
    const newer = newerThan(current || '', known, since) &&
        (scope !== 'staging' || Date.parse(current) <= Date.parse(source?.observedAt || ''));
    const complete = !error && !pendingTimings.length && check.fresh && (check.direct || request && Date.parse(request.requestedAt) >= Date.parse(since)) &&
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

    const activity = githubCheckActivity(state);
    const queued = activity === 'queued' || request?.status === 'queued', working = activity === 'working' || source?.status === 'working';
    const quota = provider === 'github' && !!check.quotaUntil;
    const phase = working ? 'working' : queued ? 'queued' : quota ? 'quota' :
        check.outcome === 'failed' || check.outcome === 'partial' ||
        error && (!request || check.outcome === 'fresh' || check.directFailed) ? 'failed' : 'unknown';
    const login = (!state.it?.projectId || state.it.projectId === id) && state.it?.reports.at(-1)?.followUps.some(f =>
        f.owner === 'You' && (f.id === 'login:' + provider || f.id === 'login:' + provider + ':' + id));
    const credentials = credentialFailure.test(error) || provider === 'azure' && /Please run:?\s+['"]?az login|Before you can run Azure DevOps commands, you need to run the login command|AADSTS(?:700082|50173)\b/i.test(error);
    const needsYou = credentials && !login && !check.owner && request?.status !== 'working' && !['queued', 'working', 'quota'].includes(phase);
    const title = !error ? (phase === 'quota' ? 'GitHub checks are waiting for quota' : name + ' data is still unverified')
        : credentials ? needsYou ? 'Restore the ' + name + ' connection' : name + ' rejected the Office credentials'
        : errorScope === 'board' ? 'The GitHub project board could not be refreshed'
        : errorScope === 'timing' ? 'Azure build timings could not be refreshed'
        : errorScope === 'staging' ? (timeout.test(error) ? 'The Azure staging check timed out' : 'The Azure staging check failed')
        : provider === 'github' ? githubProgressAction(state.github!) : timeout.test(error) ? 'Azure timed out' : 'Azure data could not be refreshed';
    // An empty saved timestamp means no verified check for these data.
    const inventoryUnverified = scope === 'inventory' && check.unverifiedInventory;
    const stamp = sameData || timing ? known : inventoryUnverified ? check.verifiedPrior ?? '' :
        error || phase === 'quota' ? current : scope === 'inventory' ? check.prior : '';
    const observation: ProviderObservation = { project: id, provider, repository, scope, state: phase, observedAt: stamp, since, needsYou,
        ...(request && { requestId: request.id }), ...(check.owner && { owner: check.owner }),
        ...(check.directFailure && { directFailureId: check.directFailure }), ...(buildId !== undefined && { buildId }),
        ...(pendingTimings.length && { pendingTimings }) };
    const next = phase === 'working' ? 'A new check is in progress.' : phase === 'queued' ? 'A new check is queued.' :
        phase === 'quota' ? 'GitHub quota is on hold until ' + officeTime(check.quotaUntil, 'second') + '.' :
        needsYou ? 'Check the Office account and restore its credentials.' :
        phase === 'unknown' ? 'The latest check has no verified result.' :
        check.outcome === 'failed' || provider === 'azure' && check.directFailed ? 'The latest check failed.' : 'A successful check is still needed.';
    const nextAction = [next, check.owner && (check.owner === 'IT' ? 'Ellis' : check.owner) + ' owns the follow-up.',
        phase === 'failed' && check.scheduled && 'Next IT check ' + officeTime(check.scheduled, 'second') + '.'].filter(Boolean).join(' ');
    let diagnosis = error ? sanitize(error) : active && (!saved ? sanitize(active.detail) : active.detail.split('\n').slice(1).join('\n'));
    if (scope === 'board' && diagnosis && !credentials && !missingScope.test(diagnosis))
        diagnosis = diagnosis.replace(boardAccessAdvice, '');
    const detail = subject + (scope === 'board' || scope === 'staging' ? ' is' : ' are') + ' out of date. ' + label(stamp) +
        (diagnosis ? '\n' + diagnosis : '');
    // A blocked GitHub check can still be requested through the original action, without counting it as a decision.
    const canAsk = provider === 'github' && source?.status === 'blocked' && source.error && !check.owner && !login && !queued && !working && !quota && request?.status !== 'working';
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
