import { digest } from '../../../store/readback-evidence';
import { original } from '../attributed-writer/original';
import type { TicketJob } from '../../../../src/shared';

const stages = { writer: 'update-base', review: 'review', validate: 'validate', publish: 'draft', 'finish-draft': 'draft' } as const;

/** Pre-publication work stays stopped to schedulers which predate this grant. */
export function freshTargetRunnable(job: TicketJob) {
    const episode = job.freshTarget;
    if (!episode || !Object.hasOwn(stages,episode.phase)) return false;
    const { input } = episode;
    if (!input || input.kind !== 'original-stopped-update' || episode.id !== digest(input) ||
        episode.project !== original.project || episode.repository !== original.repository ||
        input.job !== original.job || job.id !== input.job || job.key !== original.key || job.pr !== input.pr ||
        input.pr !== original.pr || input.worker !== original.worker || input.claim !== original.claim ||
        input.published !== original.oldHead || input.retained !== original.head || input.checkedTarget !== original.targetHead ||
        episode.card.id !== job.stoppedCard?.id || episode.branch !== job.branch || episode.worktree !== job.worktree ||
        job.head !== (episode.integrated || input.published) || digest([job.stop,job.detail]) !== input.stopSha256) return false;
    return job.stage === stages[episode.phase as keyof typeof stages] && job.status === (episode.verifiedPush ? 'integrating-published' : episode.originalStatus);
}

export function claimedFreshTarget(job: TicketJob, claim: string) {
    return freshTargetRunnable(job) && job.freshTarget!.currentClaim === claim;
}
