import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent } from '../../src/shared';
import { bindCheckpointPublisher, checkpointPublisher, checkpointRoutes } from '../github/identity/checkpoint-publisher';
import { parseGitHubApp, type GitHubAppConfig, type QualifyEntry } from '../github/identity/app-config';
import { privateIdentity } from '../github/identity/identity-runtime';
import { promoteRoute, revokeRoute, routeState } from '../github/identity/route-activation';
import { changeDigest } from '../github/identity/write-boundary';
import { checkTrialBinding, repairWriter } from './repair-activation';
import { trialAction, trialState, requireTrial } from './trial-proof';
import type { RepairAction } from './repair-action';
import type { TrialAccess } from './app-trial';

type Action = ReturnType<typeof trialAction>;

function unsent(row: Readonly<EffectIntent>) {
    return row.status === 'prepared' && row.dispatchedAt === '' && !row.verifiedAt && !row.notLandedAt &&
        !row.qualification && !row.activation && row.receipt === null;
}

/** The checkpoint's committed activations supply its entries across restarts. A pending entry exists only
 * while executing a single approved trial. A revoked route never selects a personal credential here. */
export function trialPolicy(access: TrialAccess) {
    const { store, issuer, dir } = access, project = store.project.id;
    const bot = structuredClone(access.bot);
    const config = parseGitHubApp(access.config, [store.project]);
    const repository = config?.repositories[project];
    requireTrial(config && repository && config.botId && issuer.forApp(config.appId) &&
        isDeepStrictEqual(bot, { appId: config.appId, installationId: config.installationId,
            botLogin: config.botLogin, botId: config.botId, repositoryId: repository.repositoryId }) &&
        !Object.keys(config.writes[project] ?? {}).length);
    const routes: GitHubAppConfig['writes'][string] = {};
    const runtime = bindCheckpointPublisher(store, dir, () => structuredClone({ ...config, writes: { [project]: routes } }), issuer);
    for (const operation of checkpointRoutes) {
        const state = routeState(store, operation);
        if (state.kind === 'active') routes[operation] = { mode: 'office-app', proofEffectIds: [state.activationId] };
    }
    const assert = (action: Action, mode: 'observe' | 'write' | 'recover') => {
        requireTrial(store === access.store && issuer === access.issuer && issuer.forApp(bot.appId) &&
            privateIdentity(store) === runtime && checkpointPublisher(store, action.route.operation) &&
            runtime.tokens() === issuer && isDeepStrictEqual(bot, access.bot) &&
            isDeepStrictEqual(config, parseGitHubApp(access.config, [store.project])));
        if (mode !== 'observe') requireTrial(access.owns() === true);
        if (mode === 'write') requireTrial(access.enabled() === true && !store.state.paused && !store.state.draining);
    };
    const hook = (action: Action) => {
        if (action.payload.kind !== 'push') return {};
        requireTrial(repository.pushHooks?.length === 1);
        return { pushHook: repository.pushHooks[0] };
    };
    const pending = (except = '') => store.db.prepare(
        "SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') AND id<>? LIMIT 1").get(except);
    function fresh(id: string, action: Action, write: boolean, beforeDigest?: string) {
        assert(action, write ? 'write' : 'observe');
        hook(action);
        const state = routeState(store, action.route.operation);
        requireTrial(state.kind === 'never-activated' || state.kind === 'revoked');
        const predecessor = state.kind === 'revoked' ? state.activationId : undefined;
        const prepared = store.getEffect(id);
        if (prepared) {
            requireTrial(unsent(prepared) && prepared.id === id && isDeepStrictEqual(prepared.payload, action.payload));
            saved(prepared);
            requireTrial(prepared.writer?.grant.kind === 'trial' && prepared.writer.grant.revokes === predecessor &&
                (!beforeDigest || prepared.writer.binding.beforeDigest === beforeDigest));
        }
        requireTrial(!pending(id));
        const duplicate = store.db.prepare(`SELECT 1 FROM effects WHERE json_extract(body, '$.dispatchedAt') <> '' AND
            (json_extract(body, '$.writer.binding.expectedDigest')=? OR
             (status='verified' AND json_extract(body, '$.writer.operation')=? AND
              json_extract(body, '$.writer.grant.kind')='trial' AND json_extract(body, '$.activation') IS NULL)) LIMIT 1`)
            .get(changeDigest({ ...action, id }), action.route.operation);
        requireTrial(!duplicate);
        return predecessor;
    }
    function saved(row: Readonly<EffectIntent>) {
        const action = trialAction(row.id, row.payload as RepairAction), grant = row.writer?.grant;
        assert(action, 'observe');
        requireTrial(grant?.kind === 'trial' && isDeepStrictEqual(row, store.getEffect(row.id)));
        checkTrialBinding(store, row, bot, action, grant.revokes ?? null);
        trialState(bot, row, action.payload, hook(action).pushHook);
        return action;
    }
    function read(id: string) {
        const row = store.getEffect(id);
        requireTrial(row && row.id === id);
        const action = saved(row);
        return { row, action };
    }
    function inspect(id: string) {
        const { row, action } = read(id);
        const operation = action.route.operation, state = routeState(store, operation);
        return { id, status: row.status, operation, activation: state.kind,
            activationId: 'activationId' in state ? state.activationId : null, receipt: row.receipt,
            qualification: row.status === 'verified' ? row.qualification : null };
    }
    function change(id: string, revoke: boolean) {
        const { row, action } = read(id), op = action.route.operation;
        const previous = routes[op];
        try {
            store.transaction(() => {
                assert(action, revoke ? 'recover' : 'write');
                requireTrial(isDeepStrictEqual(row, store.getEffect(id)));
                if (revoke && unsent(row)) {
                    requireTrial(!pending(id) && store.updateEffect(id, 'prepared', current => {
                        current.status = 'rejected';
                        current.error = 'Operator retired the prepared Office App trial before dispatch';
                    }));
                    return;
                }
                requireTrial(row.status === 'verified' && (revoke || !pending()));
                const entry = { mode: 'office-app' as const, proofEffectIds: [id] };
                if (!revoke) {
                    routes[op] = entry;
                    requireTrial(promoteRoute(store, config!, op, entry).ok);
                    // Revalidate the complete predecessor chain before committing the promotion.
                    repairWriter(store, bot, runtime.config()!, action, id);
                } else {
                    requireTrial(revokeRoute(store, config!, op, { mode: 'operator', revokes: id }).ok);
                    delete routes[op];
                }
            });
        } catch (error) {
            if (previous) routes[op] = previous;
            else delete routes[op];
            throw error;
        }
        return inspect(id);
    }
    async function designated<T>(action: Action, entry: QualifyEntry, work: () => Promise<T>) {
        const op = action.route.operation;
        requireTrial(!routes[op]);
        routes[op] = entry;
        try { return await work(); }
        finally { delete routes[op]; }
    }
    return { bot, store, issuer, assert, fresh, hook, saved, read, inspect, designated,
        promote: (id: string) => change(id, false), revoke: (id: string) => change(id, true) };
}
