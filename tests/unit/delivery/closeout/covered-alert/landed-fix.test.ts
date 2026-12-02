import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { landedFix } from '../../../../../server/delivery/closeout/covered-alert/landed-fix';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('reads exact merged delta and current target with the provider-fixed advisory', async () => {
    const f = providerFixture(),
        read = (cited = HEAD) => landedFix(f.delivery, f.record, f.owner, cited, false);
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
            await expect(f.poll()).rejects.toThrow(/no surviving fix|lockfile unavailable|first-parent history/);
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
    await expect(landedFix(f.delivery, f.record, f.owner, HEAD, false)).resolves.toMatchObject({ merge: f.owner.mergeCommit });
});
