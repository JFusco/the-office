import { settleRecoveryPush } from '../unsent-draft/receipt';
import { settleAttemptedReviewMove } from '../unsent-draft/read-final-move';
import { resumeUnsentDraft } from '../unsent-draft/resume';
import { checkEpisodeOwner } from './ownership';
import type { Execute } from '../../publication/original-git';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { ReleaseIdentity } from '../../../office/release-identity';

/** A repeat never launches another writer. A retired draft can read its original push and board operation. */
export async function resumeEpisode(store: Store, job: TicketJob, id: string, execute: Execute, release: () => ReleaseIdentity) {
    const episode = job.publishedTargets?.at(-1), d=job.unsentDraftRecovery;
    if (episode?.id !== id || episode.supersededAt || !d || d.completedAt || !['interrupted','blocked'].includes(job.status)) return;
    const identity = release();
    if (identity.status !== 'verified' || identity.commit !== episode.input.release) throw new Error('The episode release changed');
    if (d.push) {
        await settleRecoveryPush(store,job,execute);
        await settleAttemptedReviewMove(store,job,execute);
    }
    await checkEpisodeOwner(store,job,execute);
    await resumeUnsentDraft(store,job.key,d.input,execute,release,true);
}
