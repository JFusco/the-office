import { z } from 'zod';
import type { CheckResult } from './observed';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const commit = z.object({ sha });
const comparison = z.object({
    base_commit: commit, merge_base_commit: commit, status: z.string(),
    ahead_by: z.int().nonnegative(), behind_by: z.int().nonnegative(), total_commits: z.int().nonnegative(),
    commits: z.array(commit.extend({ parents: z.array(commit) })),
});

/** Check the entire retained linear window against the independently named endpoints.
 * Internal continuity proves neither publisher authenticity nor the meaning of a changed passage. */
export function checkUpstreamWindow(start: string, end: string, raw: unknown): CheckResult {
    const incomplete: CheckResult = { result: 'unknown', reason: 'The complete upstream range is unavailable.' };
    const mismatch: CheckResult = { result: 'contradicted', reason: 'The submitted range does not connect the two declared revisions.' };
    const parsed = comparison.safeParse(raw);
    if (!sha.safeParse(start).success || !sha.safeParse(end).success || start === end || !parsed.success) return incomplete;
    const range = parsed.data;
    if (range.commits.length !== range.total_commits) return incomplete;
    const mergeBase = range.merge_base_commit.sha;
    if (range.base_commit.sha === start && range.ahead_by === range.total_commits && range.behind_by > 0) {
        if (range.status === 'behind' && range.ahead_by === 0 && mergeBase === end) return incomplete;
        if (range.status === 'diverged' && range.ahead_by > 0 && mergeBase !== start && mergeBase !== end &&
            range.commits.at(-1)?.sha === end) return incomplete;
    }
    if (range.commits.some(row => row.parents.length !== 1)) return incomplete;
    if (range.base_commit.sha !== start || mergeBase !== start || range.status !== 'ahead' ||
        range.behind_by !== 0 || range.ahead_by !== range.total_commits) return mismatch;
    const seen = new Set([start]);
    let prior = start;
    for (const row of range.commits) {
        if (seen.has(row.sha) || row.parents[0].sha !== prior) return mismatch;
        seen.add(row.sha);
        prior = row.sha;
    }
    return prior === end
        ? { result: 'confirmed', reason: 'The full retained comparison connects both declared endpoints in order.' }
        : mismatch;
}
