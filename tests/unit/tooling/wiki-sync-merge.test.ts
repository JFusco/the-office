import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const { mergeWikiSync, failed } = require('../../../scripts/ci/merge-wiki-sync.cjs');
const { isWikiSyncPR } = require('../../../scripts/ci/wiki-sync-pr.cjs');

const repository = 'JFusco/the-office';
const base = 'a'.repeat(40);
const head = 'b'.repeat(40);
const moved = 'c'.repeat(40);
const mainTip = 'd'.repeat(40);
const authorId = 486049;
const runId = 17;
const dispatchEndpoint = `repos/${repository}/actions/workflows/wiki-sync.yml/dispatches`;
const runEndpoint = `repos/${repository}/actions/runs/${runId}`;

type Pull = ReturnType<typeof pull>;
type View = Record<string, unknown>;
type Comment = { id?: number; user: { id: number }; body: string };

function pull(number = 12, source = 11) {
    return {
        number,
        state: 'open',
        draft: false,
        user: { id: authorId, login: 'JFusco' },
        base: { ref: 'main', sha: base },
        head: { ref: `bot/wiki-sync/${source}`, sha: head, repo: { full_name: repository } },
        title: `docs(wiki): reconcile PR #${source}`,
        body: `Automated, reviewable wiki reconciliation for merged PR #${source}.`,
    };
}

const canonicalFiles = [
    { filename: 'wiki/journal/2026-12-10-pr-11-feat-thing.md', status: 'added' },
    { filename: 'wiki/connections.md', status: 'modified' },
    { filename: 'scripts/wiki/graph/data/graph.json', status: 'modified' },
];
const recordedReplay = {
    user: { id: authorId },
    body: `<!-- wiki-sync-merge replay ${head} -->\n<!-- wiki-sync-merge run ${runId} -->`,
};

function check(workflowName: string, name: string, conclusion = 'SUCCESS') {
    return { workflowName, name, status: 'COMPLETED', conclusion, startedAt: '2026-12-10T10:00:00Z' };
}

const passing = () => [
    check('Quality', 'quality'),
    check('Commit message lint', 'commitlint'),
    check('Wiki integrity', 'check'),
    check('Quality', 'build', 'SKIPPED'),
];

function view(item: Pull, overrides: View = {}): View {
    return {
        state: 'OPEN', isDraft: false, isCrossRepository: false,
        headRefName: item.head.ref, headRefOid: item.head.sha, baseRefName: 'main', baseRefOid: base,
        mergeable: 'MERGEABLE', title: item.title, body: item.body, changedFiles: canonicalFiles.length,
        statusCheckRollup: passing(),
        ...overrides,
    };
}

interface Options {
    pages?: Pull[][];
    files?: Record<number, unknown[] | (() => unknown[])>;
    views?: Record<number, View[]>;
    viewLatency?: Record<number, number>;
    comments?: Record<number, Comment[]>;
    mains?: string[];
    writerId?: number;
    dispatchReceipt?: string;
    runStatus?: string;
    fail?: (args: string[]) => boolean;
}

