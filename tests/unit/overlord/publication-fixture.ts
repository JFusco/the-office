import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { onTestFinished, vi } from 'vitest';
import { InstallationTokens } from '../../../server/github/identity/installation-token';
import { pushHookChain } from '../../../server/github/identity/push-destination';
import type { RepairAction } from '../../../server/overlord/repair-action';
import { database, project } from '../../../server/overlord/read-checkpoint';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions as supervised, trialFixture } from './trial-fixture';
import { base, head, providerFixture, tree } from './trial-provider-fixture';

const repair = 'c'.repeat(64);
export const branch = 'codex/12-repair-' + repair.slice(0, 12);

/** The supervised proof has its own target. The simulated live repository starts before the new change. */
export async function publicationFixture(kind: RepairAction['kind'], activated = true) {
    const remote = await providerFixture(kind, branch);
    const cwd = remote.store.dataRoot;
    const { access, runtime } = trialFixture();
    const data = access.dir, file = join(data, 'office-config.json');
    const config = appConfig();
    const save = () => writeFileSync(file, JSON.stringify({ githubApp: config }), { mode: 0o600 });
    save();
    const hook = await pushHookChain(remote.execute, cwd);
    const dir = join(data, 'overlord');
    mkdirSync(dir, { mode: 0o700 });
    access.dir = dir;
    access.config.repositories[project.id].pushHooks = [hook];
    const open = () => {
        access.store.close();
        return access.store = new Store(database(dir), project, dir, remote.store.clock);
    };
    const store = open(), trial = runtime();
    const action = supervised.find(a => a.kind === kind)!;
    await trial.qualify('proof', action, (await trial.preview('proof', action)).beforeDigest);
    if (activated) trial.promote('proof');
    const token = vi.spyOn(InstallationTokens.prototype, 'token').mockImplementation(async request =>
        ({ ...request, token: SYNTHETIC_TOKEN, expiresAt: +store.clock.now() + 3600000 }));
    onTestFinished(() => { token.mockRestore(); });
    const local = { branch, head, base, status: '' };
    const execute: typeof command = async (program, args, options) => {
        if (program === 'git' && options?.readOnly) {
            if (args[0] === 'branch') return local.branch;
            if (args[0] === 'rev-parse' && args[1] === 'HEAD') return local.head;
            if (args[0] === 'rev-parse' && args[1] === 'HEAD^{tree}') return tree;
            if (args[0] === 'merge-base') return local.base;
            if (args[0] === 'status') return local.status;
        }
        return remote.execute(program, args, options);
    };
    const claim = () => access.store.claimWork({ projectId: project.id, kind: 'reconciliation', id: repair },
        'Overlord', 'follow', 'operations')!.id;
    const input = { store, data, cwd, repositoryId: APP.repositoryId, hook, source: base, action: remote.action,
        id: 'apply-' + kind, claim: claim(), repair, current: vi.fn(() => true), recheck: vi.fn(async () => true) };
    const restart = () => {
        input.store.finishClaim(input.claim, 'interrupted');
        input.store = open();
        input.claim = claim();
    };
    return { remote, local, input, execute, token, restart, file, save, config, trial };
}
