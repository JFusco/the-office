import { currentHumanStop } from '../repairs/bot-redo/stale-publisher';
import { readBackRequests } from '../repairs/bot-redo/reconcile';
import { majorBranch } from '../intake/dependency-bots/major-lane';
import { verifyValidationReturn } from './major-upgrades/validation-return';
import { supplementalEnabled, supplementalGuard } from './major-upgrades/supplemental-assignment';
import { candidateReady, recheckDue } from './major-upgrades/recheck';
import { majorOwner, needsMajorReview, replacementHead, watchReplacement } from './major-upgrades/candidate';
import { routeMajor } from './major-upgrades/gate';
import { refusal as dependabotRefusal } from '../intake/dependabot/qualify';
import { pinCourier } from '../intake/dependency-bots/pin-courier';
import { observeAutomaticReturn } from '../stopped-card/automation-return';
import { adoptionFor, restoreRedos } from '../repairs/bot-redo/ledger';
import { LinkObservationConflict } from '../repairs/bot-redo/link-wait';
import { digest } from '../../store/readback-evidence';
import { nativeLinked } from '../repairs/bot-redo/recovery-reader';
import { assertDeliveryMayMutate } from '../harness/guards';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { assertAutomationEffects } from './automation-effects';
import { observeAutomationConflict } from './automation-conflict';
import { CurrentChecksFailed } from './current-checks-failed';
import { currentMergeChecks } from './github-check-selection';
import { harnessMayMerge } from './merge-ceiling';
import { openJobOwner } from '../intake/open-job-owner';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** Existing native bot qualification remains authoritative; titles alone never waive review. */
export async function automationMergePolicy(delivery: GitHubDelivery, job: TicketJob, pr: any): Promise<string | null> {
    const { store } = delivery;
    const records = store.state.coordination?.adoptions?.filter(a => a.pr === job.pr && `GH-${a.issue}` === job.key && a.status === 'adopted') || [];
    if (records.length !== 1 || !job.existingPR) return null;
    const bot = records[0].bot || 'dependabot';
    if (!['dependabot', 'pin-courier'].includes(bot)) return null;
    if (pr.number !== job.pr || !/^[a-f0-9]{40}$/.test(pr.head?.sha || '') || pr.head.sha !== job.head || pr.base?.ref !== store.project.target || pr.base?.repo?.full_name !== store.project.repository)
        throw Error('Automation PR head or target changed');
    if (bot === 'dependabot' && pr.user?.login !== 'dependabot[bot]') throw Error('Dependabot author changed');
    const refusal = await (bot === 'dependabot' ? dependabotRefusal(store, delivery.execute, pr) : pinCourier.refusal(store, delivery.execute, pr));
    if (refusal) {
        const detail = `Automation merge is blocked: ${refusal}`;
        if (bot === 'pin-courier') throw new LinkObservationConflict(detail);
        throw new Error(detail);
    }
    return bot;
}

