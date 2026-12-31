import { LINK_RESTORED_AWAITING_OBSERVATION, LinkObservationConflict, linkRepairEpisode, MISSING_NATIVE_LINK } from '../repairs/bot-redo/link-wait';
import { executorActive, observeRedos } from '../repairs/bot-redo/reconcile';
import { majorReservation } from '../intake/dependency-bots/major-reservation';
import { externalMajor, settleMajors } from '../intake/dependency-bots/settle-major';
import { recheckMajorValidation } from '../readiness/major-upgrades/validation-recheck';
import { rememberMajorStop } from '../readiness/major-upgrades/recheck';
import { runtimeOnly } from '../../triage/work-authority';
import { observeHumanMoves } from '../stopped-card/observe-human-move';
import { observeAutomationMerge } from '../readiness/automation-merge';
import { CurrentChecksFailed } from '../readiness/current-checks-failed';
import { observeFailedMergeChecks } from './observe-failed-merge-checks';
import { checksReadAgain, resumeReviewedMerge } from '../readiness/github-check-selection';
import { refreshMergeReview } from '../readiness/refresh-merge-review';
import { applyReviewWait, readReviewWait } from '../readiness/review-wait';
import { returnDraftToPromotion } from '../publication/maintenance-verified-draft';
import { retireCompletedIssues } from '../recovery/owner-completion/observe';
import { retireInactiveDeliveries } from '../recovery/retire-unstarted-delivery';
import { retireExternalDeliveries } from '../recovery/retire-external-delivery';
import { retireBotClosedPRs } from '../intake/dependency-bots/retire-bot-closed-pr';
import { settleOwnerMergedStopped } from './owner-merged-stopped';
import { conflictOnlyAssessment } from '../repairs/conflict-repair';
import { refreshConflicted, refreshEligible } from '../repairs/refresh-conflicted';
import { refreshStoppedConflicts } from '../repairs/refresh-stopped-conflicts';
import { deliveryInputSha256, deliveryResearchContext, deliveryResearchSha256 } from '../../github/github-context';
import { restartStoppedWriters } from '../attempts/restart-stopped-writers';
import { resumeProviderReviews } from '../parking/resume-provider-review';
import { observeMetadataParks } from '../parking/observe-metadata-parks';
import type { QuotaHold } from '../../github/quota-governor';
import { queueMergeNotice } from '../../conversations/notifications';
import { withoutPackageAgeDetail } from '../../../src/contracts/failed-check-diagnosis';
import type { GitHubDelivery } from './github-delivery';
import type { DependencyStores } from './dependencies';

