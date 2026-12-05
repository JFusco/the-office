import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';

const require = createRequire(import.meta.url);
const { refreshNeeded, rebuildMap } = require('../../../scripts/graphify/refresh.cjs');
const { mapOnly, isMapInput } = require('../../../scripts/graphify/map-files.cjs');
const { branch, title, body, isRefreshPR } = require('../../../scripts/graphify/refresh-pr.cjs');
const { mergeCheckState } = require('../../../scripts/graphify/refresh-checks.cjs');
const { publish } = require('../../../scripts/graphify/publish-refresh.cjs');

const source = 'a'.repeat(40);
const head = 'b'.repeat(40);
const previousTip = 'c'.repeat(40);
const unrelatedHead = 'd'.repeat(40);
const generated = ['graphify-out/graph.json', 'graphify-out/GRAPH_REPORT.md'];
const createdPR = 'https://github.com/JFusco/the-office/pull/13';

function check(workflowName: string, name: string, conclusion = 'SUCCESS', startedAt = '2026-11-24T17:30:00Z') {
    return { workflowName, name, status: 'COMPLETED', conclusion, startedAt };
}

function passingChecks() {
    return [
        check('Quality', 'quality'),
        check('Commit message lint', 'commitlint'),
        check('Wiki integrity', 'check'),
        check('Quality', 'build', 'SKIPPED'),
    ];
}

function event() {
    return {
        repository: { full_name: 'JFusco/the-office' },
        pull_request: {
            user: { id: 486049, login: 'JFusco' },
            base: { ref: 'main', sha: source },
            head: { ref: branch, sha: head, repo: { full_name: 'JFusco/the-office' } },
            title,
            body,
        },
    };
}

const canonicalSnapshot = {
    state: 'OPEN', headRefOid: head, headRefName: branch, baseRefName: 'main',
    isCrossRepository: false, title, body, statusCheckRollup: passingChecks(),
};

function publishingFixture(observations: Partial<typeof canonicalSnapshot>[] = [], reuse = true) {
    const snapshot = { ...canonicalSnapshot, statusCheckRollup: passingChecks() };
    const revisions = [source, head];
    let view = 0;
    const git = vi.fn((...args: string[]) => {
        if (args[0] === 'rev-parse') return revisions.shift() || '';
        if (args[0] === 'ls-remote') return previousTip + '\trefs/heads/' + branch;
        return '';
    });
    const gh = vi.fn((...args: string[]) => {
        if (args[1] === 'list') return reuse ? '[{"number":12,"isCrossRepository":false}]' : '[]';
        if (args[1] === 'create') return createdPR;
        if (args[1] === 'view') return JSON.stringify({ ...snapshot, ...observations[view++] });
        return '';
    });
    const paths = vi.fn((range: string) => range === 'HEAD' ? generated : []);
    return { snapshot, git, gh, paths, wait: vi.fn(async (_milliseconds: number) => {}) };
}