/** Keep the hosted-check shortcut for ordinary automation only. */
export async function routeAutomationMerge(delivery: GitHubDelivery, job: TicketJob, stores?: () => import('../pipeline/dependencies').DependencyStores) {
    const automatic = job.stage === 'validate' && job.stoppedCard?.validation;
    const supplemental = job.stage === 'validate' && job.steps.some(s => s.supplementalQA || s.supplementalRefusal);
    if ((automatic || supplemental) && (!job.existingPR || !harnessMayMerge(delivery.store) || !needsMajorReview(delivery, job)))
        throw Error('Automatic validation no longer has major delivery authority');
    if (job.stage !== 'lead-pr' && !(job.stage === 'validate' && needsMajorReview(delivery, job))) return false;
    if (!job.existingPR || !harnessMayMerge(delivery.store)) return false;
    const head = job.head, pr = await delivery.verifyPR(job, true);
    await verifyValidationReturn(delivery, job, pr);
    if (supplemental && supplementalEnabled() && pr.head?.sha !== head) {
        if (!replacementHead(delivery, job, pr)) throw Error('Automation PR head or target changed');
        if (!await openJobOwner(delivery.store, delivery.execute, job)) throw Error('The issue lost its admitted owner');
        supplementalGuard(delivery, job, { head }, stores);
        majorOwner(delivery, job, pr, 'pin-courier');
        watchReplacement(job);
        return true;
    }
    // A new published head is accepted only by the existing bot identity/commit qualification.
    const candidate = { ...job, head: pr.head.sha };
    const bot = await automationMergePolicy(delivery, candidate, pr);
    const major = majorOwner(delivery, job, pr, bot);
    if (automatic && (!major || job.stoppedCard?.validation !== automatic)) throw Error('Automatic validation adoption changed');
    if (!bot) return false;
    assertDeliveryMayMutate(delivery.store, delivery.jobs, job, head);
    job.head = pr.head.sha; job.branch = pr.head.ref;
    delete job.reviewContext; delete job.reviewInputSha256;
    if (major) return routeMajor(delivery, job, pr, stores);
    job.stage = 'merge'; job.status = 'queued';
    job.detail = `${bot} PR goes directly to required GitHub checks and merge rules; no additional review or local QA cycle.`;
    delivery.store.emit('automation-merge-queued', job.detail, 'pm', job.key);
    return true;
}

/**
 * A bot's own rebase is requalified and checked on its new head, without falling back to a model cycle. A conflicted
 * head and its bot-owned redo are observed first (`automation-conflict.ts`).
 */
export async function observeAutomationMerge(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const returned = majorBranch(job.branch) && !pr.merged_at
        ? observeAutomaticReturn(delivery.store, delivery.execute, job) : undefined;
    if (returned && (currentHumanStop(job) || !await returned.recheck())) {
        const record = adoptionFor(delivery.store, job);
        if (record) {
            restoreRedos(delivery.store, record);
            if (record.redos) await readBackRequests(delivery, record, record.redos);
        }
        return true;
    }
    const mayMerge = harnessMayMerge(delivery.store);
    const conflict = mayMerge ? await observeAutomationConflict(delivery, job, pr).catch(error => {
        if (returned?.stopOnMove(error)) return true;
        throw error;
    }) : null;
    if (conflict !== null) return conflict;
    if (!nativeLinked(pr)) throw new Error('PR is not natively linked to this exact project issue');
    if (!mayMerge) return false;
    const adoption = digest(adoptionFor(delivery.store, job));
    const bot = await automationMergePolicy(delivery, { ...job, head: pr.head?.sha }, pr);
    const major = majorOwner(delivery, job, pr, bot);
    if (!bot) return false;
    if (pr.state !== 'open' || pr.draft || pr.mergeable !== true) throw Error('Automation PR waits for GitHub merge readiness');
    assertAutomationEffects(delivery.store, job);
    if (job.head !== pr.head.sha) {
        if (!assessDeliveryEligibility(delivery.store, job).eligible) throw Error('Automation head cannot change while delivery is held or owned');
        job.head = pr.head.sha; job.branch = pr.head.ref;
        delete job.reviewContext; delete job.reviewInputSha256;
    }
    if (major && !recheckDue(job, pr, delivery.store.clock.now())) return true;
    const snapshot = major ? digest(job) : '';
    try { await currentMergeChecks(delivery, job, pr); }
    catch (error) {
        if (error instanceof CurrentChecksFailed) error.automation = { bot, pr, adoption };
        throw error;
    }
    if (major && !await candidateReady(delivery, job, pr, snapshot, adoption)) return true;
    job.stage = 'merge'; job.status = 'queued';
    job.detail = major ? 'Hosted checks passed. Checking major upgrade evidence.' : 'Current-head GitHub checks passed; Office merge queued under Joe’s no-extra-review/QA direction.';
    return true;
}
