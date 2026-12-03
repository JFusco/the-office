import { historyOid } from './history-pin';
import { HistoryRefusal } from './history-budget';

const DAY = 86_400_000;
const windows = [['day', 1], ['week', 7], ['month', 28], ['quarter', 89], ['year', 365]] as const;

export async function targetUpdate(
    read: (path: string) => Promise<unknown>,
    target: string,
    merge: string,
    actor: string,
    mergedAt: string,
    now: number,
) {
    const time = Date.parse(mergedAt), age = now - time;
    const period = windows.find(([, days]) => age < days * DAY)?.[0];
    const unavailable = () => new HistoryRefusal('The actual target update at merge could not be established.');
    if (!period || age < 0 || typeof actor !== 'string' || !actor) throw unavailable();
    const ref = 'refs/heads/' + target;
    const query = new URLSearchParams({ activity_type: 'pr_merge', ref, time_period: period, direction: 'desc', per_page: '100' });
    let page: unknown;
    try { page = await read('activity?' + query); }
    catch (error) { if (error instanceof HistoryRefusal) throw error; throw unavailable(); }
    // A full page could hide another matching update. Filtering by actor would hide conflicting reports.
    if (!Array.isArray(page) || page.length >= 100 || page.some(row =>
        row?.ref !== ref || row.activity_type !== 'pr_merge' || !historyOid(row.after) ||
        typeof row.timestamp !== 'string' || !Number.isFinite(Date.parse(row.timestamp))))
        throw unavailable();
    const matching = page.filter(row => row.after === merge);
    const row = matching[0];
    if (matching.length !== 1 || !Number.isSafeInteger(row.id) || row.id <= 0 || row.actor?.login !== actor || Date.parse(row.timestamp) !== time ||
        !historyOid(row.before) || row.before === row.after) throw unavailable();
    return { before: row.before, id: row.id, timestamp: row.timestamp };
}
