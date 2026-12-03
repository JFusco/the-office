import { expect } from 'vitest';
import type { Store } from '../../server/store/store';
import { bindGitHubIdentity } from '../../server/github/identity/identity-runtime';
import type { InstallationTokens } from '../../server/github/identity/installation-token';
import { currentPrincipal } from '../../server/github/identity/write-credential-scope';
import { vendorIssueDraft } from '../../server/maintenance/vendor-finding';
import { resolveVendorIssue } from '../../server/maintenance/vendor-issue';
import { GitHubMaintenance } from '../../server/maintenance/maintenance';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../unit/github/identity/support/route-fixture';
import { finding, vendorFixture } from './cms-vendor';

const operation = 'issue-create', adapter = 'github-issue-create', proof = 'fixture-cms-create-proof';
const { marker } = vendorIssueDraft(finding);
export const createId = 'cms-issue:' + marker;
const tokens = { token: async () => ({ token: SYNTHETIC_TOKEN }) } as unknown as InstallationTokens;

/** Seed route history only in this isolated store. Recovery intentionally uses a different current configuration. */
function useApp(store: Store) {
    const { id: projectId, repository } = store.project;
    const binding = { projectId, operation, repository, repositoryId: APP.repositoryId, appId: APP.appId, installationId: APP.installationId };
    store.putEffect({ id: proof, work: { projectId, kind: 'maintenance', id: 'fixture' }, attemptId: 'fixture',
        operation: adapter, target: repository, payload: {}, expectedState: {}, authorization: 'fixture',
        status: 'verified', dispatchedAt: '', verifiedAt: '', createdAt: '', error: '', receipt: {}, elapsedMs: 0,
        writer: { ...binding, principal: 'app', login: APP.botLogin, botId: APP.botId, binding: { adapter, target: repository }, grant: { kind: 'trial', entryDigest: 'fixture' } },
        activation: { projectId, operation, activatedAt: '2026-11-20', predecessor: null, proofEffectIds: [proof], binding: { ...binding, adapters: [adapter] } } });
    store.db.prepare('INSERT INTO github_write_routes VALUES(?,?,?,?)').run(projectId, operation, proof, 'active');
    const config = appConfig({}, { repositories: { [projectId]: { repository, repositoryId: APP.repositoryId } },
        writes: { [projectId]: { [operation]: { mode: 'office-app', proofEffectIds: [proof] } } } });
    bindGitHubIdentity(store, { config: () => config, tokens: () => tokens });
}

export function vendorAppFixture() {
    const f = vendorFixture({ onDisk: true });
    let store = f.store;
    useApp(store);
    const control = { losePost: false, interruptVerify: false, afterList: undefined as (() => Promise<void>) | undefined, beforeRecoveryToken: undefined as (() => Promise<void>) | undefined };
    const reads: string[] = [];
    f.hooks.afterPost = () => {
        expect(currentPrincipal()).toBe('app:' + APP.installationId);
        expect(store.getEffect(createId)).toMatchObject({
            status: 'dispatching', dispatchedAt: expect.stringMatching(/\S/),
            writer: { principal: 'app', login: APP.botLogin, botId: APP.botId },
        });
        f.state.issue.user = { login: APP.botLogin, id: APP.botId };
        if (control.losePost) throw Error('Lost POST');
    };
    const execute: typeof f.execute = async (program, args, opts) => {
        if (f.posts() && (args[1]?.includes('/issues?state=all') || args[1]?.endsWith('/issues/5'))) {
            reads.push(currentPrincipal());
            if (control.interruptVerify) throw Error('Read interrupted');
            if (args[1].includes('/issues?state=all')) await control.afterList?.();
        }
        return f.execute(program, args, opts);
    };
    function reopen({ repository, runner = execute }: { repository?: string; runner?: typeof execute } = {}) {
        // The on-disk fixture reopens with this project object.
        if (repository !== undefined) store.project.repository = repository;
        const next = f.reopen();
        store = next.store;
        const recoveryTokens = { token: async () => { await control.beforeRecoveryToken?.(); return { token: SYNTHETIC_TOKEN }; } } as unknown as InstallationTokens;
        bindGitHubIdentity(store, { config: () => undefined, tokens: () => recoveryTokens });
        const maintenance = new GitHubMaintenance(store, next.engine.agents, runner);
        return { store, maintenance, run: store.state.maintenance!.runs.find(run => run.id === f.run.id)! };
    }
    return { ...f, control, execute, reads, reopen, create: (runner = execute) => resolveVendorIssue(store, f.run, finding, runner) };
}
