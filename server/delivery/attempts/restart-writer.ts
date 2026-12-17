import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { holdReason } from '../../office/project-holds';
import { processGroupAlive } from '../../workers/process';
import { harnessDelivers } from '../harness/scope';
import { ATTEMPT_DELAYS_MS, nextAttemptAt } from './attempt-backoff';
import { subjectKey } from '../../../src/contracts/incidents';
import { workKey } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { TicketJob, WorkTime } from '../../../src/shared';

/** Scope repair always carries a recovery record, which keeps its own handling. */
export const WRITER_STAGES: readonly string[] = ['implement', 'update-base'];

/** A run that stopped longer ago than this stays with its existing handling; nothing old restarts on a deploy. */
const MAX_STOPPED_MS = 6 * 60 * 60 * 1000;

/** A retry cannot fix a missing login, permission or owner. */
const NOT_RETRYABLE: readonly string[] = ['authentication', 'permission', 'ownership'];

/** A dead writer run and the accepted head a restart of it would start from. */
export interface StoppedWriter { work: WorkTime; accepted: string }

/** `released`: the attempt is past the ordinary allowance and funded by the job's repair release. */
export interface WriterRestartCandidate extends StoppedWriter { attempt: number; released: boolean }

export function latestWriterRun(store: Pick<Store, 'state'>, job: TicketJob): WorkTime | undefined {
    return store.state.workLog?.filter(entry => entry.requestId === job.id && entry.stage === `github-${job.stage}`).at(-1);
}

/** The same count, stop timestamp and inclusive deadline the harness uses for ordinary restarts. */
export function writerRestartCounts(job: TicketJob, accepted: string) {
    const attempts = job.writerRestarts?.filter(restart => restart.stage === job.stage && restart.accepted === accepted).length || 0;
    return { attempts, limit: ATTEMPT_DELAYS_MS.length };
}

export function ordinaryWriterRestart(job: TicketJob, work: WorkTime, accepted: string) {
    const { attempts, limit } = writerRestartCounts(job, accepted);
    const stoppedAt = Date.parse(work.endedAt || work.startedAt);
    if (!Number.isFinite(stoppedAt)) return null;
    return {
        attempts, limit, releaseDue: new Date(stoppedAt + ATTEMPT_DELAYS_MS.at(-1)!), deadline: new Date(stoppedAt + MAX_STOPPED_MS),
        due: nextAttemptAt(attempts, new Date(stoppedAt)),
    };
}

/** Whether the harness already abandoned this run and restarted its stage. */
export function writerRestarted(job: Pick<TicketJob, 'writerRestarts'>, workId: string): boolean {
    return !!job.writerRestarts?.some(restart => restart.workId === workId);
}

/** The latest unhandled process stop, excluding jobs and failures with their own disposition. */
export function stoppedWriterRun(store: Pick<Store, 'state'>, job: TicketJob): WorkTime | undefined {
    if (job.repairCycle || job.mergeAttempt || job.parked || job.baseRefreshResume) return;
    // A pending release-marker correction keeps its refused checkout for a person.
    if (Object.values(job.releaseMarkerReturns ?? {}).some(item => item.status === 'pending')) return;
    const work = latestWriterRun(store, job);
    if (typeof work?.id !== 'string' || !work.id.trim() || work.executionStatus || !['interrupted', 'failed'].includes(work.status) ||
        work.failure && NOT_RETRYABLE.includes(work.failure.category)) return;
    if (job.steps.some(step => step.workerId === work.id) || writerRestarted(job, work.id)) return;
    return work;
}

/**
 * A hands-off writer stage whose last run died (interrupted or failed, never a returned verdict)
 * and that nothing else owns: everything a restart requires short of its allowance. Saved facts
 * only. Null means other handling owns the job.
 */
export function stoppedWriter(store: Store, job: TicketJob, alive: (pid: number) => boolean = processGroupAlive): StoppedWriter | null {
    const state = store.state, accepted = job.head || job.candidateBase;
    if (!harnessDelivers(store, job) || !WRITER_STAGES.includes(job.stage) || !['blocked', 'interrupted'].includes(job.status)) return null;
    if (state.paused || state.draining || holdReason(store.project, job.key) || job.pr && holdReason(store.project, `GH-${job.pr}`) || !job.worktree || !job.branch || !accepted) return null;
    const work = stoppedWriterRun(store, job);
    if (!work || job.writerRestartDeclined?.workId === work.id) return null;
    // Only a process group the operating system reports gone is finished; a run that never started has none.
    if (work.failure?.dispatched !== false && (!work.processId || alive(work.processId))) return null;
    if (store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id)) return null;
    if (state.workLog?.some(entry => entry.requestId === job.id && ['running', 'stopping'].includes(entry.status))) return null;
    // A recovery request already aimed at this run owns it, whatever state that request is in.
    if (state.coordination?.requests?.some(request => request.key === job.key && (['queued', 'working'].includes(request.status) || request.head === work.id))) return null;
    const effects = store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[];
    if (effects.some(row => ['dispatching', 'uncertain'].includes(JSON.parse(row.body).status))) return null;
    return { work, accepted };
}

/** Whether the job holds an unspent repair release for exactly this subject, run, stage and accepted head. */
export function releaseFunds(store: Pick<Store, 'project'>, job: TicketJob, workId: string, accepted: string): boolean {
    const grant = job.repairRelease;
    return !!grant && !grant.consumedAt && grant.subject === subjectKey({ projectId: store.project.id, kind: 'delivery', id: job.id })
        && grant.workId === workId && grant.stage === job.stage && grant.accepted === accepted;
}

/**
 * A stopped writer (see stoppedWriter) whose restart is due now. The ordinary allowance is three
 * restarts per stage and accepted head, each after its wait from the stop, within six hours of it;
 * an attempt it still holds is waited out. Once it is spent or the six hours have passed, only an
 * unspent repair release for this exact run, stage and accepted head grants one attempt more, the
 * last ordinary wait after the same stop. The caller still has to confirm the remote branch and PR
 * have not moved.
 */
export function writerRestartCandidate(store: Store, job: TicketJob, now: Date, alive: (pid: number) => boolean = processGroupAlive): WriterRestartCandidate | null {
    const stopped = stoppedWriter(store, job, alive);
    if (!stopped || protectedAlertOriginal(store,job)) return null;
    const { work, accepted } = stopped;
    const ordinary = ordinaryWriterRestart(job, work, accepted);
    if (!ordinary) return null;
    const { attempts, releaseDue, deadline, due } = ordinary, at = now.getTime();
    if (due && at <= deadline.getTime()) return at < due.getTime() ? null : { work, accepted, attempt: attempts + 1, released: false };
    if (!releaseFunds(store, job, work.id, accepted) || at < releaseDue.getTime()) return null;
    return { work, accepted, attempt: attempts + 1, released: true };
}

/** The stopped run is the harness's to restart, now or after its wait; other recovery stays out. */
export function writerRestartPending(store: Store, job: TicketJob, alive: (pid: number) => boolean = processGroupAlive): boolean {
    const work = latestWriterRun(store, job);
    if (!work) return false;
    // Judged at the last moment a restart could still be due for this run.
    return !!writerRestartCandidate(store, job, new Date(Date.parse(work.endedAt || work.startedAt) + MAX_STOPPED_MS), alive);
}
