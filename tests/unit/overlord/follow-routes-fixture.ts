import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { vi } from 'vitest';
import type { InstallationTokens } from '../../../server/github/identity/installation-token';
import { canonicalDigest, entryDigest } from '../../../server/github/identity/route-entry';
import { changeDigest } from '../../../server/github/identity/write-boundary';
import { repairAction, type RepairAction } from '../../../server/overlord/repair-action';
import { trialPolicy } from '../../../server/overlord/trial-policy';
import { trialAuthorization } from '../../../server/overlord/trial-proof';
import type { Store } from '../../../server/store/store';
import { APP, appConfig } from '../github/identity/support/route-fixture';
import { actions, preState, receipt } from './trial-fixture';

/** Synthetic actor-bearing receipts, promoted in an isolated checkpoint without issuing any credential. */
export function recordedRoutes(store: Store, data: string, hook: string) {
    const { repository, id: projectId } = store.project;
    const config = appConfig({}, { repositories: { [projectId]: { repository, repositoryId: APP.repositoryId, pushHooks: [hook] } }, writes: {} });
    writeFileSync(join(data, 'office-config.json'), JSON.stringify({ githubApp: config }), { mode: 0o600 });
    const token = vi.fn(async () => { throw Error('Unexpected credential request'); });
    const issuer = { token, forApp: (id: number) => id === APP.appId } as unknown as InstallationTokens;
    const trial = trialPolicy({ store, dir: store.dataRoot, config, bot: APP, issuer, owns: () => true, enabled: () => true });
    const promote = (kind: RepairAction['kind']) => {
        const { operation, target, payload, route } = repairAction(actions.find(a => a.kind === kind)!);
        const id = 'trial-' + kind, at = store.clock.now().toISOString(), result = receipt(payload);
        const before = preState(payload);
        const binding = { adapter: operation, target, beforeDigest: canonicalDigest(before),
            expectedDigest: changeDigest({ id, operation, target, payload }) };
        const { botLogin: login, ...identity } = APP;
        const digest = entryDigest({ mode: 'qualify', effectId: id, repositoryId: APP.repositoryId, installationId: APP.installationId, ...binding });
        const transition = payload.kind === 'push' || payload.kind === 'merge' ? kind + ':' + payload.head : kind;
        store.putEffect({
            id, operation, target, payload, work: { projectId, kind: 'reconciliation', id }, attemptId: id,
            authorization: trialAuthorization, expectedState: { before, ...(kind === 'push' ? { pushHook: hook } : {}) },
            receipt: result, status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, error: '', elapsedMs: 1,
            writer: { principal: 'app', projectId, operation: route.operation, repository, login, ...identity,
                grant: { kind: 'trial', entryDigest: digest }, binding },
            qualification: { ...result, actor: { login, id: APP.botId }, observedAt: at, target, transition },
        });
        trial.promote(id);
    };
    return { token, promote, all: () => actions.forEach(a => promote(a.kind)),
        revoke: (kind: RepairAction['kind']) => trial.revoke('trial-' + kind) };
}