describe('Office code-map refresh', () => {
    it('compares the last mapped commit to current main and ignores map-only and wiki merges', () => {
        const git = vi.fn().mockReturnValueOnce('').mockReturnValueOnce('graphify-out/graph.json\0wiki/INDEX.md\0');
        expect(refreshNeeded(source, head, git)).toBe(false);
        expect(git.mock.calls[1][1]).toEqual(['diff', '--name-only', '--no-renames', '-z', source + '..' + head]);
    });

    it('includes source changes, deletions, and changes to the Graphify scope', () => {
        for (const file of ['src/work/timeline/TicketTimeline.tsx', 'server/jira-azure/queue-progress.ts', 'scripts/old.sh', '.graphifyignore']) {
            const git = vi.fn().mockReturnValueOnce('').mockReturnValueOnce(file + '\0');
            expect(refreshNeeded(source, head, git)).toBe(true);
        }
        expect(isMapInput('scripts/wiki/graph/viewer/vendor/sigma.js')).toBe(false);
    });

    it('recovers when there is no valid mapped ancestor', () => {
        expect(refreshNeeded(undefined, head)).toBe(true);
        const git = vi.fn(() => { throw Object.assign(new Error('not reachable'), { status: 1 }); });
        expect(refreshNeeded(source, head, git)).toBe(true);
    });

    it('accepts only the canonical same-repo PR with tracked map output', () => {
        expect(isRefreshPR(event(), () => generated)).toBe(true);
        const fork = event();
        fork.pull_request.head.repo.full_name = 'other/the-office';
        expect(isRefreshPR(fork, () => generated)).toBe(false);
        const otherAuthor = event();
        otherAuthor.pull_request.user.id = 123;
        expect(isRefreshPR(otherAuthor, () => generated)).toBe(false);
        expect(isRefreshPR(event(), () => [...generated, 'src/shared.ts'])).toBe(false);
        expect(mapOnly(['graphify-out/manifest.json'])).toBe(false);
        expect(mapOnly([])).toBe(false);
    });

    it('waits for all named checks and uses the newest restarted check', () => {
        expect(mergeCheckState([])).toBe('pending');
        expect(mergeCheckState(passingChecks().slice(0, 2))).toBe('pending');
        expect(mergeCheckState([
            check('Commit message lint', 'commitlint', 'CANCELLED', '2026-11-24T17:29:00Z'),
            ...passingChecks(),
        ])).toBe('passed');
        expect(mergeCheckState([...passingChecks(), check('Other workflow', 'extra', 'FAILURE')])).toBe('failed');
    });

    it('reuses the bot PR and merges only the generated head after passing checks', async () => {
        const fixture = publishingFixture();
        await publish(fixture);
        expect(fixture.git).toHaveBeenCalledWith('push',
            '--force-with-lease=refs/heads/' + branch + ':' + previousTip,
            'origin', 'HEAD:refs/heads/' + branch);
        expect(fixture.gh).toHaveBeenCalledWith('pr', 'merge', '12', '--merge', '--match-head-commit', head);
        expect(fixture.gh.mock.calls.some(call => call[1] === 'create')).toBe(false);
    });

    it('refuses to merge a failed check, changed head, or new source on main', async () => {
        const failed = publishingFixture();
        failed.snapshot.statusCheckRollup[0].conclusion = 'FAILURE';
        await expect(publish(failed)).rejects.toThrow('checks did not pass');
        const changed = publishingFixture();
        changed.snapshot.headRefOid = source;
        await expect(publish(changed)).rejects.toThrow('headRefOid');
        const moved = publishingFixture();
        moved.paths.mockReturnValueOnce(generated).mockReturnValueOnce([]).mockReturnValueOnce(['src/shared.ts']);
        await expect(publish(moved)).rejects.toThrow('source advanced');
        for (const fixture of [failed, changed, moved]) {
            expect(fixture.gh.mock.calls.some(call => call[1] === 'merge')).toBe(false);
        }
    });
});

