import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { command } from '../../../../server/workers/process';
import { committedPayloads, detachedPayload } from '../../../../server/maintenance/publication/hook-payloads';
import { detachedHook, sleeper } from './support/detached-hook';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const ENV = { PATH: process.env.PATH!, HOME: '/nonexistent', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, env: ENV, encoding: 'utf8' }).trim();
const sha = (text: string) => createHash('sha256').update(text).digest('hex');

test('a detached hook yields its exact program; a hook that starts no session yields nothing', () => {
    expect(detachedPayload('post-commit', detachedHook(sleeper(1)))).toEqual({ hook: 'post-commit', sha256: sha(sleeper(1)), text: sleeper(1) });
    expect(detachedPayload('pre-commit', '#!/bin/sh\npnpm exec lint-staged\n')).toBeUndefined();
});

test('a program the shell or Python would change, or more than one, is unreadable and never credited', () => {
    for (const program of ['\nprint("x")\n', '\nprint(\'$HOME\')\n', '\nprint(\'\\n\')\n', '\nprint(`x`)\n', '\nprint(\'é\')\n', '\n\t1\n', '   \n'])
        expect(detachedPayload('post-commit', detachedHook(program))).toMatchObject({ hook: 'post-commit', sha256: '', unreadable: expect.any(String) });
    const twice = `${detachedHook(sleeper(1))}\n_src = '''x'''\n`;
    expect(detachedPayload('post-commit', twice)).toMatchObject({ unreadable: expect.stringMatching(/supported launcher/) });
    const unclosed = detachedHook(sleeper(1)).replace(`_src = '''${sleeper(1)}'''`, "_src = '''open");
    expect(detachedPayload('post-commit', unclosed)).toMatchObject({ unreadable: expect.stringMatching(/not closed/) });
});

test('a hook that declares _src but starts another program, or names a session only in a comment, is unreadable', () => {
    const other = detachedHook(sleeper(1)).replace("_cmd = [sys.executable, '-c', _src]", "_cmd = [sys.executable, '-c', 'import time']");
    expect(detachedPayload('post-commit', other)).toMatchObject({ sha256: '', unreadable: expect.stringMatching(/supported launcher/) });
    const commented = detachedHook(sleeper(1)).replace('subprocess.Popen(_cmd, start_new_session=True, **_kw)', '# start_new_session=True\nsubprocess.Popen(_cmd, **_kw)');
    expect(detachedPayload('post-commit', commented)).toMatchObject({ sha256: '', unreadable: expect.stringMatching(/supported launcher/) });
    const reassigned = detachedHook(sleeper(1)).replace("_cmd = [sys.executable, '-c', _src]", "_cmd = [sys.executable, '-c', _src]\n_cmd = ['/bin/true']");
    expect(detachedPayload('post-commit', reassigned)).toMatchObject({ sha256: '', unreadable: expect.stringMatching(/supported launcher/) });
});

test('programs come from the hooks committed at the base, from the clone\'s objects, not from its working files', async () => {
    const repo = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-hook-payloads-')));
    cleanup.push(() => rmSync(repo, { recursive: true, force: true }));
    git(repo, 'init', '-q', '--template=', '-b', 'main');
    mkdirSync(resolve(repo, '.husky'));
    writeFileSync(resolve(repo, '.husky', 'post-commit'), detachedHook(sleeper(2)), { mode: 0o755 });
    writeFileSync(resolve(repo, '.husky', 'pre-commit'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
    // Not a hook Husky dispatches, including a name that only begins with one before a tab: never read.
    writeFileSync(resolve(repo, '.husky', 'notes'), detachedHook(sleeper(3)));
    writeFileSync(resolve(repo, '.husky', 'post-checkout\tcopy'), detachedHook(sleeper(4)), { mode: 0o755 });
    git(repo, 'add', '.husky'); git(repo, '-c', 'user.name=F', '-c', 'user.email=f@example.invalid', 'commit', '-q', '-m', 'hooks');
    const base = git(repo, 'rev-parse', 'HEAD');
    // The editor's working change after the base does not move the program the harness links.
    writeFileSync(resolve(repo, '.husky', 'post-commit'), detachedHook(sleeper(9)));
    chmodSync(resolve(repo, '.husky', 'post-commit'), 0o755);
    expect(await committedPayloads(command, repo, base)).toEqual([{ hook: 'post-commit', sha256: sha(sleeper(2)), text: sleeper(2) }]);
});
