import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { landedFix } from '../../../../../server/delivery/closeout/covered-alert/landed-fix';
import { providerFixture } from './provider-fixture';
import { realHistoryFixture } from './git-history-fixture';
import { HistorySource } from '../../../../../server/delivery/closeout/covered-alert/history-source';
import { pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';

async function proof(f: Pick<ReturnType<typeof providerFixture>, 'delivery' | 'store' | 'record' | 'owner'>, cited = HEAD) {
    const history = new HistorySource(f.delivery.execute);
    try {
        const pin = await pinHistory(f.store, history.budget.execute, f.record);
        return await landedFix(f.delivery, f.record, f.owner, cited, false, history, pin);
    } finally { await history.budget.dispose(); }
}
afterEach(cleanupFakes);
test('reads exact merged delta and current target with the provider-fixed advisory', async () => {
    const f = providerFixture(),
        read = (cited = HEAD) => proof(f, cited);
    expect((await read()).versions).toEqual({ before: ['1.0.0'], landed: ['2.0.0'], current: ['2.0.0'] });
    await expect(read('9'.repeat(40))).rejects.toThrow(/cited/);
    f.state.notAncestor = true;
    await expect(read()).rejects.toThrow();
    f.state.notAncestor = false;
    f.pr.base.ref = 'other';
    await expect(read()).rejects.toThrow();
});

test.each(['restored vulnerable resolution', 'unreadable lockfile', 'unrelated change', 'missing first parent'])(
    'a target history with %s is considered before dispatch',
    async (change) => {
        const f = providerFixture();
        const intervening = '8'.repeat(40), tip = f.state.targetTip, merge = f.owner.mergeCommit!;
        const span = merge + '..' + tip;
        const atRevision = change === 'restored vulnerable resolution' ? '1.0.0' : '2.0.0';
        const blob = "lockfileVersion: '9.0'\npackages:\n  pkg@" + atRevision + ': {}\n  unrelated@3.0.0: {}\n' +
            'snapshots:\n  pkg@' + atRevision + ': {}\n  unrelated@3.0.0: {}\n';
        f.delivery.execute = async (program, args, options) => {
            if (program === 'git' && args[0] === 'rev-list' && args.includes(span)) return '2\n';
            if (program === 'git' && args[0] === 'rev-parse' && args[1] === tip + '~2')
                return change === 'missing first parent' ? intervening : merge;
            if (program === 'git' && args[0] === 'log' && args.includes(span)) {
                expect(args.slice(-2)).toEqual(['--', f.alert.dependency.manifest_path]);
                return tip + '\n' + intervening + '\n';
            }
            if (program === 'git' && args[0] === 'cat-file' && args[2] === intervening + ':' + f.alert.dependency.manifest_path) {
                if (change === 'unreadable lockfile') throw new Error('Intervening lockfile unavailable');
                return args[1] === '-s' ? String(Buffer.byteLength(blob)) : blob;
            }
            return f.execute(program, args, options);
        };
        f.assess();
        if (change === 'unrelated change') {
            await f.poll();
            expect(f.job.status).toBe('cancelled');
            expect(f.writes).toEqual(['note', 'close']);
        } else {
            await expect(f.poll()).rejects.toThrow(/no surviving fix|could not be read completely|first-parent history/);
            expect(f.job.status).toBe('blocked');
            expect(f.writes).toEqual([]);
        }
    }
);

test('Git reads commit IDs across a lockfile-changing merge without emitting a patch', async () => {
    const f = providerFixture();
    const repo = resolve(f.root, 'manifest-history');
    mkdirSync(repo);
    const git = (args: string[]) => execFileSync('git', ['-c', 'user.name=Office fixture',
        '-c', 'user.email=fixture@example.invalid', '-c', 'core.hooksPath=/dev/null',
        '-c', 'commit.gpgSign=false', ...args], { cwd: repo, encoding: 'utf8' });
    git(['init', '-q', '-b', 'main']);
    writeFileSync(resolve(repo, 'pnpm-lock.yaml'), 'first lockfile');
    git(['add', 'pnpm-lock.yaml']);
    git(['commit', '-qm', 'initial fixture']);
    const start = git(['rev-parse', 'HEAD']).trim();
    git(['switch', '-qc', 'lockfile-change']);
    writeFileSync(resolve(repo, 'pnpm-lock.yaml'), 'second lockfile');
    git(['commit', '-qam', 'unrelated dependency']);
    git(['switch', '-q', 'main']);
    git(['merge', '--no-ff', '-qm', 'land change', 'lockfile-change']);
    const end = git(['rev-parse', 'HEAD']).trim();
    const span = f.owner.mergeCommit + '..' + f.state.targetTip;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'log' && args.includes(span)) {
            const result = git(args.map(arg => arg === span ? start + '..' + end : arg));
            expect(result.trim()).toBe(end);
            return result;
        }
        return f.execute(program, args, options);
    };
    await expect(proof(f)).resolves.toMatchObject({ merge: f.owner.mergeCommit });
});

