import { withoutPackageAgeDetail } from '../../../src/contracts/failed-check-diagnosis';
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
    const canonical = () => {
        const matches = delivery.jobs.filter(entry => entry.id === job.id);
        return matches.length === 1 && matches[0] === job;
    };
    const jobBefore = digest(job);
    if (!canonical() || failure.jobSnapshot !== jobBefore || job.head !== failure.head ||
        !['watching', 'blocked', 'interrupted'].includes(job.status) || job.mergeAttempt || job.mergeCommit || job.mergeApprovalRequired || job.parked) return;
    if (automation && (!adoption || botOf(adoption) !== automation.bot || digest(adoption) !== automation.adoption ||
        automation.pr.number !== job.pr)) return;

    let detail = selectedFailureSummary(failure, store.project.repository);
    let diagnosis: TicketJob['failedCheckDiagnosis'];
    let hold;
    if (allowSupplementalReads && job.stage === 'merge' && automation && ['pin-courier', 'dependabot'].includes(automation.bot)) {
        const project = digest(store.project), paused = store.state.paused, draining = store.state.draining;
        const { detail: priorDetail, failedCheckDiagnosis: priorDiagnosis } = job;
        try { ({ detail, diagnosis } = await diagnoseFailedCheck(delivery, job, failure)); }
        catch (error) { hold = heldBy(error); if (!hold) throw error; }
        if (!canonical()) return hold;
        if (digest(adoptionFor(store, job)) !== automation.adoption) {
            if (priorDiagnosis?.visible && job.failedCheckDiagnosis === priorDiagnosis) {
                job.failedCheckDiagnosis = { ...priorDiagnosis, visible: false };
                if (job.detail === priorDetail) job.detail = withoutPackageAgeDetail(priorDetail, priorDiagnosis.packageAge);
            }
            return hold;
        }
        if (job.failedCheckDiagnosis !== priorDiagnosis || digest(job) !== jobBefore || digest(store.project) !== project ||
            store.state.paused !== paused || store.state.draining !== draining) return hold;
    }
    if (job.stage === 'merge' && job.status === 'watching') job.status = 'blocked';
    if (diagnosis) job.failedCheckDiagnosis = diagnosis;
    else if (job.failedCheckDiagnosis) job.failedCheckDiagnosis = { ...job.failedCheckDiagnosis, visible: false };
    job.detail = detail;
    return hold;
}