export async function observe(this: GitHubDelivery, dependencyStores?: () => DependencyStores, inventory?: import('../intake/shared-pr-inventory').PullInventory | false) {
    const background = !runtimeOnly(this.store.state.coordination!);
    // A step outside `background` reads only the jobs this project may run (`observableJobs`), so it also serves a
    // project in runtime-only triage. wiki/guides/office-process.md ("Runtime-only triage") lists the ones that stay out.
    if (background) await retireBotClosedPRs(this);
    if (inventory !== false) await settleMajors(this, dependencyStores, inventory);
    if (background) await retireInactiveDeliveries(this);
    await retireExternalDeliveries(this);
    await settleOwnerMergedStopped(this, dependencyStores);
    if (background) {
        await resumeProviderReviews(this);
        await observeMetadataParks(this);
    }
    await retireCompletedIssues(this, dependencyStores);
    await restartStoppedWriters(this);
    if (background) await refreshStoppedConflicts(this);
    let supplementalHold: QuotaHold | undefined;
    for (const job of this.observableJobs().filter(j => j.status === 'watching' || j.stage === 'merge' && ['blocked', 'interrupted'].includes(j.status))) {
        rememberMajorStop(job);
        const { detail: priorDetail, failedCheckDiagnosis: priorDiagnosis, status, stage } = job;
        try {
            const p = await this.verifyPR(job);
            const major = (p.merged_at || p.state === 'closed') && externalMajor(this.store, job);
            if (major) {
                const current = () => {
                    const subject = majorReservation(this.store.state, major, true);
                    return !!subject && p.state === 'closed' && p.number === job.pr && p.html_url === subject.url &&
                        p.head?.ref === subject.evidence.branch && subject.job === job && !subject.conflict &&
                        !this.store.state.paused && !this.store.state.draining && job.status === status && job.stage === stage &&
                        this.observableJobs().includes(job) && externalMajor(this.store, job) === major && !executorActive(this, job.pr);
                };
                if (p.state === 'closed') await observeRedos(this, job, p, major, false, current);
                continue;
            }
            if (p.merged_at) {
                job.status = 'watching';
                job.mergeCommit = p.merge_commit_sha;
                const linkedIssue = await this.api(`issues/${Number(job.key.slice(3))}`);
                queueMergeNotice(this.store, { key: job.key, deliveryId: job.id, prUrl: job.prUrl || p.html_url, mergeCommit: p.merge_commit_sha, mergedAt: p.merged_at, summary: 'GitHub Actions are monitored separately by the Office.', pr: { title: p.title, body: p.body }, assignees: (linkedIssue.assignees || []).map((u: any) => ({ id: u.login })), reporter: linkedIssue.user ? { id: linkedIssue.user.login } : undefined });
                const runs = await this.api(`actions/runs?head_sha=${encodeURIComponent(p.merge_commit_sha)}&per_page=100`);
                const actual = runs.workflow_runs?.filter((r: any) => r.head_sha === p.merge_commit_sha && r.event === 'push' && r.head_branch === this.store.project.target);
                if (!actual?.length) {
                    job.detail = 'Merged; waiting for GitHub Actions on the merge commit.';
                    continue;
                }
                if (runs.total_count > 100)
                    throw new Error('Merge Actions pagination is incomplete');
                if (actual.some((r: any) => r.status !== 'completed')) {
                    job.detail = 'Merged; GitHub Actions are running.';
                    continue;
                }
                if (actual.some((r: any) => !['success', 'skipped', 'neutral'].includes(r.conclusion))) {
                    if (job.ciFollowupKey) {
                        const repair = this.jobs.find(j => j.key === job.ciFollowupKey);
                        if (repair?.status === 'completed') {
                            job.stage = 'closeout';
                            job.status = 'queued';
                            job.detail = `Original merge checks failed; follow-up ${repair.key} was merged and verified. Morgan will close out with the recovery chain, preserving the original failed runs.`;
                        }
                        else {
                            job.stage = 'ci-recovery';
                            job.status = 'watching';
                            job.detail = `Waiting for ${job.ciFollowupKey} to repair the original merge failure; original failed Actions remain recorded.`;
                        }
                    }
                    else {
                        job.stage = 'ci-recovery';
                        job.status = 'queued';
                        job.detail = 'Morgan will diagnose the exact merge-commit failure and create or adopt its scoped repair delivery. No workflow run is blindly retried.';
                    }
                }
                else {
                    job.stage = 'closeout';
                    job.status = 'queued';
                    job.detail = 'Merge Actions passed; Morgan will verify issue closure and finish the board update.';
                }
                this.store.emit('github-delivery-observed', job.detail, 'lead', job.key);
                continue;
            }
            if (job.mergeApprovalRequired && p.head.sha === job.head) {
                job.detail = `Sam’s current-head review is saved. Joe must approve merging PR #${job.pr}; no new review or merge was dispatched.`;
                continue;
            }
            if (job.mergeAttempt) {
                job.detail = 'Merge attempt has not been confirmed; Morgan must reconcile before any further write.';
                continue;
            }
            if (await observeAutomationMerge(this, job, p)) continue;
            if (refreshConflicted(this.store, job, p))
                continue;
            if(job.stage==='merge'&&['blocked','interrupted','watching'].includes(job.status)&&!job.mergeAttempt){if(!await refreshMergeReview(this,job,p))await resumeReviewedMerge(this,job,p);continue;}
            if (p.state !== 'open') {
                job.status = 'blocked';
                job.detail = 'PR closed without merge; needs Morgan’s reconciliation.';
                continue;
            }
            // Readiness changes (including draft -> ready) trigger a new Lead read,
            // never another implementation. API failures retain the previous state.
            const checks = await this.api(`commits/${p.head.sha}/check-runs?per_page=100`);
            if (checks.total_count > 100)
                throw new Error('PR checks pagination is incomplete');
            const statuses = await this.api(`commits/${p.head.sha}/status`);
            if (statuses.total_count > 100)
                throw new Error('PR status pagination is incomplete');
            const conflict = job.steps.filter(step => step.stage === 'lead-pr').at(-1)?.result;
            let conflictRepairError = '';
            if (p.mergeable === false && !refreshEligible(this.store, job, p) && conflict && conflict.commit === p.head.sha && conflictOnlyAssessment(conflict)) {
                try {
                    await this.queueConflictRepair(job.key);
                    continue;
                }
                catch (error) {
                    job.detail = conflictRepairError = `Conflict repair unavailable: ${String(error)}`;
                }
            }
            // A rejected conflict proof permits reassessment, never a CI writer fallback.
            if (!conflictRepairError && await this.queueCIRepair(job))
                continue;
            // A parked draft a maintenance run already reviewed and verified goes back to the prepare stage to be marked ready.
            if (!conflictRepairError && returnDraftToPromotion(this.store, job, p)) {
                this.store.emit('pr-promotion-queued', `${job.key}: ${job.detail}`, 'pm', job.key);
                continue;
            }
            const wait = conflictRepairError ? null : await readReviewWait(this, job, p, { checks, statuses });
            if (wait) {
                applyReviewWait(job, wait, this.store.clock.now());
                continue;
            }
            const parts = [p.head.sha, p.base.ref, p.base.sha, p.draft, p.mergeable, p.updated_at, deliveryInputSha256(this.store, job.key), checks.check_runs.map((c: any) => [c.id, c.status, c.conclusion]), statuses.state];
            const research = deliveryResearchContext(this.store, job.key).length ? deliveryResearchSha256(this.store, job.key) : undefined;
            if (research) parts.push(research);
            const fingerprint = JSON.stringify(parts);
            if (job.lastPRFingerprint !== fingerprint) {
                let previousResearch: string | undefined;
                try { previousResearch = JSON.parse(job.lastPRFingerprint || '[]')[9]; }
                catch { /* An unavailable prior fingerprint cannot establish unchanged research. */ }
                if (previousResearch !== research) delete job.reviewContext;
                job.lastPRFingerprint = fingerprint;
                job.status = 'queued';
                job.stage = 'lead-pr';
                job.detail = `PR changed; queued for Sam’s current-head review.${conflictRepairError ? ` ${conflictRepairError}` : ''}`;
            }
        }
        catch (error) {
            if (error instanceof CurrentChecksFailed) {
                const hold = await observeFailedMergeChecks(this, job, error, !supplementalHold);
                supplementalHold ??= hold;
            }
            else if (checksReadAgain(error)) {
                if (!(job.status === 'blocked' && job.stop?.majorCheck?.head === job.head)) job.status = 'watching';
                job.detail = `Waiting for current GitHub check coverage: ${error.message}`;
            }
            else {
                const wait = linkRepairEpisode(this.store.state, job);
                if (wait && !(error instanceof LinkObservationConflict) && String(error) !== MISSING_NATIVE_LINK &&
                    (!wait.restored || this.store.clock.now().getTime() < Date.parse(wait.deadline))) continue;
                if (job.stage === 'merge' && job.status === 'watching' && !job.mergeAttempt && !job.mergeCommit) job.status = 'blocked';
                job.detail = `PR observation unavailable: ${String(error)}`;
            }
        }
        finally {
            if (job.stage === 'merge' && job.status === 'blocked' && job.detail === LINK_RESTORED_AWAITING_OBSERVATION)
                job.detail = 'Native issue link restored. The replacement is still blocked at merge.';
            // An applied result replaces the record. A discarded result leaves the prior evidence to withdraw here.
            if (priorDiagnosis && job.failedCheckDiagnosis === priorDiagnosis) {
                if (priorDiagnosis.visible) job.failedCheckDiagnosis = { ...priorDiagnosis, visible: false };
                if (job.detail === priorDetail) job.detail = withoutPackageAgeDetail(priorDetail, priorDiagnosis.packageAge);
            }
        }
    }
    await observeHumanMoves(this);
    for (const job of this.observableJobs()) {
        if (['validate', 'lead-pr'].includes(job.stage) && job.status === 'blocked') await recheckMajorValidation(this, job);
    }
}
