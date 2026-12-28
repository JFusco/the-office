import { test, expect } from 'vitest';
import { retryPublication } from '../../../../server/delivery/repairs/retry-publication';
import { base, oldHead, newHead } from '../../../fixtures/ci-repair';

const repository = 'Test/repo', repo = { full_name: repository };
const at = (n: number) => '2026-01-01T10:00:0' + n + 'Z';
const run = { id: 11, run_attempt: 2, head_sha: base, run_started_at: at(1), updated_at: at(8) };
test.each(['valid', 'reused', 'multiple', 'late', 'full page', 'unordered', 'job', 'missing step', 'files', 'tree', 'parents', 'fork'])('retry publication with %s evidence', async mode => {
    const done = { status: 'completed', conclusion: 'success' };
    const step = { ...done, name: 'Publish and merge checked refresh', started_at: at(2), completed_at: at(6) };
    const job = { ...done, id: 100, run_id: 11, run_attempt: mode === 'job' ? 1 : 2, head_sha: base, name: 'refresh',
        steps: mode === 'missing step' ? [] : [step] };
    const pr = { number: 30, state: 'closed', created_at: at(mode === 'reused' ? 0 : 3),
        merged_at: at(mode === 'late' ? 7 : 5), updated_at: at(8), merge_commit_sha: newHead,
        head: { sha: oldHead, ref: 'bot/graphify-refresh', repo: mode === 'fork' ? { full_name: 'fork' } : repo },
        base: { sha: base, ref: 'main', repo } };
    const tree = (sha: string) => ({ tree: { sha } });
    const openPR = { ...pr, number: 31, state: 'open', created_at: at(0), updated_at: at(9), merged_at: null };
    const pulls = mode === 'reused' ? [openPR, pr] : [pr];
    if (mode === 'multiple') pulls.push({ ...pr, number: 32, created_at: at(0), merged_at: at(4), updated_at: at(7) });
    if (mode === 'unordered') pulls.push({ ...openPR, merged_at: at(1) });
    if (mode === 'full page') pulls.push(...Array.from({ length: 99 }, (_, i) => ({ ...openPR, number: 31 + i, updated_at: at(2), merged_at: at(1) })));
    const reads: Record<string, unknown> = {
        'actions/runs/11/attempts/2/jobs': { jobs: [job], total_count: 1 },
        pulls, 'pulls/30': { ...pr, merged: true, changed_files: 1 },
        'pulls/30/files': [{ filename: mode === 'files' ? 'server/index.ts' : 'graphify-out/graph.json', status: 'modified' }],
        ['commits/' + oldHead]: { sha: oldHead, parents: [{ sha: base }], commit: tree(base) },
        ['commits/' + newHead]: { sha: newHead, parents: [{ sha: base }, { sha: mode === 'parents' ? newHead : oldHead }],
            commit: tree(mode === 'tree' ? oldHead : base) },
    };
    const result = retryPublication(async path => {
        if (path.startsWith('pulls?')) expect(path).toContain('&per_page=100&sort=updated&direction=desc');
        return reads[path.split('?')[0]];
    }, repository, 'main', run);
    const { updated_at, ...published } = pr;
    if (mode === 'valid' || mode === 'reused') await expect(result).resolves.toMatchObject({ pr: published, tree: base });
    else await expect(result).rejects.toThrow();
});
