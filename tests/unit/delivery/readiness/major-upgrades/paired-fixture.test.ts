import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { command } from '../../../../../server/workers/process';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

// A disposable repository only. No hooks, remote, credentials, package installation or provider access.
function writeFixture(cwd: string, commit: boolean) {
    const env = { HOME: cwd, PATH: '/usr/bin:/bin', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
    const git = (...args: string[]) => execFileSync('/usr/bin/git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, env });
    git('init', '--quiet', '--template=', '--initial-branch=fixture');
    writeFileSync(resolve(cwd, 'package.json'), JSON.stringify({ type: 'module', packageManager: 'pnpm@12.29.0' }));
    writeFileSync(resolve(cwd, 'check.cjs'), "module.exports = value => /^[a-f0-9]{40}$/.test(value)");
    writeFileSync(resolve(cwd, 'usage.test.ts'), `
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import valid from './check.cjs';
test('supports usage', () => assert.ok(valid('c'.repeat(40))));
test('rejects invalid', () => assert.ok(!valid('not a commit')));
test('supports a committed Git fixture', () => {
    assert.equal(process.env.GITHUB_TOKEN, undefined);
    const ref = readFileSync('.git/HEAD', 'utf8').trim().slice(5);
    assert.ok(valid(readFileSync('.git/' + ref, 'utf8').trim()));
});
`);
    if (commit) {
        git('add', 'package.json', 'usage.test.ts', 'check.cjs');
        git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-q', '-m', 'Fixture');
    }
}

test.each([true, false])('paired ESM tests use the installed Node, a .cjs mock and Git metadata (after commit %s)', async commit => {
    const f = majorFixture(), original = f.delivery.execute;
    vi.stubEnv('GITHUB_TOKEN', 'fixture-must-never-be-inherited');
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/tar') {
            writeFixture(resolve(options!.cwd!, args.at(-1)!), args.at(-1) === 'before' || commit);
            return '';
        }
        if (program !== '/usr/bin/sandbox-exec' || !args.includes('--test')) return original(program, args, options);
        expect(args[1]).not.toContain('network-outbound');
        expect(options?.replaceEnv).not.toHaveProperty('GITHUB_TOKEN');
        expect(args[2]).toBe(realpathSync(process.execPath));
        if (process.platform === 'darwin') return command(program, args, options);
        // Hosted Linux has no sandbox-exec. Restrict the synthetic fixture to its own files and no child processes.
        return command(args[2], ['--permission', '--allow-fs-read=' + options!.cwd, '--test-isolation=none', ...args.slice(3)], options);
    };
    await f.gate();
    if (commit) {
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
        return;
    }
    await expect(f.step()).rejects.toMatchObject({ evidence: { side: 'after', step: 'test', outcome: 'failed', exit: 1 } });
    const dir = resolve(f.store.dataRoot, 'ticket-work', f.job.id);
    const { diagnostic } = JSON.parse(readFileSync(resolve(dir, 'last-major-qa-failure.json'), 'utf8'));
    const { stdout } = JSON.parse(readFileSync(resolve(dir, diagnostic), 'utf8'));
    expect(stdout).toContain('ok 2 - rejects invalid');
    expect(stdout).toContain('not ok 3 - supports a committed Git fixture');
});
