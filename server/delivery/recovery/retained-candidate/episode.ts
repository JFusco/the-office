import { verifiedFailure } from '../published-target/failure-receipt';
import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { sealedHistory, sealedRefresh } from '../published-target/history';
import { retiredStageClaim } from '../published-target/retired-claim';
import { refreshRequirements } from '../stale-draft/stage';
import { retainedWriter } from './writer';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

/** Reconstruct the interrupted grant without changing the stage back from draft. */
export function retainedEpisode(store: Store, job: TicketJob, head: string) {
    const episode = job.publishedTargets?.at(-1), saved = job.staleDraftRefresh;
    if (!episode || !saved?.failure || !saved.writerClaim || saved.completedAt || saved.reviewStep || job.unsentDraftRecovery ||
        job.stage !== 'draft' || job.status !== 'interrupted') throw new Error('No interrupted published-target writer or review on this job.');
    const { input, previousRefresh } = episode;
    const expected = { ...previousRefresh.input, head: input.baseline, target: input.target, published: input.published,
        snapshot: input.snapshot, release: input.release };
    if (input.job !== job.id || input.pr !== job.pr || !job.existingPR || job.prUrl !== `https://github.com/${store.project.repository}/pull/${job.pr}` ||
        input.stop !== job.stoppedCard?.id || saved.project !== store.project.id || saved.repository !== store.project.repository ||
        saved.branch !== job.branch || saved.worktree !== job.worktree || saved.targetBranch !== store.project.target ||
        saved.previousTarget !== input.oldTarget || !isDeepStrictEqual(saved.input, expected) ||
        !isDeepStrictEqual(job.stop, saved.originalStop) || !isDeepStrictEqual(saved.originalStop, previousRefresh.originalStop) ||
        !isDeepStrictEqual(saved.card, previousRefresh.card) || !isDeepStrictEqual(job.stoppedCard.route, saved.card.route) ||
        saved.requirements !== refreshRequirements(store, job) || !job.approach?.checks.length ||
        episode.historyLength + Number(!!saved.writerStep) !== job.steps.length || !episode.historyLength ||
        saved.accepted !== digest(job.steps[episode.historyLength - 1]) || job.head !== (saved.integrated || input.baseline) ||
        !!saved.integrated !== !!saved.writerStep || saved.integrated && saved.integrated !== head || head === input.published)
        throw new Error('The saved recovery, original scope or accepted history changed.');
    sealedHistory(store, job);
    sealedRefresh(store, job, saved, job.steps.length);
    const writer = retainedWriter(store, job, 'update-base', saved.writerClaim);
    if (writer.result && (writer.result.commit !== head || writer.result.outcome !== 'passed' ||
        writer.result.prId !== job.pr || writer.result.branch !== job.branch || writer.result.worktree !== job.worktree))
        throw new Error('The native result does not match the retained candidate.');
    const stableFailure = episode.failedCandidate && verifiedFailure(episode.failedCandidate, writer.native, saved.failure, job.id, episode.id, head);
    const accepted = !!saved.writerStep, step = job.steps.at(-1)!;
    if (accepted && (!writer.result || step.workerId !== writer.info.id || step.nativeResultSha256 !== digest(writer.result) ||
        !isDeepStrictEqual(step.result, writer.result)) ||
        !accepted && (saved.reviewClaim || !episode.failedCandidate && writer.failure && writer.failure !== saved.failure.detail))
        throw new Error('The original worker has no matching accepted result or stop.');
    const reviewClaim = saved.reviewClaim && retiredStageClaim(store, job, 'review', saved.reviewClaim);
    return { episode, saved, writer, stableFailure, accepted, reviewClaim };
}
