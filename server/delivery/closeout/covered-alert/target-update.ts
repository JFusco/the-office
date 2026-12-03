import { historyOid } from './history-pin';
import { HistoryRefusal } from './history-budget';

const DAY = 86_400_000;
const windows = [['day', 1], ['week', 7], ['month', 28], ['quarter', 89], ['year', 365]] as const;
const pageLimit = 100;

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
    const query = new URLSearchParams({ activity_type: 'pr_merge', ref, time_period: period, direction: 'desc', per_page: String(pageLimit) });
    let page: unknown;
    try { page = await read('activity?' + query); }
    catch (error) { if (error instanceof HistoryRefusal) throw error; throw unavailable(); }
    if (!Array.isArray(page) || page.length > pageLimit || page.some(row =>
        row?.ref !== ref || row.activity_type !== 'pr_merge' || !historyOid(row.after) ||
        typeof row.timestamp !== 'string' || !Number.isFinite(Date.parse(row.timestamp))))
        throw unavailable();
    // An ordered full page must extend past the merge timestamp to cover all ties.
    if (page.length === pageLimit) {
        const timestamps = page.map(row => Date.parse(row.timestamp));
        if (!(timestamps[pageLimit - 1] < time) ||
            timestamps.some((timestamp, index) => index > 0 && !(timestamps[index - 1] >= timestamp)))
            throw unavailable();
    }
    // Count every occurrence of the landing SHA, including reports with conflicting actors or timestamps.
    const matching = page.filter(row => row.after === merge);
    const row = matching[0];
    if (matching.length !== 1 || !Number.isSafeInteger(row.id) || row.id <= 0 || row.actor?.login !== actor || Date.parse(row.timestamp) !== time ||
        !historyOid(row.before) || row.before === row.after) throw unavailable();
    return { before: row.before, id: row.id, timestamp: row.timestamp };
}
