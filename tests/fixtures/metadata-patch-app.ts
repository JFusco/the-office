import type { Store } from '../../server/store/store';
import { bindGitHubIdentity } from '../../server/github/identity/identity-runtime';
import type { InstallationTokens } from '../../server/github/identity/installation-token';
import type { QualifyEntry } from '../../server/github/identity/app-config';
import type { EffectIntent } from '../../src/shared';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../unit/github/identity/support/route-fixture';

/** A disposable store with a synthetic pr-edit grant and an injected issuer. */
export function usePatchApp(store: Store, trial?: QualifyEntry) {
    const project = store.project.id, repository = store.project.repository, operation = 'pr-edit', id = 'fixture-pr-edit-proof';
    const adapter = 'github-pr-metadata', repositoryId = APP.repositoryId;
    if (!trial && !store.getEffect(id)) {
        const row: EffectIntent = { id, work: { projectId: project, kind: 'delivery', id: 'fixture' }, attemptId: 'fixture',
            operation: adapter, target: 'fixture', authorization: 'fixture', payload: {}, expectedState: {}, status: 'verified',
            receipt: {}, createdAt: '', dispatchedAt: '', verifiedAt: '', elapsedMs: 0, error: '',
            writer: { principal: 'app', login: APP.botLogin, botId: APP.botId, projectId: project, operation, repository,
                repositoryId, installationId: APP.installationId, appId: APP.appId, grant: { kind: 'trial', entryDigest: 'fixture' }, binding: { adapter, target: 'fixture' } },
            activation: { projectId: project, operation, predecessor: null, proofEffectIds: [id], activatedAt: '2026-11-20T10:00:00Z',
                binding: { projectId: project, operation, repository, repositoryId, appId: APP.appId, installationId: APP.installationId, adapters: [adapter] } } };
        store.putEffect(row);
        store.db.prepare('INSERT INTO github_write_routes VALUES(?,?,?,?)').run(project, operation, id, 'active');
    }
    const config = appConfig({}, { repositories: { [project]: { repository, repositoryId } },
        writes: { [project]: { [operation]: trial ?? { mode: 'office-app', proofEffectIds: [id] } } } });
    bindGitHubIdentity(store, { config: () => config, tokens: () => ({ token: async () => ({ token: SYNTHETIC_TOKEN }) } as unknown as InstallationTokens),
        operatorLogin: async () => { throw new Error('unexpected operator credential'); } });
}
