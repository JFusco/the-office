import { lstatSync, realpathSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parseGitHubApp } from '../github/identity/app-config';
import { keychainKeySource } from '../github/identity/app-key';
import { fetchTransport, InstallationTokens } from '../github/identity/installation-token';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { database, project } from './read-checkpoint';
import type { RepairAction } from './repair-action';
import { activatedTrials, type Bot } from './repair-activation';
import { requireProof } from './trial-github';
import { trialPolicy } from './trial-policy';

/** Only the shared principal and key selector come from the service. Route grants belong to the checkpoint. */
function identity(data: string, repositoryId: number, hook: string) {
    const path = join(data, 'office-config.json');
    const info = lstatSync(path);
    requireProof(isAbsolute(data) && info.isFile() && !(info.mode & 0o077) && /^[0-9a-f]{64}$/.test(hook));
    const file = readBoundedBytesNoFollowSync(path, 1024 * 1024, process.getuid?.());
    requireProof('bytes' in file && file.identity.ino === info.ino && file.identity.dev === info.dev);
    const shared = JSON.parse(file.bytes.toString('utf8')).githubApp;
    const repositories = { [project.id]: { repository: project.repository, repositoryId, pushHooks: [hook] } };
    const config = parseGitHubApp({ ...shared, repositories, writes: {} }, [project]);
    requireProof(config && config.botId);
    const { appId, botId, botLogin, installationId } = config;
    return { config, bot: { appId, botId, botLogin, installationId, repositoryId } };
}

export function approvedBot(data: string, repositoryId: number, hook: string): Bot {
    return identity(data, repositoryId, hook).bot;
}

/** Recheck the current principal and its private checkpoint after remote reads. Never rebind an in-flight publisher. */
export function publicationRoutes(store: Store, data: string, bot: Bot,
    policy: { repositoryId: number; hook: string }): ReadonlySet<RepairAction['kind']> {
    try {
        const dir = join(data, 'overlord'), path = database(dir), file = lstatSync(path);
        const location = store.db.location();
        requireProof(store.project === project && store.dataRoot === dir && location && file.isFile() && file.nlink === 1 &&
            lstatSync(dir).isDirectory() && realpathSync(location) === realpathSync(path));
        const current = identity(data, policy.repositoryId, policy.hook);
        requireProof(isDeepStrictEqual(bot, current.bot));
        return activatedTrials(store, current.bot, current.config);
    } catch { return new Set<never>(); }
}

export function publicationIdentity(store: Store, data: string, repositoryId: number, hook: string, execute: typeof command) {
    const initial = identity(data, repositoryId, hook);
    const { config, bot } = initial;
    const issuer = new InstallationTokens(bot.appId, keychainKeySource(execute, config.keySource), fetchTransport);
    // Reconstruct active routes from the same private Store. No trial or promotion is authorized here.
    const policy = trialPolicy({ store, dir: join(data, 'overlord'), config, bot, issuer, owns: () => false, enabled: () => false });
    return { bot, issuer, check(action: Parameters<typeof policy.assert>[0]) {
        policy.assert(action, 'observe');
        requireProof(isDeepStrictEqual(initial, identity(data, repositoryId, hook)));
    } };
}
