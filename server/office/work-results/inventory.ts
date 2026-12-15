import type { ExaminedJob } from './scan';
import type { ResultsWindow } from './window';

// Compare only the fields used as evidence. An identical copy supplies no additional event.
function distinct<T extends object>(w: ResultsWindow, rows: T[], key: (row: T) => string, same: (a: T, b: T) => boolean) {
    const byId = new Map<string, T | null>();
    for (const row of rows) {
        const id = key(row);
        if (typeof id !== 'string' || id.length > 256 || !id.trim()) { w.invalid(); continue; }
        const prior = byId.get(id);
        if (prior === undefined) byId.set(id, row);
        else if (prior && !same(prior, row)) {
            byId.set(id, null);
            w.invalid();
        }
    }
    return [...byId.values()].filter(row => row !== null);
}

export function repairInventory(w: ResultsWindow, job: ExaminedJob) {
    const ci = distinct(w, job.ciRepairs, row => row.id, (a, b) =>
        a.head === b.head && a.branch === b.branch && a.startedAt === b.startedAt &&
        a.phase === b.phase && a.repairedHead === b.repairedHead && (a.plan === undefined) === (b.plan === undefined) && a.plan?.kind === b.plan?.kind);
    const restarts = distinct(w, job.writerRestarts, row => row.workId, (a, b) =>
        a.stage === b.stage && a.accepted === b.accepted && a.at === b.at);
    return { ci, restarts };
}

// A missing worker row is usable only when the charged project inventory
// establishes one owner. Do not revisit the unbounded source arrays.
export function restrictRestarts(w: ResultsWindow, jobs: ExaminedJob[], complete: boolean) {
    if (!jobs.some(job => job.writerRestarts.length)) return;
    const owners = new Map<string, ExaminedJob | null>();
    function claim(job: ExaminedJob, id: string) {
        const owner = owners.get(id);
        owners.set(id, owner === undefined || owner === job ? job : null);
    }
    for (const job of jobs) {
        for (const step of job.steps) if (step.workerId) claim(job, step.workerId);
        for (const restart of job.writerRestarts) claim(job, restart.workId);
    }
    for (const job of jobs) {
        job.writerRestarts = job.writerRestarts.filter(restart => {
            if (complete && owners.get(restart.workId) === job) return true;
            w.invalid();
            return false;
        });
    }
}
