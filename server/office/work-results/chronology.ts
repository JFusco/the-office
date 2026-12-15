import type { ExaminedJob } from './scan';
import type { ResultsWindow } from './window';

/** Canonical UTC for both monitor provenance and the results window. */
export function instant(input: unknown, now: number, age = Infinity) {
    if (typeof input !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(input)) return;
    const value = Date.parse(input);
    if (!Number.isFinite(value) || value > now || value < now - age) return;
    const iso = new Date(value).toISOString();
    if (iso === input || iso.replace('.000Z', 'Z') === input) return iso;
}

export const undated = (value: unknown) => value === undefined || value === '';

export function jobTimes(w: ResultsWindow, job: ExaminedJob) {
    const requested = w.date(job.requestedAt, Infinity);
    const updated = undated(job.updatedAt) ? requested : w.date(job.updatedAt, Infinity);
    const fallback = requested && w.date(requested) && updated && updated >= requested ? updated : undefined;
    function event(value: unknown) {
        const at = w.date(value);
        if (at && requested && requested <= at && (undated(job.updatedAt) || (updated && at <= updated))) return at;
    }
    return { requested, updated, fallback, event };
}

export type JobTimes = ReturnType<typeof jobTimes>;