describe('Graphify publisher PR read-back', () => {
    const oldTip = { headRefOid: previousTip };
    const failedChecks = [check('Quality', 'quality', 'FAILURE')];
    const views = (fixture: ReturnType<typeof publishingFixture>) =>
        fixture.gh.mock.calls.filter(call => call[1] === 'view').map(call => call[2]);
    const writes = (fixture: ReturnType<typeof publishingFixture>) =>
        fixture.gh.mock.calls.filter(call => call[1] === 'create' || call[1] === 'merge').map(call => call[1]);
    const pushes = (fixture: ReturnType<typeof publishingFixture>) =>
        fixture.git.mock.calls.filter(call => call[0] === 'push');

    it('waits with no additional writes and uses the first exact-head check rollup', async () => {
        const fixture = publishingFixture([{ ...oldTip, statusCheckRollup: failedChecks }, {}]);
        fixture.wait.mockImplementation(async () => {
            expect(views(fixture)).toEqual(['12']);
            expect(writes(fixture)).toEqual([]);
            expect(pushes(fixture)).toHaveLength(1);
        });
        await publish(fixture);
        expect(views(fixture)).toEqual(['12', '12']);
        expect(fixture.wait.mock.calls).toEqual([[5_000]]);
        expect(pushes(fixture)).toEqual([['push', `--force-with-lease=refs/heads/${branch}:${previousTip}`,
            'origin', `HEAD:refs/heads/${branch}`]]);
        expect(writes(fixture)).toEqual(['merge']);
        expect(fixture.gh).toHaveBeenLastCalledWith('pr', 'merge', '12', '--merge', '--match-head-commit', head);
        expect(fixture.git).toHaveBeenLastCalledWith('fetch', '--no-tags', 'origin', 'main');
        expect(fixture.git.mock.invocationCallOrder.at(-1)).toBeGreaterThan(fixture.gh.mock.invocationCallOrder.at(-2)!);
        expect(fixture.gh.mock.invocationCallOrder.at(-1)).toBeGreaterThan(fixture.git.mock.invocationCallOrder.at(-1)!);
    });

    it('rejects failed checks on the exact head even when the previous tip passed', async () => {
        const fixture = publishingFixture([oldTip, { statusCheckRollup: failedChecks }]);
        await expect(publish(fixture)).rejects.toThrow('checks did not pass');
        expect(views(fixture)).toEqual(['12', '12']);
        expect(fixture.wait.mock.calls).toEqual([[5_000]]);
        expect(writes(fixture)).toEqual([]);
        expect(pushes(fixture)).toHaveLength(1);
    });

    it.each([
        ['the main source SHA', { headRefOid: source }, 'headRefOid'],
        ['an unrelated SHA', { headRefOid: unrelatedHead }, 'headRefOid'],
        ['an edited previous-tip PR', { ...oldTip, title: 'edited' }, 'title'],
        ['a closed PR on the exact head', { state: 'CLOSED' }, 'was closed'],
    ] as const)('refuses %s without waiting or merging', async (_case, snapshot, diagnostic) => {
        const fixture = publishingFixture([snapshot]);
        await expect(publish(fixture)).rejects.toThrow(diagnostic);
        expect(views(fixture)).toEqual(['12']);
        expect(fixture.wait).not.toHaveBeenCalled();
        expect(writes(fixture)).toEqual([]);
        expect(pushes(fixture)).toHaveLength(1);
    });

    it('ends a persistent stale read with no additional publication actions', async () => {
        const fixture = publishingFixture([oldTip, oldTip, oldTip, oldTip]);
        await expect(publish(fixture)).rejects.toThrow('after 4 reads');
        expect(views(fixture)).toEqual(['12', '12', '12', '12']);
        expect(fixture.wait.mock.calls).toEqual([[5_000], [5_000], [5_000]]);
        expect(writes(fixture)).toEqual([]);
        expect(pushes(fixture)).toHaveLength(1);
    });

    it.each([
        ['the previous tip', oldTip, 'headRefOid'],
        ['the exact head with an edited title', { title: 'edited' }, 'title'],
    ] as const)('refuses %s after the exact head first had pending checks', async (_case, next, diagnostic) => {
        const fixture = publishingFixture([{ statusCheckRollup: [] }, next]);
        await expect(publish(fixture)).rejects.toThrow(diagnostic);
        expect(views(fixture)).toEqual(['12', '12']);
        expect(fixture.wait.mock.calls).toEqual([[10_000]]);
        expect(writes(fixture)).toEqual([]);
        expect(pushes(fixture)).toHaveLength(1);
    });

    it('does not wait for a previous tip on a newly created PR', async () => {
        const fixture = publishingFixture([oldTip], false);
        await expect(publish(fixture)).rejects.toThrow('headRefOid');
        expect(views(fixture)).toEqual([createdPR]);
        expect(writes(fixture)).toEqual(['create']);
        expect(pushes(fixture)).toHaveLength(1);
        expect(fixture.wait).not.toHaveBeenCalled();
    });

    it('returns a canonical exact-head merge without sending another merge', async () => {
        const fixture = publishingFixture([{ state: 'MERGED', statusCheckRollup: [] }]);
        await expect(publish(fixture)).resolves.toBeUndefined();
        expect(views(fixture)).toEqual(['12']);
        expect(writes(fixture)).toEqual([]);
        expect(fixture.wait).not.toHaveBeenCalled();
    });

    it('refuses a non-map change before a push or PR operation', async () => {
        const fixture = publishingFixture();
        fixture.paths.mockReturnValueOnce([...generated, 'src/shared.ts']);
        await expect(publish(fixture)).rejects.toThrow('Only tracked Graphify map changes');
        expect(pushes(fixture)).toEqual([]);
        expect(fixture.gh).not.toHaveBeenCalled();
    });
});

it('regenerates unchanged topology when Graphify leaves the verified commit unstamped', () => {
    const run = vi.fn();
    rebuildMap(head, () => head, run);
    expect(run.mock.calls.map(call => call[1][0])).toEqual(['update']);
    run.mockClear();
    rebuildMap(head, () => source, run);
    expect(run.mock.calls.map(call => call[1])).toEqual([
        ['update', '.', '--force'], ['extract', '.', '--code-only', '--force'], ['cluster-only', '.', '--no-label'],
    ]);
    for (const call of run.mock.calls) expect(call[2].env.GRAPHIFY_VIZ_NODE_LIMIT).toBe('100000');
});
