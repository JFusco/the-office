import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenancePublicationCandidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import { acceptanceHold } from './attempt';

export function boundRun(store: Store, progress: MaintenancePublicationCandidate, supplied?: MaintenanceRun) {
    const runs = store.state.maintenance?.runs.filter(run => run.publication?.candidates.includes(progress)) || [];
    const owner = supplied ?? runs[0];
    if (!progress.acceptance && owner?.publicationVersion !== 2) {
        if (progress.editor?.watchVersion === 2 || progress.editor?.sampledWatch)
            return acceptanceHold('The sampled editor handback has lost its acceptance owner');
        return;
    }
    if (!owner || owner.publicationVersion !== 2 || runs.length !== 1 || runs[0] !== owner || progress.acceptance?.version !== 2)
        return acceptanceHold('The v2 editor handback does not belong to one saved run and current attempt');
    return owner;
}

type Observation = NonNullable<Attempt['observations']>[number];
/** Preserve observed Git state even if authority or supply was withdrawn since the recorded ref intent. */
export async function observeImport(store: Store, progress: MaintenancePublicationCandidate, expected: string,
    attached: () => Promise<boolean>, readRef: () => Promise<string>, git: (args: string[]) => Promise<string>) {
    const ledger = progress.acceptance;
    const matching = ledger?.attempts.filter(attempt => attempt.admitted?.head === expected && attempt.cloneId === progress.editor?.identity);
    if (matching?.length !== 1) return acceptanceHold('The interrupted v2 import lacks one original attempt and exact intent');
    const [attempt] = matching;
    if (!await attached()) return acceptanceHold('The owned candidate is no longer on its admitted branch');
    const ref = await readRef();
    if (!/^[0-9a-f]{40}$/.test(ref)) return acceptanceHold('The owned branch is missing or indirect');
    const index = await git(['diff-index', '--cached', '--raw', expected, '--']).then(v => v ? 'differs' as const : 'matches' as const, () => 'unknown' as const);
    const worktree = await git(['status', '--porcelain=v1', '--untracked-files=all']).then(v => v ? 'changed' as const : 'clean' as const, () => 'unknown' as const);
    if (!await attached() || await readRef() !== ref) return acceptanceHold('The owned branch changed during v2 ref read-back');
    const actual: Observation = { ref, index, worktree, at: store.clock.now().toISOString() };
    const previous = attempt.observations?.at(-1);
    if (!previous || previous.ref !== ref || previous.index !== index || previous.worktree !== worktree) {
        const saved = attempt.observations;
        attempt.observations = [...(saved ?? []), actual];
        try { store.save(); } catch (error) { attempt.observations = saved; throw error; }
    }
    return actual;
}
