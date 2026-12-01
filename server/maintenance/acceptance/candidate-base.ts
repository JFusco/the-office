import type { MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { exactRemoteHead } from '../../delivery/publication/remote-head';
import { protectedInput } from './protected-input';
import { acceptanceHold } from './attempt';

/** Immutable policy bytes name the base. A dependency-identical source-only advance still needs a new policy. */
export function admittedCandidateBase(store: Store, run: MaintenanceRun): string | undefined {
    if (run.publicationVersion !== 2) return;
    const digest = run.acceptancePolicy;
    if (!digest || !/^[a-f0-9]{64}$/.test(digest)) return acceptanceHold('Missing v2 acceptance policy binding');
    const { base } = JSON.parse(protectedInput(store.dataRoot, ['verification', digest + '.json'], digest).toString());
    if (typeof base !== 'string' || !/^[a-f0-9]{40}$/.test(base)) return acceptanceHold('The selected CMS verifier does not identify an admitted base commit');
    return base;
}

export async function assertTargetBase(store: Store, run: MaintenanceRun, execute: typeof command) {
    const base = admittedCandidateBase(store, run);
    if (base && await exactRemoteHead(execute, { branch: store.project.target, worktree: store.project.repo }) !== base)
        return acceptanceHold('The CMS target moved beyond the source revision qualified by this policy');
}
