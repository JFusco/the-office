import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { afterEach, expect, test, vi } from 'vitest';
import { candidateWorkspace, commitIdentity } from '../../../server/overlord/candidate-workspace';
import type { command } from '../../../server/workers/process';
import { proof } from './repair-fixture';

const home = vi.hoisted(() => ({ path: '' }));
vi.mock('node:os', async importOriginal => ({ ...await importOriginal<typeof import('node:os')>(), homedir: () => home.path }));
vi.mock('../../../server/github/identity/push-destination', () => ({ pushHookChain: async () => 'fixture' }));
afterEach(() => { if (home.path) rmSync(home.path, { recursive: true, force: true }); home.path = ''; });
const author = { login: 'office-repair[bot]', id: 42 };
function fixture() {
    home.path = realpathSync(mkdtempSync(join(tmpdir(), 'office-synthetic-clone-')));
    const { base: source, branch } = proof();
    const dir = join(home.path, 'new'), repo = join(home.path, 'repo');
    mkdirSync(repo);
    const pnpm = join(home.path, 'Library/pnpm/.tools/pnpm/12.26.0/node_modules/pnpm/pnpm');
    mkdirSync(dirname(pnpm), { recursive: true });
    writeFileSync(pnpm, 'fixture', { mode: 0o755 });
    const origin = 'https://github.com/JFusco/the-office.git';
    const steps: string[] = [];
    const execute: typeof command = async (program, args, options) => {
        expect(options?.env).toBeUndefined();
        expect(options?.replaceEnv?.GIT_ALLOW_PROTOCOL).toBe('file');
        expect(options?.replaceEnv?.GH_TOKEN).toBeUndefined();
        expect(options?.replaceEnv?.HUSKY).toBe('1');
        expect(options?.replaceEnv?.HOME).not.toBe(home.path);
        const [op] = args;
        steps.push(op);
        if (options?.cwd === repo) expect(['remote', 'cat-file']).toContain(op);
        if (program === pnpm) {
            if (op === '--version') return '12.26.0';
            expect(args).toEqual(expect.arrayContaining(['install', '--offline', '--ignore-scripts', '--frozen-lockfile', '--package-import-method=copy',
                '--config.cache-dir=' + join(home.path, 'Library/Caches/pnpm')]));
            return '';
        }
        if (program === process.execPath) {
            expect(args).toEqual(['node_modules/husky/bin.js']);
            mkdirSync(join(dir, '.husky/_'), { recursive: true });
            writeFileSync(join(dir, '.husky/_/h'), 'runner');
            for (const hook of ['pre-commit', 'commit-msg', 'pre-push', 'post-commit'])
                for (const name of [hook, '_/' + hook]) writeFileSync(join(dir, '.husky', name), 'fixture', { mode: 0o755 });
            return '';
        }
        expect(program).toBe('/usr/bin/git');
        switch (op) {
            case 'clone':
                expect(args).toEqual(expect.arrayContaining(['--no-hardlinks', '--no-checkout', repo, dir]));
                mkdirSync(join(dir, '.git'));
                writeFileSync(join(dir, '.git/config'), 'config');
                return '';
            case 'switch':
                expect(args).toEqual(['switch', '--no-track', '-c', branch, source]);
                writeFileSync(join(dir, 'package.json'), JSON.stringify({ packageManager: 'pnpm@12.26.0',
                    scripts: { 'verify:ci': 'pnpm build && pnpm test', build: 'tsc --noEmit && vite build', test: 'vitest run' } }));
                return '';
            case 'cat-file': return 'commit';
            case 'remote': return origin;
            case 'status': return '';
            case 'rev-parse': return source;
            case 'symbolic-ref': return 'refs/heads/' + branch;
            case 'config': return '.husky/_';
            default: throw Error('Unexpected command');
        }
    };
    const input = { repo, dir, source, branch, author };
    return { input, steps, run: () => candidateWorkspace(input, execute) };
}

test('uses one clean independent clone, its pinned offline installer and active hooks', async () => {
    const { input, run, steps } = fixture();
    const workspace = await run();
    expect(steps).toContain('install');
    expect(steps).not.toContain('commit');
    writeFileSync(join(input.dir, '.husky/commit-msg'), 'changed');
    await expect(workspace.verify(input.source)).rejects.toThrow('changed');
});
test('an occupied candidate directory is left alone', async () => {
    const { input, run, steps } = fixture();
    mkdirSync(input.dir);
    await expect(run()).rejects.toThrow();
    expect(steps).toEqual([]);
});
test('predicts one exact commit without calling git or committing a branch', () => {
    const a = commitIdentity(author, 1_800_000_000);
    expect(a.head('b'.repeat(40), 'a'.repeat(40))).toMatch(/^[0-9a-f]{40}$/);
    expect(a.head('b'.repeat(40), 'a'.repeat(40))).not.toBe(a.head('c'.repeat(40), 'a'.repeat(40)));
    expect(a.env.GIT_AUTHOR_EMAIL).toBe('42+office-repair[bot]@users.noreply.github.com');
    expect(() => commitIdentity({ login: 'operator', id: 1 }, 0)).toThrow();
});
