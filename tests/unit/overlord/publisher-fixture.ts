import { vi } from 'vitest';
import type { EffectIntent } from '../../../src/shared';
import { OFFICE_REPOSITORY } from '../../../server/incidents/office-repository';
import { projectById } from '../../../server/office/projects';
import { bindGitHubIdentity } from '../../../server/github/identity/identity-runtime';
import { changeDigest } from '../../../server/github/identity/write-boundary';
import { canonicalDigest, entryDigest } from '../../../server/github/identity/route-entry';
import { promoteRoute, revokeRoute } from '../../../server/github/identity/route-activation';
import { currentPrincipal, currentWriteCredential } from '../../../server/github/identity/write-credential-scope';
import { APP, appConfig, routeFixture, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { repairAction, type RepairAction } from '../../../server/overlord/repair-action';
import { repairPublisher, type RepairTransport } from '../../../server/overlord/repair-publisher';

export const merge = { kind: 'merge', pr: 18, head: 'a'.repeat(40), method: 'merge' } as const;
export const request = { id: 'apply', repair: 'cause', attempt: 'first', action: merge, expected: { head: merge.head } };
const at = '2026-11-25T01:00:00.000Z';

export function fixture(repository = OFFICE_REPOSITORY) {
    const project = { ...projectById('brain'), id: 'synthetic-checkpoint', repository };
    const f = routeFixture(project), key = project.id;
    const config = appConfig({}, { repositories: { [key]: { repository, repositoryId: APP.repositoryId } },
        writes: { [key]: {} } });
    f.setConfig(config);
    const operatorLogin = vi.fn(async () => { throw Error('Operator unavailable'); });
    const bind = () => bindGitHubIdentity(f.store, { tokens: () => f.tokens, config: f.config, operatorLogin });
    bind();
    const record = (id = 'proof', input: RepairAction = { ...merge, pr: 17 }, predecessor?: string) => {
        const { operation, payload, target, route } = repairAction(input);
        const binding = { adapter: operation, target, beforeDigest: canonicalDigest(null),
            expectedDigest: changeDigest({ id, operation, payload, target }) };
        const revokes = predecessor ? { revokes: predecessor } : {};
        const digest = entryDigest({ mode: 'qualify', effectId: id, installationId: APP.installationId,
            repositoryId: APP.repositoryId, ...binding, ...revokes });
        const { botLogin, ...identity } = APP;
        const row: EffectIntent = {
            id, operation, target, payload, work: { projectId: key, kind: 'reconciliation', id: 'trial' },
            authorization: 'qualification', attemptId: 'trial', expectedState: {}, receipt: { ok: true },
            status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, error: '', elapsedMs: 1,
            writer: { principal: 'app', projectId: key, operation: route.operation, repository: OFFICE_REPOSITORY,
                login: botLogin, ...identity, grant: { kind: 'trial', entryDigest: digest, ...revokes }, binding },
            qualification: { target, record: 'provider-receipt', transition: 'confirmed', observedAt: at, actor: { login: APP.botLogin, id: APP.botId } },
        };
        f.store.putEffect(row);
    };
    const routes = config.writes[key];
    const activate = (ids = ['proof'], predecessor?: string) => {
        for (const id of ids) record(id, undefined, predecessor);
        routes.merge = { mode: 'office-app', proofEffectIds: ids };
        const result = promoteRoute(f.store, config, 'merge', routes.merge);
        if (!result.ok) throw Error(result.reason);
    };
    const revoke = (id = 'proof') => {
        routes.merge = { mode: 'operator', revokes: id };
        const result = revokeRoute(f.store, config, 'merge', routes.merge);
        if (!result.ok) throw Error(result.reason);
    };
    const observations: [string, boolean][] = [];
    const scope = () => observations.push([currentPrincipal(), currentWriteCredential()?.gh.env.GH_TOKEN === SYNTHETIC_TOKEN]);
    const api: RepairTransport<{ merged: boolean }> = {
        preflight: async () => { scope(); }, credentialCheck: async () => { scope(); },
        dispatch: vi.fn(async () => { scope(); return { merged: true }; }),
        verify: async () => { scope(); return true; },
        readBack: vi.fn(async () => { scope(); return { verified: true, receipt: { merged: true } }; }),
    };
    const access = () => ({ store: f.store, project: key, bot: APP, issuer: f.tokens, enabled: () => true, owns: () => true });
    const publish = () => repairPublisher(access(), api);
    return { f, key, routes, record, config, activate, revoke, api, observations, scope, operatorLogin,
        reopen: () => { f.reopen(); bind(); }, publish, access };
}
