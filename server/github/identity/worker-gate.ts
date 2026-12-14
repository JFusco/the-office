import type { Store } from '../../store/store';
import type { GitHubAppConfig } from './app-config';
import { githubIdentity } from './identity-runtime';
import { gatedStages } from './worker-drain';
import { resolveWrite, routeEntry } from './write-identity';
import { WRITE_OPERATIONS, type WriteOperation } from './write-operations';

/** No Effect has this id: the resolver answers for an ordinary, undesignated write on the route. */
const UNDESIGNATED = 'office-worker-gate';

/**
 * Why the project's route excludes shared-login worker writes (worded to follow "this project's"), or undefined when
 * the operator route is clean. A pending trial or promotion entry (requested), an active route, and anything the
 * resolver holds on all exclude, including a rollback that has not committed, a revoked route whose entry or binding
 * no longer matches, and an unreadable store.
 */
export function routeExclusion(store: Store, config: GitHubAppConfig | undefined, operation: WriteOperation): string | undefined {
    const entry = routeEntry(store, config, operation);
    if (entry && entry !== 'operator' && (entry.mode === 'qualify' || entry.mode === 'office-app')) return `${operation} route is requested for the Office App`;
    const decision = resolveWrite(store, config, { effectId: UNDESIGNATED, operation, binding: { adapter: '', target: '' } }, { apply: false });
    if (decision.kind === 'operator') return;
    return decision.kind === 'hold' ? `${operation} route holds (${decision.reason})` : `${operation} route sends as the Office App`;
}

/**
 * Worker admission: throws before a model starts when the stage's worker could send a route of this project under the
 * shared login while that route is requested, active or held. Ordinary harness stages never reach this.
 */
export function assertWorkerAdmitted(store: Store, stage: string): void {
    const config = githubIdentity(store).config();
    for (const operation of WRITE_OPERATIONS) {
        if (!gatedStages(operation).includes(stage)) continue;
        const reason = routeExclusion(store, config, operation);
        if (reason) throw new Error(`The ${stage} worker could edit a pull request under the shared login while this project's ${reason}; no model worker was started`);
    }
}
