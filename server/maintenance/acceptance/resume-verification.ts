import type { MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import { v2CandidateRefusal } from './handback';

/** Requeue the same run after its recorded supply wait, from saved steps, once reconciliation proved the handback. */
export function resumeVerifiedSupplyWait(store: Store, run: MaintenanceRun) {
    if (run.publicationVersion !== 2 || !['blocked', 'interrupted'].includes(run.status) || run.stage !== 'proposal' || store.state.paused) return false;
    const eligible = (run.publication?.candidates ?? []).filter(candidate => {
        const ledger = candidate.acceptance, attempt = ledger?.attempts.find(a => a.id === ledger.currentAttempt);
        return attempt?.validation?.phase === 'supply-wait' && !attempt.validation.resumedAt && attempt.admitted?.head === candidate.editor?.imported &&
            candidate.proposalStep === run.steps.length - 1 && attempt.step === candidate.proposalStep &&
            !v2CandidateRefusal(store, run, candidate.key, candidate.issue?.number);
    });
    if (eligible.length !== 1 || store.state.maintenance?.runs.some(r => r !== run && ['working', 'queued'].includes(r.status))) return false;
    const ledger = eligible[0].acceptance!;
    const validation = ledger.attempts.find(a => a.id === ledger.currentAttempt)!.validation!;
    const before = { status: run.status, endedAt: run.endedAt, error: run.error, stop: run.stop };
    try {
        store.transaction(() => {
            validation.resumedAt = store.clock.now().toISOString();
            run.status = 'queued'; run.endedAt = ''; run.error = ''; delete run.stop;
            store.emit('maintenance-queued', 'The original CMS editor commit passed independent verification after its supply wait. Continue from its saved step.', 'pm');
            store.save();
        });
    } catch (error) {
        delete validation.resumedAt;
        Object.assign(run, before);
        throw error;
    }
    return true;
}
