import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { harnessMayMerge } from '../../readiness/merge-ceiling';
import { targetTip } from '../../closeout/wiki-containment';
import { adoptionFor, redoFor } from './ledger';
import { executorActive, requeue } from './reconcile';
import { confirmedInventoryRun, inventoryEffect, matchesInventoryWait } from './wiki-inventory-binding';
import { recoverableInventoryClaim, inventoryEffectSnapshot } from './interrupted-inventory-claim';

/** Snapshot before verifyPR so an unavailable or displaced read cannot turn this wait into a stopped-card episode. */
export function observeInventoryWait(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, record = adoptionFor(store, job), redo = record && redoFor(record, job.pr, job.head);
    const wait = redo?.sameHead?.inventoryWait;
    if (!record || !redo || !wait || job.stage !== 'merge' || job.supersededWikiClose) return;
    const status = job.status, admission = wait.admitted;
    const current = () => job.stage === 'merge' && job.status === status && wait.admitted === admission &&
        matchesInventoryWait(job, record, redo, wait) && !!inventoryEffect(delivery, job, record, redo);
    if (!current()) return;
    return async (pr: any) => {
        if (!current()) return true;
        if (pr.merged_at || pr.state !== 'open' || pr.head?.sha !== wait.head) return false;
        const base = pr.base?.sha;
        if (pr.draft || pr.merged || pr.number !== wait.pr || pr.head?.ref !== job.branch ||
            pr.head.repo?.full_name !== store.project.repository || pr.base?.ref !== store.project.target ||
            pr.base.repo?.full_name !== store.project.repository || typeof base !== 'string' || !/^[a-f0-9]{40}$/.test(base)) return true;
        if (!await confirmedInventoryRun(delivery, job, record, redo)) return true;
        const tip = await targetTip(store, delivery.execute);
        if (!current() || !harnessMayMerge(store) || executorActive(delivery, job.pr)) return true;
        const recover = (status === 'interrupted' || status === 'blocked') && recoverableInventoryClaim(store, job, wait);
        if (base !== tip) {
            if (recover && assessDeliveryEligibility(store, job).eligible) store.transaction(() => {
                delete wait.admitted;
                job.status = 'watching';
                job.detail = `Wiki PR #${wait.pr} is still waiting for its inventory base ${base} to match target ${tip}.`;
                delete job.stop;
            });
        } else if (status === 'watching' && !admission || status === 'blocked' && recover) {
            const effects = inventoryEffectSnapshot(store, job);
            if (effects) store.transaction(() => {
                const detail = `Wiki PR #${wait.pr} inventory now matches target ${tip}; checking full containment.`;
                if (requeue(delivery, job, redo, detail)) wait.admitted = { aligned: base, effects };
            });
        }
        return true;
    };
}