test.each([
    ['merge', undefined], ['merge', 'merge-present'], ['squash', undefined], ['squash', 'merge-missing'],
    ['rebase', undefined], ['rebase', 'head-missing'], ['squash-one', undefined], ['squash-one', 'head-missing'],
] as const)('proves a real %s with a %s checkout and compares the entire binary range', async (shape, stale) => {
    const f = realHistoryFixture({ shape, stale });
    const before = f.snapshot();
    const fix = await proof(f, '');
    expect(fix).toMatchObject({ previous: f.graph.previous, merge: f.graph.landing, target: f.graph.target });
    expect(f.downloads.map(call => call.args.at(-1))).toEqual(!stale ? [] : stale === 'merge-present'
        ? ['refs/heads/main:refs/office/target'] : ['refs/heads/main:refs/office/target', 'refs/pull/' + f.owner.pr + '/head:refs/office/pull/' + f.owner.pr]);
    if (shape !== 'merge') {
        expect(f.diffs).toHaveLength(shape === 'rebase' ? 3 : 2);
        expect(f.diffs[0]).toEqual(f.diffs.at(-1));
        expect(f.diffs[0].includes('GIT binary patch')).toBe(true);
    }
    expect(f.snapshot()).toEqual(before);
    expect(f.downloads.every(call => !existsSync(call.cwd))).toBe(true);
});

test.each([undefined, 'merge-missing'] as const)('refuses a different gitlink with diff.ignoreSubmodules=all (%s)', async stale => {
    const f = realHistoryFixture({ shape: 'gitlinks', stale });
    await expect(proof(f, '')).rejects.toThrow(/full landed delta differs/);
    expect(f.diffs[0].includes('Subproject commit ' + '2'.repeat(40))).toBe(true);
    expect(f.diffs[1].includes('Subproject commit ' + '3'.repeat(40))).toBe(true);
    expect(f.writes).toEqual([]);
});

test.each([undefined, 'merge-missing'] as const)('refuses distinct raw diff bytes with the same decoded text (%s)', async stale => {
    const f = realHistoryFixture({ shape: 'squash', stale });
    const bytes = [Buffer.from([0x80]), Buffer.from([0x81])];
    expect(bytes[0].toString()).toBe(bytes[1].toString());
    let diff = 0;
    f.delivery.execute = async (program, args, opts) => {
        const result = await f.execute(program, args, opts);
        if (args.includes('diff') && opts?.stdoutPath) {
            const actual = f.diffs[diff];
            expect(actual.includes('GIT binary patch')).toBe(true);
            writeFileSync(opts.stdoutPath, Buffer.concat([actual, bytes[diff++]]));
        }
        return result;
    };
    await expect(f.poll()).rejects.toThrow(/full landed delta differs/);
    expect(f.writes).toEqual([]);
});

