import { afterEach, expect, test } from 'vitest';
import { readFileSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { digest, sha } from '../../../../../server/store/readback-evidence';
import { nativeFixture } from './native-fixture';
import { providerFixture } from './provider-fixture';
import rows from './historical-identities.json';
afterEach(cleanupFakes);

test('the ten saved original result identities stay distinct from generated native fixture bytes', () => {
    expect(digest(rows.map((r) => [r.issue, r.alert, r.job, r.pm, r.outbox, r.run, r.session, r.resultDigest]))).toBe(
        '4152a27d834d73975ae7033b02da67863e66129e6de3d4815be4af691e3267af'
    );
    for (const row of rows) {
        const f = nativeFixture(row.issue, row);
        expect(f.source()).toMatchObject({
            worker: row.run,
            session: row.session,
            resultDigest: sha(f.raw),
            pr: 110,
            accepted: false
        });
        expect(row.pm).toBe('delivery:' + row.job);
        expect(row.outbox).toBe('ticket-job:' + row.job);
    }
});
test('binds an accepted open PR to its saved head and rejects substituted native result bytes', () => {
    const f = nativeFixture(114, undefined, true);
    expect(f.source()).toMatchObject({ pr: 109, accepted: true, observedOpen: true });
    writeFileSync(
        f.native,
        f.records
            .slice(0, -1)
            .map((r) => JSON.stringify(r))
            .join('\n')
    );
    expect(f.source).toThrow();
});

test.each(['removed check', 'replaced check', 'modified check', 'different result', 'different writer'])(
    'a valid completion seal cannot hide a %s before assessment',
    async (change) => {
        const f = providerFixture(true);
        expect(f.source().accepted).toBe(true);
        if (change === 'removed check') unlinkSync(f.checkPath);
        if (change === 'replaced check') {
            const path = f.checkPath + '.new';
            writeFileSync(path, readFileSync(f.checkPath));
            renameSync(path, f.checkPath);
        }
        if (change === 'modified check') writeFileSync(f.checkPath, '{}');
        if (change === 'different result') f.seal(envelope => { envelope.result.summary = 'Another result'; });
        if (change === 'different writer') f.seal(envelope => { envelope.writerRouteSha256 = 'f'.repeat(64); });
        expect(f.assess).toThrow(/sealed worker/);
        await expect(f.poll()).rejects.toThrow(/sealed worker/);
        expect(f.job.status).toBe('blocked');
        expect(f.writes).toEqual([]);
    }
);

test('reads the current sealed pr-read observation and refuses a changed retained file', () => {
    const f = nativeFixture(114, undefined, 'pr-read');
    expect(f.source()).toMatchObject({ pr: 109, accepted: true, observedOpen: true });
    writeFileSync(f.proofPath, '{}');
    expect(f.source).toThrow(/sealed worker/);
});

test('reads a pr-read sealed at the pull head and leaves its earlier check out of the seal', () => {
    const pullHead = '7'.repeat(40);
    const f = nativeFixture(114, undefined, 'pr-read', false, { pullHead, pull: { headRefOid: pullHead } });
    expect(f.source()).toMatchObject({ pr: 109, accepted: true, observedOpen: true, cited: pullHead });
});

test('the sealed local check identifies a different PR head that lands via rebase', async () => {
    const observed = '7'.repeat(40);
    const f = providerFixture('pr-read', { pull: { headRefOid: observed }, format: 'json' });
    const { delivery, owner, pr } = f;
    owner.head = pr.head.sha = observed;
    Object.assign(pr, { commits: 1 });
    const parent = 'd'.repeat(40);
    f.history.commits = [{ sha: observed, parents: [{ sha: parent }] }];
    const diffs: string[][] = [];
    delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'show' && args.at(-1) === owner.mergeCommit) return parent + '\n';
        if (program === 'git' && args[0] === 'log' && args.includes('--format=%H %P')) {
            expect(args).toEqual(['log', '--first-parent', '--no-patch', '--no-show-signature', '--max-count=1', '--format=%H %P', observed]);
            return observed + ' ' + parent + '\n';
        }
        if (program === 'git' && args[0] === 'diff') {
            expect(args.at(-1)).toBe('--');
            diffs.push(args.slice(-3, -1));
            if (!options?.stdoutPath) throw new Error('Expected file-backed diff output.');
            writeFileSync(options.stdoutPath, 'Synthetic fixing patch');
            return '';
        }
        return f.execute(program, args, options);
    };
    expect(new Set([HEAD, observed, owner.mergeCommit]).size).toBe(3);
    expect(f.assess()).toMatchObject({ pr: owner.pr, cited: observed, observedOpen: true });
    await f.poll();
    expect(diffs).toContainEqual([parent, observed]);
    expect(diffs).toContainEqual([parent, owner.mergeCommit]);
    expect(f.job.status).toBe('cancelled');
    expect(f.record.covered?.retired).toMatchObject({ comment: 301, closeEvent: 302 });
    expect(f.writes).toEqual(['note', 'close']);
});

test.each([
    { pull: { number: 999 } },
    { pull: { url: 'https://github.com/example/other/pull/109' } },
    { proposalOnly: true }
])('a sealed substituted observation or publication proposal cannot close the issue (%j)', async (evidence) => {
    const f = providerFixture('pr-read', evidence);
    await expect(f.poll()).rejects.toThrow(/PR (read|observation)/);
    expect(f.job.status).toBe('blocked');
    expect(f.writes).toEqual([]);
});

test.each(['json', 'tsv'] as const)('reads the current %s output of an already merged PR', (format) => {
    const mergeCommit = 'c'.repeat(40);
    const f = nativeFixture(114, undefined, 'pr-read', false, { format, pull: { state: 'MERGED', mergeCommit } });
    expect(f.source()).toMatchObject({ pr: f.pr, cited: mergeCommit, observedOpen: false });
});

test.each(['unchanged', 'replacement', 'symlink'])('a nested sealed PR read is checked when %s', async (change) => {
    const f = providerFixture('pr-read', { path: 'reads/covering.json' });
    expect(f.assess()).toMatchObject({ pr: f.pr.number, cited: HEAD, observedOpen: true });
    if (change === 'unchanged') {
        await f.poll();
        expect(f.job.status).toBe('cancelled');
        expect(f.writes).toEqual(['note', 'close']);
        return;
    }
    const other = f.proofPath + '.copy';
    writeFileSync(other, readFileSync(f.proofPath));
    if (change === 'replacement') renameSync(other, f.proofPath);
    else {
        unlinkSync(f.proofPath);
        symlinkSync(other, f.proofPath);
    }
    await expect(f.poll()).rejects.toThrow(/sealed worker|symbolic links/);
    expect(f.job.status).toBe('blocked');
    expect(f.writes).toEqual([]);
});
