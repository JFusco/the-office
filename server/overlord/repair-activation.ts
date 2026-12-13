import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent } from '../../src/shared';
import type { EffectWriter, WriteActivation } from '../../src/contracts/write-identity';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { Store } from '../store/store';
import { bindingMatches, routeState, type RouteState } from '../github/identity/route-activation';
import { entryDigest, rollbackDigest } from '../github/identity/route-entry';
import { changeDigest } from '../github/identity/write-boundary';
import { resolveWrite, routeEntry } from '../github/identity/write-identity';
import { sharedPublishers } from '../github/identity/write-inventory';
import { checkpointPublisher, checkpointRoutes } from '../github/identity/checkpoint-publisher';
import { routeMutations } from '../github/identity/write-operations';
import type { GitHubAppConfig } from '../github/identity/app-config';
import { projectPolicy } from '../office/project-policy';
import { repairAction } from './repair-action';
import { trialState } from './trial-proof';

export interface Bot { appId: number; botId: number; botLogin: string; installationId: number; repositoryId: number }
type Action = ReturnType<typeof repairAction>;
const ids = (values: string[]) => values.length > 0 && values.every(v => typeof v === 'string' && /^[\w:.#@/+\-]{1,300}$/.test(v)) &&
    new Set(values).size === values.length;
function requireProof(value: unknown): asserts value {
    if (!value) throw Error('Missing or inconsistent Office App qualification');
}

function principal(store: Store, bot: Bot, action: Action) {
    const { botLogin: login, ...identity } = bot;
    return { principal: 'app' as const, projectId: store.project.id, repository: OFFICE_REPOSITORY,
        operation: action.route.operation, login, ...identity };
}

/** Never reuse another Store's trials. Rebuild the original entry, including its target, change and pre-state. */
export function checkTrialBinding(store: Store, proof: Readonly<EffectIntent>, bot: Bot, route: Action, predecessor: string | null) {
    const action = repairAction(proof.payload as Action['payload']);
    const beforeDigest = proof.writer?.binding.beforeDigest;
    requireProof(proof.work.projectId === store.project.id &&
        action.operation === route.operation && action.operation === proof.operation && action.target === proof.target &&
        isDeepStrictEqual(action.payload, proof.payload) && beforeDigest && /^[a-f0-9]{64}$/.test(beforeDigest));
    const binding = { adapter: proof.operation, target: proof.target, beforeDigest, expectedDigest: changeDigest(proof) };
    const revokes = predecessor ? { revokes: predecessor } : {};
    const digest = entryDigest({ mode: 'qualify', effectId: proof.id, installationId: bot.installationId,
        repositoryId: bot.repositoryId, ...binding, ...revokes });
    requireProof(isDeepStrictEqual(proof.writer, { ...principal(store, bot, route), binding,
        grant: { kind: 'trial', entryDigest: digest, ...revokes } }));
}

/** Inspection and dispatch must validate the same complete chain, including every original trial receipt. */
function verifiedActivation(store: Store, bot: Bot, config: GitHubAppConfig, action: Action,
    state: RouteState, checkpoint: boolean, historical?: EffectWriter) {
    const op = action.route.operation;
    requireProof(config.appId === bot.appId && config.botId === bot.botId && config.botLogin === bot.botLogin &&
        config.installationId === bot.installationId && config.repositories[store.project.id]?.repositoryId === bot.repositoryId &&
        config.repositories[store.project.id].repository === OFFICE_REPOSITORY);
    requireProof(state.kind === 'active' || state.kind === 'revoked');
    const seen = new Set<string>(), used = new Set<string>();
    let owner: string | null = state.activationId, found = false;
    const desired = historical?.grant.kind === 'activation' ? historical.grant.activationEffectId : state.activationId;
    while (owner) {
        requireProof(!seen.has(owner));
        seen.add(owner);
        const marker: WriteActivation | undefined = store.getEffect(owner)?.activation;
        requireProof(marker && marker.operation === op && marker.projectId === store.project.id &&
            bindingMatches(marker.binding, store, config, op) && ids(marker.proofEffectIds) &&
            marker.proofEffectIds[0] === owner && isDeepStrictEqual([...marker.proofEffectIds].sort(), marker.proofEffectIds) &&
            isDeepStrictEqual(marker.binding.adapters, [action.operation]) &&
            (marker.predecessor === null || typeof marker.predecessor === 'string' && marker.predecessor.length > 0) &&
            !!marker.revocation === (owner !== state.activationId || state.kind === 'revoked'));
        if (marker.revocation) requireProof(marker.revocation.entryDigest === rollbackDigest({ mode: 'operator', revokes: owner }, marker.binding));
        for (const key of marker.proofEffectIds) {
            const proof = store.getEffect(key);
            requireProof(proof && proof.id === key && !used.has(key) && (!!proof.activation === (key === owner)));
            used.add(key);
            checkTrialBinding(store, proof, bot, action, marker.predecessor);
            const actor = proof.qualification?.actor;
            requireProof(proof.status === 'verified' && proof.dispatchedAt && proof.verifiedAt &&
                actor?.login === bot.botLogin && actor.id === bot.botId && proof.qualification?.target === proof.target &&
                proof.qualification.record && proof.qualification.transition);
            if (checkpoint) {
                const hook = marker.revocation ? (proof.expectedState as { pushHook?: string } | null)?.pushHook :
                    config.repositories[store.project.id].pushHooks?.[0];
                trialState(bot, proof, proof.payload as Action['payload'], hook);
            }
        }
        if (owner === desired) found = true;
        owner = marker.predecessor;
    }
    requireProof(found && isDeepStrictEqual(routeMutations(op), [action.route.mutation]));
    const owners = store.db.prepare(`
        SELECT id FROM effects
        WHERE json_extract(body,'$.writer.principal')='app' AND json_extract(body,'$.writer.operation')=?
            AND json_extract(body,'$.writer.projectId')=? AND json_extract(body,'$.activation') IS NOT NULL
    `).all(op, store.project.id) as { id: string }[];
    requireProof(owners.length === seen.size && owners.every(({ id }) => seen.has(id)));
    return desired;
}

/** Reconstruct only the checkpoint's individually promoted routes, without installing a publisher or requesting credentials. */
export function activatedTrials(store: Store, bot: Bot, config: GitHubAppConfig) {
    const active = new Set<Action['payload']['kind']>();
    for (const op of checkpointRoutes) {
        try {
            const state = routeState(store, op);
            if (state.kind !== 'active') continue;
            const action = repairAction(state.effect.payload as Action['payload']);
            if (action.route.operation !== op || state.activationId !== state.effect.id ||
                !isDeepStrictEqual(state.effect.activation?.proofEffectIds, [state.activationId])) continue;
            verifiedActivation(store, bot, config, action, state, true);
            active.add(action.payload.kind);
        } catch { /* A damaged proof cannot confer authority. Diagnosis remains available. */ }
    }
    return active;
}

/** Historical read-back may follow a rollback. A fresh write requires the current, explicitly active grant. */
export function repairWriter(store: Store, bot: Bot, config: GitHubAppConfig, action: Action, id: string, historical?: EffectWriter): EffectWriter {
    const op = action.route.operation, state = routeState(store, op);
    const desired = verifiedActivation(store, bot, config, action, state, checkpointPublisher(store, op), historical);
    const binding = { adapter: action.operation, target: action.target, expectedDigest: changeDigest({ ...action, id }) };
    const writer: EffectWriter = { ...principal(store, bot, action), grant: { kind: 'activation', activationEffectId: desired }, binding };
    if (historical) requireProof(isDeepStrictEqual(historical, writer));
    else {
        const entry = routeEntry(store, config, op);
        requireProof(state.kind === 'active' && entry && entry !== 'operator' && entry.mode === 'office-app' && ids(entry.proofEffectIds) &&
            (checkpointPublisher(store, op) || !sharedPublishers(store.project, projectPolicy(store.project).handsOff, op).length));
        const decision = resolveWrite(store, config, { effectId: id, operation: op, binding }, { apply: false });
        requireProof(decision.kind === 'app' && isDeepStrictEqual(decision.grant, writer.grant));
    }
    return writer;
}
