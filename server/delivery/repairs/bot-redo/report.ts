import { randomUUID } from 'node:crypto';
import { stopReason } from '../../pipeline/stop-reason';
import type { Store } from '../../../store/store';
import type { BotRedo, TicketJob } from '../../../../src/shared';

/** Waiting on the bot is never a stop. */
export function waitOnBot(job: TicketJob, detail: string): void {
    job.stage = 'merge'; job.status = 'watching'; job.detail = detail; delete job.stop;
}

/** Keep the first observation of an ongoing blocked episode. The redo logs a cause when it changes. */
export function reportStop(store: Store, job: TicketJob, redo: BotRedo, stop: string): void {
    const current = job.stop;
    const prior = current?.botRedo;
    const next = stopReason(new Error(stop), false, store.clock.now());
    const binding = { job: job.id, head: job.head, redoHead: redo.sha, cause: stop };
    // A matching historical stop keeps its original card key.
    const same = current && job.stage === 'merge' && job.status === 'blocked' &&
        (prior ? prior.job === binding.job && prior.head === binding.head && prior.redoHead === binding.redoHead && prior.cause === stop :
            job.head === redo.sha && job.detail === stop && redo.stop === stop &&
                current.kind === next.kind && Number.isFinite(Date.parse(current.at)));
    if (same) current.botRedo ??= binding;
    else job.stop = { ...next, botRedo: { ...binding, episode: randomUUID() } };
    job.stage = 'merge'; job.status = 'blocked'; job.detail = stop;
    if (redo.stop === stop) return;
    redo.stop = stop;
    store.emit('bot-redo-stopped', `${job.key}: ${stop}`, 'pm', job.key);
}

/** Both the first check and later observations report the same saved refusal. */
export function reportContainmentStop(store: Store, job: TicketJob, redo: BotRedo, reason: string): void {
    reportStop(store, job, redo, `Numbered wiki PR #${job.pr} stays open at ${redo.sha.slice(0, 7)} after run ${redo.run?.url}: ${reason}`);
}

/** What the job waits on for this head, in plain words. */
export function waitingDetail(job: TicketJob, redo: BotRedo): string {
    const at = `PR #${job.pr} at ${redo.sha.slice(0, 7)}`;
    if (redo.route === 'dependabot-rebase') return `Dependabot was asked to rebase ${at} with "@dependabot rebase"; waiting for its new head.`;
    if (redo.route === 'renovate-checkbox') return `Pin Courier's rebase box was checked on ${at}; Renovate rebases it on its next scheduled run.`;
    if (redo.route === 'renovate-requested') return `Pin Courier's rebase is already requested on ${at}; waiting for Renovate's next scheduled run.`;
    return `wiki-sync was asked to regenerate ${at} through ${redo.route}${redo.run ? ` (run ${redo.run.url})` : ''}; waiting for the run's new head.`;
}

export const UNAVAILABLE = (job: TicketJob, redo: BotRedo) =>
    `Pin Courier PR #${job.pr} conflicts at ${redo.sha.slice(0, 7)} and offers no single rebase control; its producer must rebase or recreate it.`;
