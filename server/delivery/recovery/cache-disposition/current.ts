import type { TicketJob } from '../../../../src/shared';
import { approvedDecision, matchesDecision, subject } from './decision';
import { jobFingerprint } from './original';
import { historyInventory, type CacheStore } from './inventory';
import { outstandingObligation } from './obligations';

/** Derived from the owning project's current rows. A new obligation restores ordinary follow-up. */
export function currentCacheDisposition(store: CacheStore, job: TicketJob) {
    const receipt = store.state.workflowCacheDisposition;
    if (!receipt || job.id !== subject.job || store.project.id !== subject.project || store.project.repository !== subject.repository) return;
    try {
        const binding = approvedDecision();
        if (matchesDecision(receipt, binding, job.mergeCommit) && binding.cacheRuns.length === 1 && binding.cacheRuns[0] === subject.run &&
            store.state.coordination?.jobs?.filter(j => j.key === job.key && j.status !== 'cancelled').length === 1 &&
            jobFingerprint(job) === binding.jobDigest && historyInventory(store, job) === binding.inventoryDigest &&
            !outstandingObligation(store, job, receipt.delivery)) return receipt;
    } catch { /* An incomplete current read cannot end active follow-up. */ }
}
