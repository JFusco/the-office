import { expect, test } from 'vitest';
import { checkUpstreamWindow } from '../../../../server/knowledge/outcomes/upstream-window';

const start = 'a'.repeat(40), middle = 'b'.repeat(40), end = 'c'.repeat(40);
const raw = { base_commit: { sha: start }, merge_base_commit: { sha: start }, status: 'ahead',
    ahead_by: 2, behind_by: 0, total_commits: 2,
    commits: [{ sha: middle, parents: [{ sha: start }] }, { sha: end, parents: [{ sha: middle }] }] };

test('both exact endpoints, complete history and linear parent continuity are checked', () => {
    const check = (response: unknown) => checkUpstreamWindow(start, end, response).result;
    expect(check(raw)).toBe('confirmed');
    expect(check({ ...raw, commits: raw.commits.slice(-1) })).toBe('unknown');
    expect(check({ ...raw, commits: [...raw.commits].reverse() })).toBe('contradicted');
    expect(check({ ...raw, behind_by: 1 })).toBe('contradicted');
    expect(check({ ...raw, merge_base_commit: { sha: middle } })).toBe('contradicted');
    expect(checkUpstreamWindow(start, middle, raw).result).toBe('contradicted');
    expect(check(null)).toBe('unknown');
});

test('coherent behind and diverged comparisons are outside a forward linear window', () => {
    expect(checkUpstreamWindow(start, end, { ...raw, status: 'behind', merge_base_commit: { sha: end },
        ahead_by: 0, behind_by: 2, total_commits: 0, commits: [] }).result).toBe('unknown');
    expect(checkUpstreamWindow(start, end, { ...raw, status: 'diverged', merge_base_commit: { sha: middle },
        ahead_by: 1, behind_by: 1, total_commits: 1, commits: [{ sha: end, parents: [{ sha: middle }] }] }).result).toBe('unknown');
});
