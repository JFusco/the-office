import { workerHistory, type WorkerHistory, type WorkerLog } from './worker';
import { undated, type JobTimes } from './chronology';
import { commit, type Member } from './contract';
import { acceptedWriter, completedAfter } from './completed';
import { repairInventory } from './inventory';
import { restartTime } from './restart';
import type { ExaminedJob } from './scan';
import type { ResultsWindow } from './window';

const identifier = (value: unknown) => typeof value === 'string' && value.length <= 256 && !!value.trim();

function compatibleMode(stage: string, mode: string | undefined) {
    if (mode === undefined) return true;
    if (stage === 'draft') return mode === 'draft' || mode === 'board';
    if (stage === 'update-base') return mode === 'base-preflight';
    return mode === 'read' && ['review', 'lead-pr', 'implement', 'closeout'].includes(stage);
}

function boundRetry(w: ResultsWindow, job: ExaminedJob, dates: JobTimes) {
    const retry = job.retry, binding = retry?.binding;
    if (!binding) return;
    const stopped = dates.event(binding.stop);
    const withdrawn = w.date(retry.withdrawn?.stop, Infinity);
    // Stage entry clears job.stop. The entered binding retains its original time.
    const entered = job.status === 'working' && job.stop === undefined && identifier(binding.claim) &&
        binding.queuedAt !== undefined && undated(retry.nextAt);
    const beforeWriter = binding.stage === 'implement' && binding.mode === 'read';
    const candidate = beforeWriter
        ? binding.head === '' && commit.safeParse(job.candidateBase).success && !job.steps.some(step => step.stage === 'implement')
        : commit.safeParse(binding.head).success;
    if (!stopped || !dates.fallback || stopped > dates.fallback || (!entered && binding.stop !== job.stop?.at) ||
        binding.job !== job.id || !identifier(binding.stage) || binding.stage !== retry.stage || binding.stage !== job.stage ||
        !compatibleMode(binding.stage, binding.mode) ||
        binding.head !== retry.head || binding.head !== job.head || !candidate ||
        (binding.pr !== undefined && binding.pr !== job.pr) || binding.branch !== job.branch || binding.worktree !== job.worktree ||
        (retry.withdrawn !== undefined && (!withdrawn || withdrawn === stopped))) return w.invalid();

    // The planner saves a binding before the timer fires, then queues it before a claim enters.
    if (!undated(retry.nextAt)) return;
    if (binding.queuedAt !== undefined) {
        // Queueing and claiming preserve the update time of the preceding stop.
        const queued = w.date(binding.queuedAt);
        if (!queued || queued < stopped) return w.invalid();
        if (!identifier(binding.claim)) return;
        return queued;
    }
    if (!retry.exhausted) return stopped;
}

function published(repair: ExaminedJob['ciRepairs'][number], head: string) {
    if (repair.plan === undefined) return (repair.repairedHead ?? repair.head) === head;
    switch (repair.plan?.kind) {
        case 'commit-messages': return repair.repairedHead === head && repair.head !== head;
        case 'pr-metadata':
        case 'retry': return repair.head === head && repair.repairedHead === undefined;
        default: return false;
    }
}

function repairTime(w: ResultsWindow, job: ExaminedJob, dates: JobTimes, log: WorkerLog, history: WorkerHistory) {
    let latest = boundRetry(w, job, dates);
    if (!job.ciRepairs.length && !job.writerRestarts.length) return latest;
    const { ci, restarts } = repairInventory(w, job);
    const writer = acceptedWriter(job, history);
    for (const repair of ci) {
        const at = dates.event(repair.startedAt);
        if (!at || repair.phase !== 'done' || !commit.safeParse(repair.head).success ||
            typeof repair.branch !== 'string' || !repair.branch || repair.branch !== job.branch || !commit.safeParse(job.head).success ||
            (repair.repairedHead !== undefined && repair.repairedHead !== job.head)) {
            w.invalid();
            continue;
        }
        // A source diagnosis is marked done when update-base is queued, before the writer runs.
        if (repair.plan?.kind === 'source') {
            if (repair.head === job.head || (job.repairReason !== undefined && job.repairReason !== 'ci') ||
                !completedAfter(writer, 'update-base', repair.head, at)) {
                w.invalid();
                continue;
            }
        } else if (!published(repair, job.head)) {
            w.invalid();
            continue;
        }
        if (!latest || at > latest) latest = at;
    }
    for (const restart of restarts) {
        const at = restartTime(w, job, dates, log, history, restart, writer);
        if (!at) { w.invalid(); continue; }
        if (!latest || at > latest) latest = at;
    }
    return latest;
}

export function jobMembers(w: ResultsWindow, job: ExaminedJob, dates: JobTimes, log: WorkerLog, history = workerHistory(w, job, dates, log)) {
    const members: Member[] = [];
    if (job.status === 'blocked' || job.status === 'interrupted') {
        const at = dates.fallback, stop = job.stop?.at === undefined ? at : dates.event(job.stop.at);
        if (!at || !stop || stop > at) w.invalid();
        else members.push({ source: 'worker', status: job.status, at, fallback: true, findings: [] });
    }
    const at = repairTime(w, job, dates, log, history);
    if (at) members.push({ source: 'worker', status: 'repair', at, fallback: true, findings: [] });
    return members;
}
