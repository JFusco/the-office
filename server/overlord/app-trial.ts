import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent } from '../../src/shared';
import type { Store } from '../store/store';
import type { EffectReadback } from '../store/effects';
import type { GitHubAppConfig } from '../github/identity/app-config';
import type { InstallationTokens } from '../github/identity/installation-token';
import { canonicalDigest } from '../github/identity/route-entry';
import { executeGitHubWrite, reconcileGitHubWrite, changeDigest } from '../github/identity/write-boundary';
import type { RepairAction } from './repair-action';
import type { Bot } from './repair-activation';
import { trialPolicy } from './trial-policy';
import { requireTrial, trialAction, trialAuthorization, trialBefore, trialReadback, trialReceipt } from './trial-proof';

export interface TrialProvider {
    preState(action: RepairAction): Promise<unknown>;
    credentialCheck(action: RepairAction): Promise<void>;
    dispatch(action: RepairAction): Promise<unknown>;
    readBack(action: RepairAction, original: Readonly<EffectIntent>): Promise<EffectReadback<unknown>>;
}
export interface TrialAccess {
    store: Store; dir: string; bot: Bot; config: GitHubAppConfig; issuer: InstallationTokens;
    owns(): boolean;
    enabled(): boolean;
}

// Provider errors can contain command arguments or credential diagnostics. Keep them out of saved Effects.
async function checked<T>(run: () => Promise<T>): Promise<T> {
    try { return await run(); }
    catch { throw Error('Office trial provider evidence unavailable'); }
}

/** One approved action, one durable intent. A second invocation must use the explicit read-only recovery path. */
export function appTrial(access: TrialAccess, provider: TrialProvider) {
    const policy = trialPolicy(access);
    const { store, bot, issuer, inspect, promote, revoke } = policy;
    const before = async (action: RepairAction) =>
        trialBefore(bot, action, await checked(() => provider.preState(structuredClone(action))));
    async function preview(id: string, input: RepairAction) {
        const action = trialAction(id, input), predecessor = policy.fresh(id, action, false);
        const beforeDigest = canonicalDigest(await before(action.payload));
        requireTrial(policy.fresh(id, action, false, beforeDigest) === predecessor);
        return { beforeDigest, expectedDigest: changeDigest({ id, ...action }), target: action.target,
            operation: action.route.operation, ...(predecessor ? { revokes: predecessor } : {}) };
    }
    async function verify(row: Readonly<EffectIntent>) {
        const action = policy.saved(row);
        policy.assert(action, 'recover');
        requireTrial(row.dispatchedAt && (row.status === 'uncertain' || row.status === 'dispatching'));
        const answer = await checked(() => provider.readBack(structuredClone(action.payload), structuredClone(row)));
        policy.assert(action, 'recover');
        requireTrial(isDeepStrictEqual(store.getEffect(row.id), row));
        return trialReadback(bot, row, action.payload, answer, store.clock.now());
    }
    async function reconcile(id: string) {
        const { row, action } = policy.read(id);
        policy.assert(action, 'recover');
        if (row.status !== 'verified') {
            requireTrial(row.dispatchedAt && await reconcileGitHubWrite(store, id, verify, {
                issuer, original: row, checkpointTrial: true, authenticate: original => {
                    policy.assert(action, 'recover');
                    policy.saved(original);
                },
            }));
        }
        return inspect(id);
    }
    async function qualify(id: string, input: RepairAction, beforeDigest: string, revokes?: string) {
        const action = trialAction(id, input);
        const { operation, target, payload } = action;
        const { installationId, repositoryId } = bot;
        const admit = (row?: Readonly<EffectIntent>) => {
            requireTrial(policy.fresh(id, action, true, beforeDigest) === revokes);
            if (row) {
                requireTrial(row.id === id && row.status === 'prepared' && !row.dispatchedAt &&
                    row.writer?.binding.beforeDigest === beforeDigest && isDeepStrictEqual(row.payload, payload));
                policy.saved(row);
            }
        };
        admit();
        requireTrial(/^[0-9a-f]{64}$/.test(beforeDigest));
        const entry = { mode: 'qualify' as const, effectId: id, installationId, repositoryId, adapter: operation,
            target, beforeDigest, expectedDigest: changeDigest({ id, ...action }), ...(revokes ? { revokes } : {}) };
        const initial = await before(payload);
        requireTrial(canonicalDigest(initial) === beforeDigest);
        admit();
        await policy.designated(action, entry, async () => {
            await executeGitHubWrite(store, {
                id, operation, target, payload, authorization: trialAuthorization, attemptId: id,
                work: { projectId: store.project.id, kind: 'reconciliation', id },
                expectedState: { before: initial, ...policy.hook(action) },
                admit: () => admit(),
                preflight: async () => admit(store.getEffect(id)),
                claim: row => {
                    try { admit(row); }
                    catch { return 'The trial authority changed before dispatch'; }
                },
                dispatch: async () => trialReceipt(payload, await checked(() => provider.dispatch(structuredClone(payload)))),
                verify: async receipt => {
                    const row = store.getEffect(id);
                    requireTrial(row && isDeepStrictEqual(receipt, row.receipt));
                    return verify(row);
                },
            }, {
                trial: { installationId, repositoryId, admit: () => admit() },
                preState: () => before(payload),
                credentialCheck: () => checked(() => provider.credentialCheck(structuredClone(payload))),
            });
        });
        return inspect(id);
    }
    return { preview, qualify, inspect, reconcile, promote, revoke };
}
