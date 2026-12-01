import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenancePublicationCandidate as Candidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { DependencySupplyWait } from '../dependencies/dependency-policy';
import { assertEditorSupplyAvailable, prepareEditorDependencies } from '../dependencies/proposal-supply';
import { isRecordedRoot } from '../publication/clone-root';
import { MaintenanceStop } from '../publication/maintenance-stop';
import { harnessOnlyStop } from '../publication/reconcile-publication';
import { assertReconcileAuthority } from '../publication/reconcile-authority';
import { acceptanceHold, currentEditorAttempt } from './attempt';
import { assertAcceptancePolicy } from './policy';

export async function prepareEditorSupply(store: Store, run: MaintenanceRun, candidate: Candidate, attempt: Attempt, execute: typeof command) {
    const previous = attempt.baseSupply;
    if (previous && previous.state !== 'queued')
        return acceptanceHold('The cold editor assignment needs its original supply or dispatch read-back');
    try { await prepareEditorDependencies(store, candidate.editor!, attempt.policyDigest, execute); }
    catch (error) {
        if (!(error instanceof DependencySupplyWait) || !['miss', 'expired'].includes(error.code) || !error.requestId) throw error;
        if (previous && previous.requestId !== error.requestId) return acceptanceHold('The original cold editor supply request changed');
        attempt.baseSupply = { requestId: error.requestId, at: previous?.at ?? store.clock.now().toISOString(), state: 'waiting' };
        try { store.save(); } catch (saveError) { attempt.baseSupply = previous; throw saveError; }
        throw new MaintenanceStop('authority', 'The editor awaits verified dependencies for its admitted base before first launch');
    }
    if (previous) {
        // Persist before starting the watch or returning a launchable assignment. Recovery must never infer a second dispatch.
        attempt.baseSupply = { ...previous, state: 'prepared' };
        try { store.save(); } catch (error) { attempt.baseSupply = previous; throw error; }
    }
}

/** Only the original stopped, pre-launch attempt may be requeued. A worker or later saved step needs ordinary handback. */
export function resumedBaseSupply(store: Store, run: MaintenanceRun): boolean {
    if (run.publicationVersion !== 2 || !['blocked', 'interrupted'].includes(run.status)) return false;
    const candidates = run.publication?.candidates ?? [];
    const waits = candidates.flatMap(candidate => {
        const ledger = candidate.acceptance, attempt = ledger?.attempts.find(a => a.id === ledger.currentAttempt);
        return attempt?.baseSupply?.state === 'waiting' ? [{ candidate, attempt, wait: attempt.baseSupply }] : [];
    });
    if (!waits.length) return false;
    const { candidate, attempt, wait } = waits[0];
    try {
        const editor = candidate.editor;
        if (waits.length !== 1 || store.state.paused || store.state.draining ||
            store.state.maintenance?.runs.some(r => r !== run && ['working', 'queued'].includes(r.status)) ||
            attempt.step !== run.steps.length || candidate.proposalStep !== undefined || attempt.workerId || attempt.head ||
            attempt.admitted || attempt.verdict || attempt.validation || !editor || !isRecordedRoot(editor) ||
            editor.importing || editor.imported || editor.settlements?.length ||
            candidates.some(c => c !== candidate && c.editor?.verified && !c.editor.imported) ||
            currentEditorAttempt(store, run, candidate, attempt.step) !== attempt || !harnessOnlyStop(store, run))
            return acceptanceHold('Cold-base recovery cannot establish exactly one unlaunched assignment');
        assertAcceptancePolicy(store, run);
        assertEditorSupplyAvailable(store, attempt.policyDigest, attempt.base, wait.requestId);
        assertReconcileAuthority(store, run.id);
    } catch (error) {
        run.error = `Editor base supply is held: ${String(error).slice(0, 300)}`;
        assertReconcileAuthority(store, run.id);
        store.save();
        return true;
    }
    const previous = { status: run.status, error: run.error, endedAt: run.endedAt, stop: run.stop };
    try {
        store.transaction(() => {
            wait.state = 'queued';
            run.status = 'queued'; run.error = ''; run.endedAt = ''; delete run.stop;
            store.emit('maintenance-queued', 'The original CMS base dependency request is verified. Resume its first editor assignment.', 'pm');
            store.save();
        });
    } catch (error) { wait.state = 'waiting'; Object.assign(run, previous); throw error; }
    return true;
}
