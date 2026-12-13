import { isDeepStrictEqual } from 'node:util';
import { workKey, type EffectIntent } from '../../src/shared';
import type { EffectWriter } from '../../src/contracts/write-identity';
import { privateIdentity } from '../github/identity/identity-runtime';
import type { InstallationTokens } from '../github/identity/installation-token';
import { parseGitHubApp } from '../github/identity/app-config';
import { executeGitHubWrite, reconcileGitHubWrite } from '../github/identity/write-boundary';
import type { EffectReadback } from '../store/effects';
import type { Store } from '../store/store';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { unsettledEffects } from '../operations/unsettled-effects';
import { type Bot, repairWriter } from './repair-activation';
import { type RepairAction, repairAction } from './repair-action';

interface Request { id: string; repair: string; attempt: string; action: RepairAction; expected: Record<string, unknown> }
interface Access {
    store: Store; project: string; bot: Bot; issuer: InstallationTokens;
    enabled(): boolean;
    owns(request: Request): boolean;
}
export interface RepairTransport<R> {
    preflight(action: RepairAction): Promise<void>;
    credentialCheck(action: RepairAction): Promise<void>;
    dispatch(action: RepairAction): Promise<R>;
    verify(action: RepairAction, receipt: R): Promise<boolean | EffectReadback<R>>;
    readBack(action: RepairAction, original: Readonly<EffectIntent>): Promise<EffectReadback<R>>;
}

/** Bound by the private checkpoint owner. The repair worker never receives this capability. */
export function repairPublisher<R>(access: Access, provider: RepairTransport<R>) {
    const { store, project, issuer, enabled, owns } = access;
    const runtime = privateIdentity(store), bot = structuredClone(access.bot);
    const checkStore = (actual: Store) => {
        if (store !== actual || !project || store.project.id !== project || store.project.provider !== 'github' ||
            store.project.repository !== OFFICE_REPOSITORY || privateIdentity(store) !== runtime)
            throw Error('Unexpected repair checkpoint');
    };
    return async (actual: Store, request: Request): Promise<R> => {
        checkStore(actual);
        const input = structuredClone(request);
        const { id, repair, attempt, expected } = input;
        if (![id, repair, attempt].every(v => typeof v === 'string' && /^[\w:.#@/+\-]{1,300}$/.test(v)))
            throw Error('Missing repair identity');
        const action = repairAction(input.action);
        if (!isDeepStrictEqual(action.payload, input.action)) throw Error('Repair action is not canonical');
        const { operation, target, payload } = action;
        const work = { projectId: project, kind: 'reconciliation' as const, id: repair };
        const effect = { id, operation, work, attemptId: attempt, authorization: 'office-repair', target, payload, expectedState: expected };
        const check = (current?: Readonly<EffectIntent>, historical = false) => {
            checkStore(actual);
            if (current && Object.entries(effect).some(([k, v]) => !isDeepStrictEqual(current[k as keyof EffectIntent], v)))
                throw Error('An existing repair Effect names a different operation');
            const config = parseGitHubApp(runtime.config(), [store.project]);
            if (!config || !config.botId || config.appId !== bot.appId || config.installationId !== bot.installationId ||
                config.repositories[project]?.repositoryId !== bot.repositoryId || config.botId !== bot.botId || config.botLogin !== bot.botLogin ||
                config.repositories[project].repository !== OFFICE_REPOSITORY)
                throw Error('The approved Office bot identity is unavailable');
            if (historical && (!current?.writer || !current.dispatchedAt)) throw Error('Unbound repair receipt');
            const writer = repairWriter(store, bot, config, action, id, historical ? current?.writer : undefined);
            if (current && !isDeepStrictEqual(current.writer, writer)) throw Error('The repair writer changed');
            if (!historical && (current && current.status !== 'prepared' || unsettledEffects(store).workKeys.has(workKey(work)) ||
                !enabled() || !owns(structuredClone(input)))) throw Error('Repair paused, unowned or awaiting read-back');
            return writer;
        };
        const original = store.getEffect(id);
        let pinnedWriter: EffectWriter | undefined;
        if (original && original.status !== 'prepared') {
            if (original.status === 'rejected') throw Error('The original request was refused');
            pinnedWriter = check(original, true);
            if (original.status !== 'verified') {
                const ok = await reconcileGitHubWrite(store, id, row => provider.readBack(structuredClone(payload), row),
                    { issuer, original, authenticate: row => { check(row, true); } });
                if (!ok) throw Error('Original repair needs independent read-back');
            }
        } else {
            await executeGitHubWrite(store, {
                ...effect,
                preflight: () => provider.preflight(structuredClone(payload)),
                dispatch: () => provider.dispatch(structuredClone(payload)),
                verify: receipt => provider.verify(structuredClone(payload), receipt),
            }, {
                appOnly: { issuer, authorize: (candidate, row) => {
                    checkStore(candidate);
                    const writer = check(row);
                    pinnedWriter ??= writer;
                    return writer;
                } },
                credentialCheck: () => provider.credentialCheck(structuredClone(payload)),
            });
        }
        const final = store.getEffect(id);
        if (!final || final.status !== 'verified' || !final.verifiedAt || final.receipt == null) throw Error('Missing verified repair receipt');
        if (!isDeepStrictEqual(final.writer, pinnedWriter)) throw Error('The repair writer changed');
        check(final, true);
        return final.receipt as R;
    };
}
