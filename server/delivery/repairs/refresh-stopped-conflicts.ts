import { stalePublisher } from '../readiness/publisher-target';
import { isDeepStrictEqual } from 'node:util';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { metadataAppliesToHead } from '../publication/metadata-context';
import { assertAutomationEffects } from '../readiness/automation-effects';
import { refreshConflicted, refreshEligible, refreshSettled, stoppedPublisher } from './refresh-conflicted';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

const STOPPED = ['blocked', 'interrupted'];
/** Stops that must be reconciled on their own before any other work on the job. */
const OWN_RECONCILIATION = ['uncertain-effect', 'authority', 'source-closed'];

/**
 * The candidate the project refresh's cached row shows at this exact head and target, in the PR shape the refresh rules
 * read, or null; anything else costs no provider read. The cache holds no branch, so the job's own stands in until the
 * live read checks the actual one.
 */
function cachedCandidate(delivery: GitHubDelivery, job: TicketJob, stale: boolean) {
    const row = delivery.store.state.github?.prs.find(pr => pr.number === job.pr);
    if (!row || row.state !== 'open' || row.draft || row.head !== job.head || row.base !== delivery.store.project.target || row.mergeable !== stale) return null;
    return { state: row.state, draft: row.draft, merged_at: null, mergeable: stale, head: { sha: row.head, ref: job.branch }, base: { ref: row.base } };
}

/** Local state only: a stopped merge is considered here only for stale publisher recovery. */
function admissible(delivery: GitHubDelivery, job: TicketJob, stale: boolean): boolean {
    const { store } = delivery, now = store.clock.now();
    if ((!stale && job.stage !== 'lead-pr') || !assessDeliveryEligibility(store, job).eligible) return false;
    if (store.activeClaims().some(claim => claim.work.id === `ticket:${job.key}`) ||
        store.state.coordination?.requests?.some(request => request.key === job.key && ['queued', 'working'].includes(request.status))) return false;
    if (job.parked || job.prerequisites?.length || metadataAppliesToHead(store, job) || job.ciRepairs?.some(repair => repair.phase !== 'done') ||
        OWN_RECONCILIATION.includes(job.stop?.kind || '')) return false;
    if (repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now))) return false;
    try { assertAutomationEffects(store, job); }
    catch { return false; }
    return true;
}

/**
 * A cached conflict after a stopped readiness review, or a stale publisher candidate, triggers live verification.
 * The job must be unchanged and still admissible after the reads.
 * The refresh is the existing one (`refreshConflicted`): its eligible heads, base-update budget and settlement apply.
 */
export async function refreshStoppedConflicts(delivery: GitHubDelivery): Promise<void> {
    for (const job of [...delivery.jobs]) {
        if (!STOPPED.includes(job.status) || (job.stage !== 'lead-pr' && job.stage !== 'merge')) continue;
        const stale = stoppedPublisher(delivery.store, job) &&
            delivery.store.state.github?.prs.find(row => row.number === job.pr)?.mergeable === true;
        const cached = cachedCandidate(delivery, job, stale);
        // A job the refresh rules refuse on local state alone (its budget, head proof or merge authority) is never read.
        if (!cached || !admissible(delivery, job, stale) || !refreshSettled(delivery.store, job) || !refreshEligible(delivery.store, job, cached, false, true, stale)) continue;
        const prior = structuredClone(job);
        let pr: any;
        try {
            pr = await delivery.verifyPR(job, true);
            if (stale) {
                if (!await stalePublisher(delivery, job, pr)) continue;
                const last = await delivery.verifyPR(job, true);
                if (last.head?.sha !== prior.head || last.base?.sha !== pr.base.sha || last.updated_at !== pr.updated_at ||
                    last.merge_commit_sha !== pr.merge_commit_sha || last.mergeable_state !== 'clean' ||
                    last.number !== prior.pr || last.html_url !== prior.prUrl ||
                    last.draft !== false || last.merged !== false || last.merged_at !== null ||
                    last.head.repo?.full_name !== delivery.store.project.repository ||
                    last.body !== pr.body || last.user?.id !== pr.user?.id) continue;
                pr = last;
            }
        }
        catch { continue; }
        if (delivery.jobs.find(j => j.id === prior.id) !== job || !isDeepStrictEqual(job, prior) || !admissible(delivery, job, stale)) continue;
        try { refreshConflicted(delivery.store, job, pr, true, stale); }
        catch { /* A refused save rolls the job back as it was; a later candidate still gets its turn. */ }
    }
}
