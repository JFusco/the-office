import type { TicketJob } from '../../../src/shared';
import { WRITER_STAGES, writerRestartCounts } from './restart-writer';

/** An allowance is an upper bound. Only the harness can determine eligibility after a stop. */
export function writerRestartInstruction(job: TicketJob, ordinary: boolean): string {
    const accepted = job.head || job.candidateBase;
    const { attempts, limit } = writerRestartCounts(job, accepted || '');
    const remaining = Math.max(0, limit - attempts);
    const budget = ordinary && accepted && WRITER_STAGES.includes(job.stage)
        ? `At most ${remaining} ordinary harness ${remaining === 1 ? 'restart remains' : 'restarts remain'} for this stage and accepted commit. A restart is not guaranteed.`
        : '';
    const last = job.writerRestarts?.filter(restart => restart.stage === job.stage).at(-1);
    if (!last || last.accepted !== accepted) return budget;
    return [budget, `RESTARTED ATTEMPT: an earlier run of this stage stopped before finishing. The worktree was reset to the accepted commit ${last.accepted}. ${last.ref ? `Its unfinished work is kept at local ref ${last.ref} (read it with git show or git diff ${last.accepted} ${last.ref}); reuse what is sound, and do not assume it was correct or complete.` : 'It left no changes behind.'} Do the stage in full from this commit.`].filter(Boolean).join('\n');
}
