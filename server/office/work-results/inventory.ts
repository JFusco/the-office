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
