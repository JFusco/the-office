import { publishedStep } from '../publication/published-step';
import type { Store } from '../../store/store';
import type { BoardUpdate, TicketJob } from '../../../src/shared';

const SHA = /^[a-f0-9]{40}$/;
const uncertainWriter = 'An update-base writer may already have started for the stopped board preflight';

/** Older unlinked steps must agree with the ordered workers and their saved input-head board starts. */
export function boardPreflightHistory(store: Store, job: TicketJob, pending: BoardUpdate[], originalStop = job.stop): string[] {
    const steps = job.steps.flatMap((step, index) => step.stage === 'update-base' ? [{ step, index }] : []);
    const workers = (store.state.workLog || []).filter(work => work.requestId === job.id && work.stage === 'github-update-base');
    if (!steps.length && !workers.length) return [];
    if (pending.length !== 1 || job.repairReason !== 'conflicts' || job.repairCycle?.pendingFindingIds?.length || job.stoppedBaseUpdate)
        throw new Error('The stopped board move is not an ordinary later conflict preflight');
    const moveAt = Date.parse(pending[0].at), stopAt = Date.parse(originalStop?.at || '');
    if (originalStop?.kind !== 'uncertain-effect' || !(stopAt >= moveAt))
        throw new Error('The original board dispatch and stop interval is unavailable');
    if (workers.some(work => work.status !== 'completed' || work.ticket !== job.key || work.role !== 'developer' ||
        !(Date.parse(work.startedAt) <= Date.parse(work.endedAt) && Date.parse(work.endedAt) < moveAt)))
        throw new Error(uncertainWriter);
    if (workers.length !== steps.length || new Set(workers.map(work => work.id)).size !== workers.length)
        throw new Error('Prior update-base writers and accepted results do not match');
    workers.sort((a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt));
    const publication = job.steps.findIndex(step => publishedStep(job, step, job.head));
    const commits: string[] = [];
    let priorEnd = -Infinity;
    for (const [i, { step, index }] of steps.entries()) {
        const { result } = step, work = workers[i], start = Date.parse(work.startedAt);
        const input = job.steps[index - 1]?.result.commit;
        const following = job.steps[index + 1];
        const board = job.boardUpdates?.some(update => {
            const at = Date.parse(update.at);
            return update.status === 'verified' && update.stage === 'update-base' && update.target.trim().toLowerCase() === 'in progress' &&
                update.head === input && priorEnd < at && at <= start && update.project === pending[0].project;
        });
        const published = result.prId === 0 && publication > index ||
            result.prId === job.pr && job.steps.slice(index + 1).some(saved => publishedStep(job, saved, result.commit));
        if (!board || !(priorEnd < start) || step.workerId && step.workerId !== work.id ||
            !published || result.outcome !== 'passed' || !SHA.test(result.commit) || result.commit === input ||
            result.branch !== job.branch || result.worktree !== job.worktree || !following ||
            !['review', 'validate', 'draft', 'lead-pr'].includes(following.stage) || following.result.commit !== result.commit ||
            following.result.branch !== job.branch || following.result.worktree !== job.worktree)
            throw new Error('Prior update-base result is not bound to a completed historical candidate');
        commits.push(result.commit);
        priorEnd = Date.parse(work.endedAt);
    }
    return commits;
}

export function assertNoBoardPreflightWriter(store: Store, job: TicketJob, dispatchAt: string): void {
    if (store.state.workLog?.some(work => work.requestId === job.id && work.stage === 'github-update-base' &&
        !(work.status === 'completed' && Date.parse(work.endedAt) < Date.parse(dispatchAt))))
        throw new Error(uncertainWriter);
}
