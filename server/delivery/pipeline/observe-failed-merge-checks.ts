import type { TicketJob } from '../../../src/shared';
import { heldBy } from '../../github/quota-hold';
import { digest } from '../../store/readback-evidence';
import { adoptionFor, botOf } from '../repairs/bot-redo/ledger';
import { diagnoseFailedCheck } from '../readiness/failed-check-diagnosis';
import { selectedFailureSummary, type CurrentChecksFailed } from '../readiness/current-checks-failed';
import type { GitHubDelivery } from './github-delivery';

/** Observation owns this enrichment. It uses the same merge block as a failed ordinary PR observation. */
export async function observeFailedMergeChecks(delivery: GitHubDelivery, job: TicketJob, failure: CurrentChecksFailed, allowSupplementalReads: boolean) {
    const { store } = delivery, adoption = adoptionFor(store, job), automation = failure.automation;
    let detail = selectedFailureSummary(failure);
    let diagnosis: TicketJob['failedCheckDiagnosis'];
    let hold;
    if (allowSupplementalReads && automation && ['pin-courier', 'dependabot'].includes(automation.bot) && adoption &&
        botOf(adoption) === automation.bot && digest(adoption) === automation.adoption && job.head === failure.head &&
        job.stage === 'merge' && !job.mergeAttempt && !job.mergeCommit) {
        const jobBefore = digest(job), project = digest(store.project), paused = store.state.paused, draining = store.state.draining;
        try { ({ detail, diagnosis } = await diagnoseFailedCheck(delivery, job, failure)); }
        catch (error) { hold = heldBy(error); if (!hold) throw error; }
        const current = delivery.jobs.filter(entry => entry.id === job.id);
        if (current.length !== 1 || current[0] !== job || digest(job) !== jobBefore || digest(store.project) !== project ||
            store.state.paused !== paused || store.state.draining !== draining || digest(adoptionFor(store, job)) !== automation.adoption) return hold;
    }
    if (job.stage === 'merge' && job.status === 'watching' && !job.mergeAttempt && !job.mergeCommit) job.status = 'blocked';
    if (diagnosis) job.failedCheckDiagnosis = diagnosis;
    else if (job.failedCheckDiagnosis) job.failedCheckDiagnosis = { ...job.failedCheckDiagnosis, visible: false };
    job.detail = detail;
    return hold;
}
