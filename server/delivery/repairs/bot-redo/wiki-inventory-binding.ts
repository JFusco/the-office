import type { BotRedo, DependabotAdoption, TicketJob, WikiInventoryWait } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { adoptionFor, matchesRedo, redoFor, type RedoPayload } from './ledger';
import { dispatchedRun } from './wiki-regenerate';

/** A redo allowance is shared across jobs. Its inventory wait belongs to the original dispatching job. */
export function inventoryEffect(delivery: GitHubDelivery, job: TicketJob, record: DependabotAdoption, redo: BotRedo) {
    const { store } = delivery;
    const effect = redo.effectId && store.getEffect<RedoPayload>(redo.effectId);
    if (!effect || effect.status !== 'verified' || effect.work.id !== job.id || !matchesRedo(store, record, redo, effect) ||
        !delivery.jobs.includes(job) || adoptionFor(store, job) !== record || redoFor(record, job.pr, job.head) !== redo ||
        redo.bot !== 'wiki-sync' || redo.route !== 'wiki-sync.yml' || redo.sameHead?.kind !== 'numbered' || redo.sameHead.proof ||
        redo.settled || redo.closed || redo.branch !== job.branch || effect.payload.target !== store.project.target ||
        job.supersededWikiClose || job.mergeAttempt || job.mergeCommit) return;
    return effect;
}

export function matchesInventoryWait(job: TicketJob, record: DependabotAdoption, redo: BotRedo, wait: WikiInventoryWait) {
    return redo.sameHead?.inventoryWait === wait && wait.job === job.id && wait.adoption === record.id && wait.pr === job.pr &&
        wait.head === job.head && wait.effect === redo.effectId && wait.run === redo.run?.id && wait.attempt === redo.run.attempt &&
        Number.isSafeInteger(wait.attempt) && wait.attempt > 0;
}

/** Use the raw provider attempt. A stored attempt or a later successful rerun cannot confirm this wait. */
export async function confirmedInventoryRun(delivery: GitHubDelivery, job: TicketJob, record: DependabotAdoption, redo: BotRedo) {
    const effect = inventoryEffect(delivery, job, record, redo), expected = redo.run;
    if (!effect || !expected?.attempt || expected.conclusion !== 'success') return;
    const run = await dispatchedRun(delivery, effect.payload, effect.receipt, effect.dispatchedAt);
    if (run?.status === 'completed' && run.conclusion === 'success' && run.id === expected.id && run.attempt === expected.attempt)
        return { run: run.id, attempt: expected.attempt };
}
