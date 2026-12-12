import { lstatSync, realpathSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { type Store } from '../../store/store';
import { project, database } from '../../overlord/read-checkpoint';
import { privateIdentity, bindGitHubIdentity, githubIdentity, type GitHubIdentityRuntime } from './identity-runtime';
import type { GitHubAppConfig } from './app-config';
import type { InstallationTokens } from './installation-token';
import type { WriteOperation } from './write-operations';

export const checkpointRoutes: readonly WriteOperation[] = Object.freeze(['issue-create', 'push', 'pr-create', 'pr-ready', 'merge']);
const owners = new WeakMap<Store, { runtime: GitHubIdentityRuntime; current: () => boolean }>();

/** Only the owner of the standalone checkpoint can establish this binding. Neither a project name nor an injected
 * GitHub runtime is sufficient. Replacing the runtime, project or database invalidates the inventory exception. */
export function bindCheckpointPublisher(store: Store, dir: string, config: () => GitHubAppConfig, issuer: InstallationTokens) {
    const path = database(dir), file = lstatSync(path);
    const current = () => {
        const actual = lstatSync(path), location = store.db.location();
        return isAbsolute(dir) && store.project === project && store.dataRoot === dir && !!location &&
            actual.isFile() && actual.nlink === 1 && actual.dev === file.dev && actual.ino === file.ino &&
            !lstatSync(dir).isSymbolicLink() && realpathSync(location) === realpathSync(path);
    };
    if (!current()) throw Error('Expected the standalone repair checkpoint');
    bindGitHubIdentity(store, { config, tokens: () => issuer, operatorLogin: async () => { throw Error('No operator route'); } });
    const runtime = Object.freeze(privateIdentity(store));
    owners.set(store, { runtime, current });
    return runtime;
}

export function checkpointPublisher(store: Store, operation: string): boolean {
    const bound = owners.get(store);
    return !!bound && checkpointRoutes.some(route => route === operation) && bound.runtime === githubIdentity(store) && bound.current();
}
