import type { WorkTime } from '../../../src/shared';
import { undated, type JobTimes } from './chronology';
import type { Member } from './contract';
import type { ExaminedJob } from './scan';
import type { ResultsWindow } from './window';

type Step = ExaminedJob['steps'][number];
/** An unread log cannot rule out conflicting ownership of a work ID. */
export type WorkerLog = ReadonlyMap<string, WorkTime | null> | undefined;

// These reports retain the ID of the worker that supplied the underlying result.
const dispatchedStage = new Map([
    ['review-refused', 'review'], ['repair-diagnosis', 'review'],
    ['release-marker-return', 'implement'], ['release-marker-correction', 'implement'],
    ['conflict-readback', 'draft'], ['validate', 'validation-readback'],
    ['prepare-pr', 'preparation-readback'], ['closeout-readback', 'closeout-original-readback'],
]);

function matchesStage(stage: string | undefined, report: string) {
    if (stage === undefined) return true;
    if (typeof stage !== 'string' || !stage) return false;
    const name = stage.replace(/^github-/, '');
    return name === report || name === dispatchedStage.get(report);
}

function sameReport(a: Step, b: Step) {
    const left = a.findings, right = b.findings;
    return a.stage === b.stage && a.result?.outcome === b.result?.outcome && a.result?.commit === b.result?.commit &&
        left && right && left.length === right.length &&
        left.every((finding, i) => finding?.id === right[i]?.id && finding?.status === right[i]?.status);
}

// The oldest copy owns the recorded position. A conflicting copy voids the attempt.
function references(job: ExaminedJob) {
    const byWorker = new Map<string, Step | null>();
    if (!job.workerLinksComplete) return byWorker;
    for (let i = job.steps.length - 1; i >= 0; i--) {
        const step = job.steps[i], id = step.workerId;
        if (!id) continue;
        const first = byWorker.get(id);
        if (first === undefined) byWorker.set(id, step);
        else if (first && !sameReport(first, step)) byWorker.set(id, null);
    }
    return byWorker;
}

export function workerTime(w: ResultsWindow, worker: WorkTime | undefined, requested?: string, substitute?: string) {
    const fallback = undated(worker?.endedAt);
    const at = fallback ? substitute : w.date(worker?.endedAt, Infinity);
    if (!at || !requested || at < requested) return;
    const start = w.date(worker?.startedAt, fallback ? undefined : Infinity);
    if (worker?.startedAt !== undefined && (!start || start < requested || start > at)) return;
    return { at, fallback, start };
}

export function* attempts(w: ResultsWindow, job: ExaminedJob, dates: JobTimes, log: WorkerLog, claims = references(job)) {
    // The scan visits newest first. Compare findings in recorded attempt order.
    for (let i = job.steps.length - 1; i >= 0; i--) {
        const step = job.steps[i], { workerId, result } = step;
        let worker: WorkTime | undefined;
        if (workerId !== undefined) {
            const first = typeof workerId === 'string' && claims.get(workerId);
            if (!first) { w.invalid(); continue; }
            if (first !== step) continue;
            const row = log?.get(workerId);
            if (!row || !job.key || row.ticket !== job.key || row.requestId !== job.id || !matchesStage(row.stage, step.stage)) {
                w.invalid();
                continue;
            }
            worker = row;
        }
        if (!result || !['blocked', 'reroute', 'passed', 'failed'].includes(result.outcome)) { w.invalid(); continue; }
        let status: Member['status'] = result.outcome;
        if (worker && worker.completionAccepted !== true) {
            if (worker.completionAccepted !== undefined) w.invalid();
            if (worker.status === 'failed' || worker.status === 'blocked' || worker.status === 'interrupted') status = worker.status;
            else if (status === 'passed' && worker.status !== 'completed') { w.invalid(); continue; }
        }

        const time = workerTime(w, worker, dates.requested, dates.fallback);
        if (!time) { w.invalid(); continue; }
        const { at, fallback } = time;
        const visible = fallback || !!w.date(at);
        if (!visible) w.invalid();
        yield { step, result, status, at, visible, fallback, start: time.start };
    }
}

export function workerHistory(w: ResultsWindow, job: ExaminedJob, dates: JobTimes, log: WorkerLog) {
    const claims = references(job);
    return { claims, reports: [...attempts(w, job, dates, log, claims)] };
}

export type WorkerHistory = ReturnType<typeof workerHistory>;
