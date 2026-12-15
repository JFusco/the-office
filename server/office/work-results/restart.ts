import type { JobTimes } from './chronology';
import { completedAfter, type acceptedWriter } from './completed';
import { commit } from './contract';
import type { ExaminedJob } from './scan';
import type { ResultsWindow } from './window';
import { workerTime, type WorkerHistory, type WorkerLog } from './worker';

export function restartTime(
    w: ResultsWindow, job: ExaminedJob, dates: JobTimes, log: WorkerLog, history: WorkerHistory,
    restart: ExaminedJob['writerRestarts'][number], writer: ReturnType<typeof acceptedWriter>,
) {
    const { workId, stage, accepted } = restart;
    if (!log || !job.workerLinksComplete || history.claims.has(workId) ||
        (stage !== 'implement' && stage !== 'update-base') || !commit.safeParse(accepted).success) return;
    const worker = log.get(workId);
    const current = stage === job.stage && accepted === (job.head || job.candidateBase);
    const event = dates.event(restart.at);
    // A historical record without a retained worker can only use the original, unchanged binding.
    if (worker === undefined) return current ? event : undefined;
    if (!worker || !job.key || worker.requestId !== job.id || worker.ticket !== job.key ||
        (worker.stage !== undefined && worker.stage !== 'github-' + stage) ||
        (worker.status !== 'interrupted' && worker.status !== 'failed') ||
        worker.executionStatus !== undefined || worker.completionAccepted !== undefined) return;

    const at = event ?? w.date(restart.at);
    const stopped = workerTime(w, worker, dates.requested, at);
    if (!at || !stopped || stopped.at > at) return;
    if (current && event) return event;
    if (stopped.fallback || !worker.stage) return;
    if (!current) return event && completedAfter(writer, stage, accepted, event) ? event : undefined;

    // Queueing a stopped writer leaves updatedAt at the end of the previous attempt.
    if ((job.status === 'queued' || job.status === 'working') && dates.updated && stopped.at <= dates.updated && dates.updated < at) return at;
}