test.each([
    ['fixed-boundary', undefined], ['fixed-boundary', 'merge-missing'],
    ['independent-fix', undefined], ['independent-fix', 'merge-missing'],
] as const)('leaves the original pending for an already-fixed %s with %s checkout', async (shape, stale) => {
    const reference = realHistoryFixture({ shape: 'rebase' });
    const f = realHistoryFixture({ shape, stale });
    await proof(reference, '');
    await expect(f.poll()).rejects.toThrow(/full landed delta differs|no surviving fix/);
    expect(f.diffs[0]).toEqual(reference.diffs[0]);
    if (shape === 'fixed-boundary') {
        const immediate = f.git(['rev-parse', f.graph.landing + '^'], f.graph.origin);
        const flags = ['--no-ext-diff', '--no-textconv', '--binary', '--full-index', '--ignore-submodules=none',
            '--submodule=short', '--no-color', '--no-renames', '--no-relative', '--src-prefix=a/', '--dst-prefix=b/', '--diff-algorithm=myers'];
        const original = f.git(['diff', ...flags, f.graph.start, f.graph.head, '--'], f.graph.origin);
        expect(f.git(['diff', ...flags, immediate, f.graph.landing, '--'], f.graph.origin)).toBe(original);
    }
    expect(f.job.status).toBe('blocked');
    expect(f.writes).toEqual([]);
    expect(f.store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
});

test.each(['missing update', 'ambiguous update', 'wrong before', 'disconnected PR list', 'side-parent only', 'recurrence'] as const)(
    'refuses %s through the landed guard without touching the issue', async fault => {
        const f = realHistoryFixture({ shape: 'rebase', sideParent: fault === 'side-parent only', recurrence: fault === 'recurrence' });
        if (fault === 'missing update') f.history.activities = [];
        if (fault === 'ambiguous update') f.history.activities.push(f.history.activities[0]);
        if (fault === 'wrong before') f.history.activities = [{ ...f.history.activities[0] as object, before: f.graph.start }];
        if (fault === 'disconnected PR list') f.history.commits[1] = { sha: f.graph.head, parents: [{ sha: f.graph.start }] };
        await expect(f.poll()).rejects.toThrow(/target update|single-parent landing|first-parent history|no surviving fix/);
        expect(f.writes).toEqual([]);
    }
);

test('a long stale history fits the fetch file, retained scratch and monotonic limits', async () => {
    const f = realHistoryFixture({ shape: 'rebase', stale: 'merge-missing', history: 800 });
    const started = performance.now();
    await f.poll();
    expect(f.writes).toEqual(['note', 'close']);
    const elapsed = Math.round(performance.now() - started);
    expect(elapsed, 'Long-history elapsed ms: ' + elapsed).toBeLessThan(historyLimits.ms);
    expect(f.downloads).toHaveLength(2);
    for (const { cwd, retained, largest } of f.downloads) {
        expect(largest, 'Long-history largest file bytes: ' + largest).toBeLessThan(historyLimits.fetchFile);
        expect(retained, 'Long-history retained bytes: ' + retained).toBeLessThan(historyLimits.scratch);
        expect(existsSync(cwd)).toBe(false);
    }
}, 120_000);

test.each(['oversized', 'truncated'] as const)('an %s lockfile read leaves covered closeout pending', async fault => {
    const f = providerFixture();
    f.assess();
    let blobReads = 0;
    f.delivery.execute = (program, args, options) => {
        if (program === 'git' && args[0] === 'cat-file') {
            if (fault === 'oversized' && args[1] === '-s') return Promise.resolve(String(historyLimits.lockfile + 1));
            if (args[1] === 'blob') {
                blobReads++;
                if (fault === 'truncated') return Promise.resolve('partial lockfile');
            }
        }
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(fault === 'oversized' ? /Unsupported lockfile size/ : /Incomplete dependency lockfile/);
    expect(blobReads).toBe(fault === 'oversized' ? 0 : 1);
    expect(f.writes).toEqual([]);
});
