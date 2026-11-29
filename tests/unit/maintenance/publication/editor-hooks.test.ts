import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { HUSKY_HOOKS, HUSKY_HOOKS_PATH, HUSKY_RUNNER, huskyDispatchersDigest, huskyInitPresent, provisionHuskyDispatchers } from '../../../../server/maintenance/publication/editor-hooks';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const scratch = () => { const dir = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-editor-hooks-'))); cleanup.push(() => rmSync(dir, { recursive: true, force: true })); return dir; };
const ENV = { PATH: process.env.PATH!, HOME: '/nonexistent', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const sha = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const HUSKY = resolve('node_modules/husky');
/** `.husky/_` and each file in it: its bytes and its complete permission bits. */
const listing = (worktree: string) => [{ name: '.', sha256: '', mode: lstatSync(resolve(worktree, HUSKY_HOOKS_PATH)).mode & 0o7777 },
    ...readdirSync(resolve(worktree, HUSKY_HOOKS_PATH)).sort().map(name => {
        const path = resolve(worktree, HUSKY_HOOKS_PATH, name);
        return { name, sha256: sha(readFileSync(path)), mode: lstatSync(path).mode & 0o7777 };
    })];

test.each([0o022, 0o077])('the dispatchers are exactly what Husky 9.1.7\'s own installer writes where it can configure Git (umask %o)', mask => {
    expect(JSON.parse(readFileSync(resolve(HUSKY, 'package.json'), 'utf8')).version).toBe('9.1.7');
    const previous = process.umask(mask);
    try {
        // Husky's installer, run in a repository whose configuration it may write, under the same umask.
        const reference = scratch();
        execFileSync('git', ['init', '-q', '--template='], { cwd: reference, env: ENV });
        const result = execFileSync(process.execPath, ['--input-type=module', '-e', `const { default: install } = await import(${JSON.stringify(resolve(HUSKY, 'index.js'))}); process.stdout.write(String(install()))`],
            { cwd: reference, env: ENV, encoding: 'utf8' });
        expect(result).toBe('');
        const clone = scratch();
        provisionHuskyDispatchers(clone);
        expect(listing(clone)).toEqual(listing(reference));
        expect(readdirSync(resolve(clone, HUSKY_HOOKS_PATH)).sort()).toEqual([...HUSKY_HOOKS, '.gitignore', 'h', 'husky.sh'].sort());
    } finally { process.umask(previous); }
});

test('the runner is the pinned Husky 9.1.7 runner the push destination checks', () => {
    expect(sha(HUSKY_RUNNER)).toBe('70200b200ca709b0622784f93839a5b2872333a917a09afddefd7dc2d8cdc680');
    expect(HUSKY_RUNNER).toBe(readFileSync(resolve(HUSKY, 'husky'), 'utf8'));
    expect(readFileSync(resolve('server/github/identity/push-destination.ts'), 'utf8')).toContain(`HUSKY_RUNNER = '${sha(HUSKY_RUNNER)}'`);
});

test('the binding changes with any byte, mode, extra file or link, and only then', () => {
    const clone = scratch();
    provisionHuskyDispatchers(clone);
    const bound = huskyDispatchersDigest(clone);
    expect(huskyDispatchersDigest(clone)).toBe(bound);
    const dir = resolve(clone, HUSKY_HOOKS_PATH);
    writeFileSync(resolve(dir, 'pre-commit'), '#!/usr/bin/env sh\nexit 0\n');
    const changed = huskyDispatchersDigest(clone);
    expect(changed).not.toBe(bound);
    chmodSync(resolve(dir, 'h'), 0o755);
    expect(huskyDispatchersDigest(clone)).not.toBe(changed);
    const moded = huskyDispatchersDigest(clone);
    writeFileSync(resolve(dir, 'extra'), '');
    expect(huskyDispatchersDigest(clone)).not.toBe(moded);
    const other = scratch();
    provisionHuskyDispatchers(other);
    rmSync(resolve(other, HUSKY_HOOKS_PATH, 'h'));
    symlinkSync(resolve(clone, HUSKY_HOOKS_PATH, 'h'), resolve(other, HUSKY_HOOKS_PATH, 'h'));
    expect(huskyDispatchersDigest(other)).not.toBe(bound);
    const missing = scratch();
    expect(huskyDispatchersDigest(missing)).toBe(sha('not plain directories'));
});

test('the dispatchers go only into a plain committed .husky and never over an existing .husky/_', () => {
    const existing = scratch();
    mkdirSync(resolve(existing, HUSKY_HOOKS_PATH), { recursive: true });
    expect(() => provisionHuskyDispatchers(existing)).toThrow(/already has \.husky\/_/);
    const linked = scratch(), elsewhere = scratch();
    symlinkSync(elsewhere, resolve(linked, '.husky'));
    expect(() => provisionHuskyDispatchers(linked)).toThrow(/not a plain directory/);
    expect(readdirSync(elsewhere)).toEqual([]);
});

test('a Husky init.sh in the home, or no known home, is reported by name without opening it', () => {
    const home = scratch();
    expect(huskyInitPresent(home)).toBe(false);
    mkdirSync(resolve(home, '.config', 'husky'), { recursive: true });
    writeFileSync(resolve(home, '.config', 'husky', 'init.sh'), 'export HUSKY=0\n', { mode: 0o000 });
    expect(huskyInitPresent(home)).toBe(true);
    expect(huskyInitPresent(undefined)).toBe(true);
    // A relative home names no one file: the runner would resolve it from the hook's own directory.
    expect(huskyInitPresent('relative/home')).toBe(true);
    expect(huskyInitPresent('')).toBe(true);
});
