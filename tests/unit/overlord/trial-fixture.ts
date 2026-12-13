import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished, vi } from 'vitest';
import { Store } from '../../../server/store/store';
import { appTrial, type TrialProvider } from '../../../server/overlord/app-trial';
import { database, project } from '../../../server/overlord/read-checkpoint';
import { repairAction, type RepairAction } from '../../../server/overlord/repair-action';
import { currentPrincipal } from '../../../server/github/identity/write-credential-scope';
import type { InstallationTokens } from '../../../server/github/identity/installation-token';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';

const branch = 'codex/23-approved-change', head = 'a'.repeat(40);
export const base = 'b'.repeat(40);
export const actions: RepairAction[] = [
    { kind: 'issue', title: 'Office change', body: 'Verify the real delivery.', labels: ['bug', 'area:repair'] },
    { kind: 'push', branch, head, force: false },
    { kind: 'draft', branch, base: 'main', head, title: 'Review the change', body: 'Closes #23', draft: true },
    { kind: 'ready', pr: 42, head, ready: true },
    { kind: 'merge', pr: 42, head, method: 'merge' },
];

export function preState(action: RepairAction) {
    const identity = { kind: action.kind, repositoryId: APP.repositoryId };
    if (action.kind === 'issue') return { ...identity, absent: true };
    if (action.kind === 'push') return { ...identity, absent: true, base };
    const fields = { ...identity, head: action.head, base };
    if (action.kind === 'draft') return { ...fields, absent: true };
    return { ...fields, branch, pr: action.pr, draft: action.kind === 'ready',
        ...(action.kind === 'merge' ? { qualityRun: 27, attempt: 1, testedCommit: 'd'.repeat(40), testedTree: 'e'.repeat(40) } : {}) };
}
export function receipt(action: RepairAction) {
    const repo = project.repository, url = 'https://github.com/' + repo;
    return { record: action.kind === 'push' ? repo + ':' + action.branch + '@' + action.head :
        action.kind === 'issue' ? url + '/issues/23' : url + '/pull/' + ('pr' in action ? action.pr : 42) };
}

export function trialFixture() {
    const dir = mkdtempSync(join(realpathSync(tmpdir()), 'trial-'));
    const open = () => new Store(database(dir), project, dir);
    const releases = { current: true, enabled: true };
    const bot = { ...APP };
    const config = appConfig({}, { repositories: { [project.id]: { repository: project.repository,
        repositoryId: APP.repositoryId, pushHooks: ['c'.repeat(64)] } }, writes: {} });
    const token = vi.fn(async () => ({ token: SYNTHETIC_TOKEN }));
    const issuer = { token, forApp: (id: number) => id === APP.appId } as unknown as InstallationTokens;
    const access = { store: open(), dir, bot, issuer, config, owns: () => releases.current, enabled: () => releases.enabled };
    onTestFinished(() => { access.store.close(); rmSync(dir, { recursive: true, force: true }); });
    const principals: string[] = [];
    const provider = {
        preState: vi.fn(async (action: RepairAction): Promise<unknown> => preState(action)),
        credentialCheck: vi.fn(async () => { principals.push(currentPrincipal()); }),
        dispatch: vi.fn(async (action: RepairAction): Promise<unknown> => { principals.push(currentPrincipal()); return receipt(action); }),
        readBack: vi.fn<TrialProvider['readBack']>(async action => {
            principals.push(currentPrincipal());
            const result = receipt(action);
            return { verified: true, receipt: result, qualification: {
                ...result, target: repairAction(action).target, actor: { login: APP.botLogin, id: APP.botId },
                transition: action.kind === 'push' || action.kind === 'merge' ? action.kind + ':' + action.head : action.kind,
                observedAt: access.store.clock.now().toISOString(),
            } };
        }),
    } satisfies TrialProvider;
    const runtime = () => appTrial(access, provider);
    return { access, provider, principals, token, releases, runtime,
        reopen: () => { access.store.close(); access.store = open(); return runtime(); } };
}
