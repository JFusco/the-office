/**
 * The IT diagnostics a worker prompt carries, serialized under a fixed character budget. The full context lists
 * one follow-up per unresolved investigation, again in each retained report, so its size follows the project's
 * history; a long investigation chain on Dec 5 pushed an investigation prompt past the provider's 1,048,576-character
 * input limit. Within the budget, the assignment's own follow-up is kept first, then follow-ups that are not
 * investigations, then the newest investigations. Follow-ups and retry budgets left out are counted; earlier
 * reports are reduced to their time and follow-up count.
 */
export const DIAGNOSTICS_CHARACTER_LIMIT = 16000;
const DETAIL_LIMIT = 400, RETRY_BUDGETS_KEPT = 20;

interface FollowUp { id: string; detail?: string }
interface Diagnostics {
    current: { followUps: readonly FollowUp[]; projectId?: string; checkedAt?: string; fresh?: boolean; status?: string };
    history: readonly { id: string; at: string; followUps: readonly unknown[] }[];
    retryBudgets: readonly unknown[];
}

const shortened = <T extends FollowUp>(item: T): T => typeof item.detail === 'string' && item.detail.length > DETAIL_LIMIT ? { ...item, detail: `${item.detail.slice(0, DETAIL_LIMIT - 1)}…` } : item;

/**
 * JSON for the prompt, at most `limit` characters. `own` names the assignment's own follow-up: its id, or a test
 * for a run whose request id is not the follow-up's id (Harper's hand-off about an investigation).
 */
export function boundedDiagnostics(diagnostics: Diagnostics, own: string | ((id: string) => boolean) = '', limit = DIAGNOSTICS_CHARACTER_LIMIT): string {
    const whole = JSON.stringify(diagnostics);
    if (whole.length <= limit) return whole;
    const followUps = diagnostics.current.followUps, isOwn = typeof own === 'string' ? (id: string) => id === own : own;
    const mine = new Set(followUps.filter(item => isOwn(item.id)));
    // Own first, then every follow-up that is not an investigation (a recovery or a delivery waiting on someone: few,
    // and never part of a chain), then investigations newest first. Kept items return to their saved order.
    const rest = followUps.filter(item => !mine.has(item)), chained = (item: FollowUp) => item.id.startsWith('investigation:');
    const priority = [...mine, ...rest.filter(item => !chained(item)), ...rest.filter(chained).reverse()];
    const retryBudgets = diagnostics.retryBudgets.slice(-RETRY_BUDGETS_KEPT);
    const history = diagnostics.history.map(report => ({ id: report.id, at: report.at, followUpCount: report.followUps.length }));
    const build = (count: number) => {
        const kept = new Set(priority.slice(0, count));
        return JSON.stringify({ ...diagnostics,
            current: { ...diagnostics.current, followUps: followUps.filter(item => kept.has(item)).map(shortened) },
            history, retryBudgets,
            omitted: { followUps: followUps.length - kept.size, retryBudgets: diagnostics.retryBudgets.length - retryBudgets.length, historyFollowUps: 'counted only', followUpDetail: `at most ${DETAIL_LIMIT} characters each`, limit } });
    };
    let low = 0, high = priority.length;
    while (low < high) { const middle = Math.ceil((low + high) / 2); if (build(middle).length <= limit) low = middle; else high = middle - 1; }
    const bounded = build(low);
    if (bounded.length <= limit) return bounded;
    // Even with no follow-up listed the remaining fields did not fit (a long service description, say): the fixed
    // status remains, with the assignment's own follow-up and the counts of what was left out when they fit.
    const { projectId, checkedAt, fresh, status } = diagnostics.current, reason = 'IT diagnostics exceeded the prompt budget';
    const summary = (kept: readonly FollowUp[]) => JSON.stringify({ current: { projectId, checkedAt, fresh, status, followUpCount: followUps.length, followUps: kept },
        omitted: { reason, followUps: followUps.length - kept.length, historyFollowUps: diagnostics.history.reduce((count, report) => count + report.followUps.length, 0),
            retryBudgets: diagnostics.retryBudgets.length, limit } });
    return [summary([...mine].slice(0, 1).map(shortened)), summary([])].find(text => text.length <= limit) ??
        JSON.stringify({ current: { projectId, checkedAt, fresh, status, followUpCount: followUps.length }, omitted: { reason, limit } }).slice(0, limit);
}
