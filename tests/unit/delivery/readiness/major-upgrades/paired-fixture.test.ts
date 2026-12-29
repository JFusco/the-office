import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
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
test('deferred BigInt check', { todo: 'later' }, () => assert.equal(1n, 2n));
`);
    if (commit) {
        git('add', 'package.json', 'usage.test.ts', 'check.cjs');
        git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-q', '-m', 'Fixture');
    }
}

function runNodeFixture(program: string, args: string[], options: Parameters<typeof command>[2]) {
    if (process.platform === 'darwin') return command(program, args, options);
    // Hosted Linux has no sandbox-exec. Restrict the fixture to its own files and no child processes.
    return command(args[2], ['--permission', '--allow-fs-read=' + options!.cwd,
        '--allow-fs-write=' + resolve(options!.cwd!, '.test-home/paired-results.json'), '--test-isolation=none', ...args.slice(3)], options);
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
        return runNodeFixture(program, args, options);
    };
    await f.gate();
    if (commit) {
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
        for (const side of ['before', 'after']) {
            const path = resolve(f.job.steps[0].major!.root, side + '.json');
            expect(JSON.parse(readFileSync(path, 'utf8'))).toMatchObject({ version: 2, side });
        }
        return;
    }
    await expect(f.step()).rejects.toMatchObject({ evidence: { side: 'after', step: 'test', outcome: 'failed', exit: 1 } });
    const dir = resolve(f.store.dataRoot, 'ticket-work', f.job.id);
    const { diagnostic } = JSON.parse(readFileSync(resolve(dir, 'last-major-qa-failure.json'), 'utf8'));
    const { stdout } = JSON.parse(readFileSync(resolve(dir, diagnostic), 'utf8'));
    expect(stdout).toContain('ok 2 - rejects invalid');
    expect(stdout).toContain('not ok 3 - supports a committed Git fixture');
});

test.each(['empty file', 'nested empty file', 'parent', 'two leaves', 'rewritten report'])('installed Node validates selected leaves with %s', async mode => {
    const empty = mode === 'nested empty file' ? 'pkg/empty.test.ts' : 'empty.test.ts';
    const f = majorFixture(evidence => {
        if (mode.endsWith('empty file')) Object.assign(evidence[1], { path: empty, summary: empty });
        if (mode === 'parent') evidence[1].summary = 'parent';
    });
    const execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/tar') {
            await execute(program, args, options);
            const cwd = resolve(options!.cwd!, args.at(-1)!);
            if (mode === 'nested empty file') mkdirSync(resolve(cwd, 'pkg'), { recursive: true });
            writeFileSync(resolve(cwd, empty), '');
            const title = mode === 'two leaves' ? 'rejects invalid' : mode === 'rewritten report' ? 'unrelated sibling' : '';
            const children = title ? `await t.test('${title}', () => {});` : '';
            writeFileSync(resolve(cwd, 'usage.test.ts'), `import test from 'node:test';
test('parent', async t => { await t.test('supports usage', () => {}); ${children} });`);
            return '';
        }
        if (program !== '/usr/bin/sandbox-exec' || !args.includes('--test')) return execute(program, args, options);
        const output = await runNodeFixture(program, args, options);
        if (mode === 'rewritten report') {
            const path = resolve(options!.cwd!, '.test-home/paired-results.json');
            const report = readFileSync(path, 'utf8');
            expect(report).toContain('"name":"unrelated sibling"');
            writeFileSync(path, report.replace('"name":"unrelated sibling"', '"name":"rejects invalid"'));
        }
        return output;
    };
    await f.gate();
    if (mode === 'two leaves') {
        await f.step();
        const root = f.job.steps[0].major!.root;
        for (const side of ['before', 'after']) {
            const receipt = JSON.parse(readFileSync(resolve(root, side + '.json'), 'utf8'));
            expect(receipt).toMatchObject({ version: 2, side, observed: [{ nesting: 1 }, { nesting: 1 }] });
        }
    } else {
        const error = await f.step().catch(error => error);
        expect(error).toMatchObject({ evidence: { outcome: 'incomplete', exit: 0 } });
        if (mode === 'rewritten report') {
            const path = resolve(f.store.dataRoot, 'ticket-work', f.job.id, error.evidence.diagnostic);
            expect(JSON.parse(readFileSync(path, 'utf8')).failureMessage).toBe('Native test report changed after reporter completion');
        }
        expect(f.job.steps).toHaveLength(0);
    }
});
