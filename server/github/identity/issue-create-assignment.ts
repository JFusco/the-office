import type { EffectIntent } from '../../../src/shared';
import type { Store } from '../../store/store';
import { savedAuthor } from './office-authors';

/** New producer records prove creation separately from assignment. A missing receipt can recover only its own writer and target. */
export function separateCreate(store: Store, issue: { number: number; html_url: string; user?: { login?: string } }, target: string, intentId?: string): boolean {
    if (issue.html_url !== `https://github.com/${store.project.repository}/issues/${issue.number}` || !Number.isSafeInteger(issue.number) || issue.number < 1) return false;
    const rows = store.db.prepare(`SELECT body FROM effects WHERE status IN ('dispatching','uncertain','verified')
        AND json_extract(body,'$.operation') = 'github-issue-create' AND json_extract(body,'$.target') = ?
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.authorization') = 'office-harness'
        AND json_extract(body,'$.payload.assignAfterCreate') = 1`).all(target, store.project.id) as { body: string }[];
    return rows.some(row => {
        const effect: EffectIntent = JSON.parse(row.body);
        const receipt = effect.receipt as { number?: number; url?: string } | null;
        const bound = receipt?.number === issue.number && receipt.url === issue.html_url;
        return savedAuthor(effect) === issue.user?.login && (bound || !receipt && effect.id === intentId && !!effect.dispatchedAt);
    });
}
