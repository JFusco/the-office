import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { CandidateRemoval } from './remove-candidate';
/** Records the cleanup outcome on the job; a pending reason is reported once and retried by the poll. */
export function recordCandidateCleanup(store: Store, job: TicketJob, outcome: CandidateRemoval | Error) {
    const at = new Date().toISOString();
    if (!(outcome instanceof Error)) {
        const parts = [outcome.worktree && 'worktree', outcome.local && 'local branch', outcome.remote && 'remote branch'].filter(Boolean);
        const kept = [outcome.keptLocal && 'local branch', outcome.keptRemote && 'remote branch'].filter(Boolean);
        const detail = outcome.skipped ? `Candidate not removed: ${outcome.skipped}.` :
            parts.length ? `Removed the candidate ${parts.join(', ')}.` : kept.length ? '' : 'No candidate worktree or branch remained.';
        job.candidateCleanup = { status: outcome.skipped ? 'skipped' : 'done', detail, at, ...(outcome.created ? { created: true } : {}) };
        if (outcome.keptLocal) job.candidateCleanup.keptLocal = true;
        if (outcome.keptRemote) job.candidateCleanup.keptRemote = true;
        if (kept.length) {
            const reason = outcome.keptRemote ? '' : ' because inclusion in the target was not proven';
            job.candidateCleanup.detail = [detail, `Kept ${kept.join(' and ')} ${job.branch} for recovery${reason}.`].filter(Boolean).join(' ');
        }
        return;
    }
    const detail = String(outcome);
    if (job.candidateCleanup?.status === 'pending' && job.candidateCleanup.detail === detail)
        return;
    job.candidateCleanup = { status: 'pending', detail, at };
    store.emit('candidate-cleanup-pending', `${job.key}: candidate cleanup is pending: ${detail}`, 'pm', job.key);
}