function fixture({ pages = [[pull()]], files = {}, views = {}, viewLatency = {}, comments = {}, mains = [],
    writerId = authorId, dispatchReceipt = JSON.stringify({ workflow_run_id: runId }), runStatus = 'queued',
    fail }: Options = {}) {
    const all = pages.flat();
    const reads = new Map<number, number>();
    let mainReads = 0;
    let nextCommentId = 90;
    let elapsed = 0;
    const gh = vi.fn((...args: string[]) => {
        if (fail?.(args)) throw new Error('gh failed\n::warning::for ' + args.join(' '));
        if (args[0] === 'api' && args[1] === '--paginate') {
            const endpoint = args[3];
            if (endpoint.startsWith(`repos/${repository}/pulls?`)) return JSON.stringify(pages);
            const number = Number(/\/(?:pulls|issues)\/(\d+)\//.exec(endpoint)?.[1]);
            if (endpoint.includes('/files')) {
                const list = files[number] ?? canonicalFiles;
                return JSON.stringify([typeof list === 'function' ? list() : list]);
            }
            if (endpoint.includes('/comments')) return JSON.stringify([comments[number] ?? []]);
        }
        if (args[0] === 'api' && args[1].endsWith('/git/ref/heads/main')) return mains[mainReads++] ?? mainTip;
        if (args[0] === 'api' && args[1] === 'user') return JSON.stringify({ id: writerId });
        if (args[0] === 'api' && args[1] === dispatchEndpoint) return dispatchReceipt;
        if (args[0] === 'api' && args[1] === runEndpoint) return runStatus;
        if (args[0] === 'api' && args[3] === 'POST') {
            const number = Number(/\/issues\/(\d+)\/comments$/.exec(args[1])?.[1]);
            const comment = { id: nextCommentId++, user: { id: writerId }, body: args[5].slice('body='.length) };
            (comments[number] ??= []).push(comment);
            return JSON.stringify(comment);
        }
        if (args[0] === 'api' && args[3] === 'PATCH') {
            const id = Number(/\/issues\/comments\/(\d+)$/.exec(args[1])?.[1]);
            const comment = Object.values(comments).flat().find(entry => entry.id === id)!;
            comment.body = args[5].slice('body='.length);
            return JSON.stringify(comment);
        }
        if (args[0] === 'pr' && args[1] === 'view') {
            const number = Number(args[2]);
            elapsed += viewLatency[number] ?? 0;
            const index = reads.get(number) ?? 0;
            reads.set(number, index + 1);
            const item = all.find(entry => entry.number === number)!;
            const sequence = views[number] ?? [];
            return JSON.stringify(view(item, sequence[Math.min(index, sequence.length - 1)] ?? {}));
        }
        return '';
    });
    const wait = vi.fn(async (milliseconds: number) => { elapsed += milliseconds; });
    const now = () => elapsed;
    const log = vi.fn();
    return { gh, wait, now, log, run: () => mergeWikiSync({ repository, gh, wait, now, log }) };
}

const calls = (gh: ReturnType<typeof fixture>['gh'], first: string, second: string) =>
    gh.mock.calls.filter(call => call[0] === first && call[1] === second);
const merges = (gh: ReturnType<typeof fixture>['gh']) => calls(gh, 'pr', 'merge');
const dispatches = (gh: ReturnType<typeof fixture>['gh']) => calls(gh, 'api', dispatchEndpoint);
const markerPosts = (gh: ReturnType<typeof fixture>['gh']) =>
    gh.mock.calls.filter(call => call[0] === 'api' && call[1].endsWith('/comments') && call[3] === 'POST');

describe('wiki-sync merger', () => {
    it('merges a green canonical PR at the head it qualified even when its base lags main', async () => {
        const run = fixture();
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'merged' }]);
        expect(merges(run.gh)).toEqual([['pr', 'merge', '12', '--repo', repository, '--merge', '--match-head-commit', head]]);
        expect(calls(run.gh, 'pr', 'view')).toHaveLength(3);
        expect(run.gh.mock.calls.slice(-3).map(call => call[1])).toEqual(['view', `repos/${repository}/git/ref/heads/main`, 'merge']);
        expect(dispatches(run.gh)).toEqual([]);
    });

    it('scans only wiki-sync branches, oldest first, across every page', async () => {
        const first = pull(30, 29);
        const second = pull(14, 13);
        const other = { ...pull(15, 14), head: { ...pull().head, ref: 'codex/15-thing' } };
        const run = fixture({ pages: [[first, other], [second]] });
        const results = await run.run();
        expect(results).toEqual([{ number: 14, outcome: 'merged' }, { number: 30, outcome: 'merged' }]);
        expect(run.gh).toHaveBeenCalledWith('api', '--paginate', '--slurp',
            `repos/${repository}/pulls?state=open&base=main&per_page=100`);
        expect(run.gh).toHaveBeenCalledWith('api', '--paginate', '--slurp',
            `repos/${repository}/pulls/14/files?per_page=100`);
    });

    it.each([
        ['title', { title: 'docs(wiki): reconcile merged PR #11 [skip release]' }],
        ['body', { body: 'Automated, reviewable wiki reconciliation for merged PR #11.\n\nCloses #99' }],
        ['author id', { user: { id: 123, login: 'JFusco' } }],
        ['branch', { head: { ...pull().head, ref: 'bot/wiki-sync/011' } }],
        ['base', { base: { ref: 'release', sha: base } }],
        ['fork', { head: { ...pull().head, repo: { full_name: 'someone/the-office' } } }],
        ['draft', { draft: true }],
    ])('refuses a non-canonical %s', async (_case, override) => {
        const run = fixture({ pages: [[{ ...pull(), ...override } as Pull]] });
        const results = await run.run();
        expect(results.every((result: { outcome: string }) => result.outcome === 'not canonical')).toBe(true);
        expect(merges(run.gh)).toEqual([]);
        expect(dispatches(run.gh)).toEqual([]);
        // The numeric author id is checked by the reused validator, which needs the file list.
        if (_case !== 'author id') {
            expect(run.gh.mock.calls.filter(call => String(call[3]).includes('/files'))).toEqual([]);
        }
    });

    it.each([
        ['a source file', [...canonicalFiles, { filename: 'server/index.ts', status: 'modified' }]],
        ['another wiki page', [...canonicalFiles, { filename: 'wiki/MECHANICS.md', status: 'modified' }]],
        ['a nested journal path', [{ filename: 'wiki/journal/x/entry.md', status: 'added' }]],
        ['a removed journal', [{ filename: 'wiki/journal/entry.md', status: 'removed' }]],
        ['no files', []],
    ])('refuses a file set with %s', async (_case, files) => {
        const run = fixture({ files: { 12: files } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'not canonical' }]);
        expect(merges(run.gh)).toEqual([]);
    });

    it.each([
        ['a green PR with a truncated list', 'MERGEABLE', canonicalFiles],
        ['a conflicting PR with a truncated list', 'CONFLICTING', canonicalFiles],
        ['a conflicting PR with duplicate paths', 'CONFLICTING', [...canonicalFiles, canonicalFiles[0]]],
    ])('leaves %s open when the distinct paths do not match the reported count', async (_case, mergeable, files) => {
        const run = fixture({ files: { 12: files },
            views: { 12: [{ mergeable, changedFiles: canonicalFiles.length + 1 }] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'incomplete file list' }]);
        expect(merges(run.gh)).toEqual([]);
        expect(markerPosts(run.gh)).toEqual([]);
        expect(dispatches(run.gh)).toEqual([]);
    });

    it('leaves a green PR open when its final changed-file count is unavailable', async () => {
        const run = fixture({ views: { 12: [{}, {}, { changedFiles: null }] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'incomplete file list' }]);
        expect(merges(run.gh)).toEqual([]);
    });

    it('accepts only the canonical identity in the qualifier', () => {
        expect(isWikiSyncPR(pull(), canonicalFiles, repository)).toBe(true);
        expect(isWikiSyncPR({ ...pull(), state: 'closed' }, canonicalFiles, repository)).toBe(false);
        expect(isWikiSyncPR({ ...pull(), head: { ...pull().head, ref: 'bot/wiki-maintenance' } }, canonicalFiles, repository))
            .toBe(false);
    });

    it('leaves a PR open when a check failed', async () => {
        const failed = passing();
        failed[1] = check('Commit message lint', 'commitlint', 'FAILURE');
        const run = fixture({ views: { 12: [{ statusCheckRollup: failed }] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'checks failed' }]);
        expect(merges(run.gh)).toEqual([]);
        expect(dispatches(run.gh)).toEqual([]);
    });

    it('waits for pending checks and merges once they pass', async () => {
        const run = fixture({ views: { 12: [{}, { statusCheckRollup: passing().slice(0, 2) }, {}] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'merged' }]);
        expect(run.wait.mock.calls).toEqual([[10_000]]);
    });

    it.each([
        ['the head moved', [{}, {}, { headRefOid: moved }], []],
        ['the PR base moved', [{}, {}, { baseRefOid: moved }], []],
        ['the PR base moved while checks were pending', [{}, { statusCheckRollup: [] }, { baseRefOid: moved }], []],
        ['main moved during the poll', [{}], [mainTip, moved]],
    ])('does not merge when %s', async (_case, views, mains) => {
        const run = fixture({ views: { 12: views as View[] }, mains });
        const [result] = await run.run();
        expect(['moved before merge', 'changed since listed']).toContain(result.outcome);
        expect(merges(run.gh)).toEqual([]);
    });

    it('skips the merge when the PR base moves during file enumeration at the same head and count', async () => {
        const current: View = {};
        const run = fixture({ views: { 12: [current] }, files: { 12: () => {
            current.baseRefOid = moved;
            return canonicalFiles;
        } } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'moved before merge' }]);
        expect(merges(run.gh)).toEqual([]);
    });

    it.each([
        ['canonical paths', canonicalFiles, 'rebuild requested', 1],
        ['a non-wiki path at the same count', [
            ...canonicalFiles.slice(0, -1), { filename: 'server/index.ts', status: 'modified' },
        ], 'not canonical', 0],
    ])('checks for %s before replaying a conflict at a changed base', async (_case, currentFiles, outcome, writes) => {
        const files = vi.fn().mockReturnValueOnce(canonicalFiles).mockReturnValue(currentFiles);
        const run = fixture({ files: { 12: files }, views: { 12: [
            {}, { statusCheckRollup: [] }, { mergeable: 'CONFLICTING', baseRefOid: moved },
        ] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome }]);
        expect(files).toHaveBeenCalledTimes(2);
        expect(markerPosts(run.gh)).toHaveLength(writes);
        expect(dispatches(run.gh)).toHaveLength(writes);
        expect(merges(run.gh)).toEqual([]);
    });

    it.each([
        ['mergeability', { mergeable: 'UNKNOWN' }],
        ['a required check', { statusCheckRollup: passing().map(result => result.name === 'commitlint'
            ? { ...result, conclusion: 'FAILURE' } : result) }],
    ])('does not merge when %s regresses at the final read', async (_case, finalView) => {
        const run = fixture({ views: { 12: [{}, {}, finalView] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'not ready at merge' }]);
        expect(calls(run.gh, 'pr', 'view')).toHaveLength(3);
        expect(merges(run.gh)).toEqual([]);
    });

    it.each([
        ['polling', [{ mergeable: 'CONFLICTING' }]],
        ['the final read', [{}, {}, { mergeable: 'CONFLICTING' }]],
    ])('records and dispatches a conflict found during %s once per head', async (_case, views) => {
        const run = fixture({ views: { 12: views } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild requested' }]);
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild pending' }]);
        const comment = markerPosts(run.gh);
        expect(comment).toHaveLength(1);
        expect(comment[0][5]).toContain(`<!-- wiki-sync-merge replay ${head} -->`);
        expect(dispatches(run.gh)).toEqual([
            ['api', dispatchEndpoint, '--method', 'POST', '-H', 'X-GitHub-Api-Version: 2026-03-10',
                '-f', 'ref=main', '-f', 'inputs[pr_number]=11'],
        ]);
        const update = calls(run.gh, 'api', `repos/${repository}/issues/comments/90`);
        expect(update).toEqual([['api', `repos/${repository}/issues/comments/90`, '--method', 'PATCH',
            '-f', `${comment[0][5]}\n<!-- wiki-sync-merge run ${runId} -->`]]);
        const order = run.gh.mock.calls;
        expect(order.findIndex(call => call[1] === 'user')).toBeLessThan(order.indexOf(comment[0]));
        expect(order.indexOf(comment[0])).toBeLessThan(order.indexOf(dispatches(run.gh)[0]));
        expect(order.indexOf(dispatches(run.gh)[0])).toBeLessThan(order.indexOf(update[0]));
        expect(merges(run.gh)).toEqual([]);
    });

    it.each(['queued', 'in_progress'])('waits for a %s replay without redispatch or a warning', async runStatus => {
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] }, comments: { 12: [recordedReplay] }, runStatus });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild pending' }]);
        expect(run.gh).toHaveBeenCalledWith('api', runEndpoint, '--jq', '.status');
        expect(calls(run.gh, 'pr', 'view')).toHaveLength(2);
        expect(dispatches(run.gh)).toEqual([]);
        expect(run.log).not.toHaveBeenCalledWith(expect.stringContaining('::warning::'));
    });

    it('warns when a fresh read after replay completion still shows the same conflicting head', async () => {
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] }, comments: { 12: [recordedReplay] },
            runStatus: 'completed' });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'needs a person' }]);
        expect(run.gh.mock.calls.slice(-2).map(call => call[1])).toEqual([runEndpoint, 'view']);
        expect(dispatches(run.gh)).toEqual([]);
        expect(markerPosts(run.gh)).toEqual([]);
        expect(run.log).toHaveBeenCalledWith(expect.stringContaining('A person must resolve it'));
    });

    it('does not warn about the old head if it changes during the replay', async () => {
        const run = fixture({ views: { 12: [{}, { mergeable: 'CONFLICTING' }, { headRefOid: moved, mergeable: 'CONFLICTING' }] },
            comments: { 12: [recordedReplay] }, runStatus: 'completed' });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'conflict not confirmed after rebuild' }]);
        expect(dispatches(run.gh)).toEqual([]);
        expect(run.log).not.toHaveBeenCalledWith(expect.stringContaining('::warning::'));
    });

    it.each([
        ['the receipt is missing', { dispatchReceipt: '' }],
        ['dispatch fails', { fail: (args: string[]) => args[1] === dispatchEndpoint }],
        ['saving the receipt fails', { fail: (args: string[]) => args[0] === 'api' && args[3] === 'PATCH' }],
    ])('keeps the marker and reports uncertainty when %s', async (_case, options) => {
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] }, ...options });
        for (let scan = 0; scan < 2; scan++) {
            await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild unconfirmed' }]);
        }
        expect(markerPosts(run.gh)).toHaveLength(1);
        expect(dispatches(run.gh)).toHaveLength(1);
        expect(run.log).toHaveBeenCalledWith(expect.stringContaining('rebuild run ID is unavailable'));
        expect(run.log).not.toHaveBeenCalledWith(expect.stringContaining('A person must resolve it'));
    });

    it('leaves a conflicting PR open if the authenticated comment writer differs from its author', async () => {
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] }, writerId: 7 });
        for (let scan = 0; scan < 2; scan++) {
            await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild writer mismatch' }]);
        }
        expect(calls(run.gh, 'api', 'user')).toHaveLength(2);
        expect(markerPosts(run.gh)).toEqual([]);
        expect(dispatches(run.gh)).toEqual([]);
        expect(run.log).toHaveBeenCalledWith(expect.stringContaining('authenticated comment writer differs'));
    });

    it('accepts a run ID the dispatch receipt returns as a numeric string', async () => {
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] },
            dispatchReceipt: JSON.stringify({ workflow_run_id: String(runId) }) });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild requested' }]);
        expect(calls(run.gh, 'api', `repos/${repository}/issues/comments/90`)[0][5])
            .toContain(`<!-- wiki-sync-merge run ${runId} -->`);
    });

    it('keeps each gh error on one annotation line', async () => {
        const run = fixture({ fail: args => args[0] === 'pr' && args[1] === 'view' });
        await run.run();
        const annotation = run.log.mock.calls.map(call => String(call[0])).find(line => line.startsWith('::error::'))!;
        expect(annotation).not.toMatch(/[\r\n]/);
    });

    it('fails the job only for outcomes a person must look at', () => {
        for (const outcome of ['error', 'timed out', 'rebuild unconfirmed', 'rebuild writer mismatch', 'needs a person']) {
            expect(failed([{ number: 1, outcome: 'merged' }, { number: 2, outcome }])).toBe(true);
        }
        expect(failed(['merged', 'not canonical', 'checks failed', 'rebuild requested', 'rebuild pending',
            'mergeability unknown', 'moved before merge'].map((outcome, number) => ({ number, outcome })))).toBe(false);
    });

    it('requests a rebuild again for a new head, and ignores a marker from another author', async () => {
        const stale = { user: { id: authorId }, body: `<!-- wiki-sync-merge replay ${moved} -->` };
        const forged = { user: { id: 7 }, body: `<!-- wiki-sync-merge replay ${head} -->` };
        const run = fixture({ views: { 12: [{ mergeable: 'CONFLICTING' }] }, comments: { 12: [stale, forged] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'rebuild requested' }]);
        expect(dispatches(run.gh)).toHaveLength(1);
    });

    it('bounds UNKNOWN mergeability', async () => {
        const run = fixture({ views: { 12: [{ mergeable: 'UNKNOWN' }] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'mergeability unknown' }]);
        expect(calls(run.gh, 'pr', 'view')).toHaveLength(7);
        expect(run.wait.mock.calls).toEqual(Array(5).fill([5_000]));
        expect(merges(run.gh)).toEqual([]);
        expect(dispatches(run.gh)).toEqual([]);
    });

    it('times out on checks that never finish and leaves the PR open', async () => {
        const run = fixture({ views: { 12: [{ statusCheckRollup: [] }] } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'timed out' }]);
        expect(calls(run.gh, 'pr', 'view')).toHaveLength(61);
        expect(run.wait).toHaveBeenCalledTimes(59);
        expect(merges(run.gh)).toEqual([]);
    });

    it('counts slow pending-status reads against the shared deadline and still merges the next green PR', async () => {
        const run = fixture({ pages: [[pull(), pull(13, 12)]], views: { 12: [{ statusCheckRollup: [] }] },
            viewLatency: { 12: 60_000 } });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'timed out' }, { number: 13, outcome: 'merged' }]);
        expect(merges(run.gh).map(call => call[2])).toEqual(['13']);
        expect(run.now()).toBeLessThanOrEqual(11 * 60_000);
    });

    it('checks and merges the seventh PR after six older PRs exhaust the shared wait budget', async () => {
        const pending = Array.from({ length: 6 }, (_, index) => pull(12 + index, 11 + index));
        const green = pull(18, 17);
        const views = Object.fromEntries(pending.map(item => [item.number, [{ statusCheckRollup: [] }]]));
        const run = fixture({ pages: [[...pending, green]], views });
        await expect(run.run()).resolves.toEqual([
            ...pending.map(item => ({ number: item.number, outcome: 'timed out' })),
            { number: green.number, outcome: 'merged' },
        ]);
        expect(merges(run.gh).map(call => call[2])).toEqual(['18']);
        const mergeOrder = run.gh.mock.invocationCallOrder[run.gh.mock.calls.indexOf(merges(run.gh)[0])];
        const waitBeforeMerge = run.wait.mock.calls.reduce((total, [ms], index) =>
            run.wait.mock.invocationCallOrder[index] < mergeOrder ? total + ms : total, 0);
        expect(waitBeforeMerge).toBe(590_000);
        expect(new Set(calls(run.gh, 'pr', 'view').map(call => call[2]))).toEqual(
            new Set([...pending, green].map(item => String(item.number))));
    });

    it('still resolves UNKNOWN mergeability after older PRs spend the shared wait budget', async () => {
        const pending = Array.from({ length: 6 }, (_, index) => pull(12 + index, 11 + index));
        const recomputing = pull(18, 17);
        const views = Object.fromEntries(pending.map(item => [item.number, [{ statusCheckRollup: [] }]]));
        const run = fixture({ pages: [[...pending, recomputing]],
            views: { ...views, 18: [{}, { mergeable: 'UNKNOWN' }, { mergeable: 'CONFLICTING' }] } });
        const results = await run.run();
        expect(results.at(-1)).toEqual({ number: 18, outcome: 'rebuild requested' });
        expect(run.wait.mock.calls.at(-1)).toEqual([5_000]);
        expect(dispatches(run.gh)).toHaveLength(1);
    });

    it('keeps going after one PR fails', async () => {
        const run = fixture({
            pages: [[pull(12, 11), pull(14, 13)]],
            fail: args => args[0] === 'pr' && args[1] === 'view' && args[2] === '12',
        });
        await expect(run.run()).resolves.toEqual([{ number: 12, outcome: 'error' }, { number: 14, outcome: 'merged' }]);
        expect(merges(run.gh).map(call => call[2])).toEqual(['14']);
        expect(run.log).toHaveBeenCalledWith(expect.stringContaining('::error::PR #12'));
    });
});
