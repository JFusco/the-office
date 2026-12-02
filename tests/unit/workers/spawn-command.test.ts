import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { GitHubCalls } from '../../../server/github/github-calls';
import { spawnCommand } from '../../../server/workers/spawn-command';
import { command, CommandFailure } from '../../../server/workers/process';

test('the real guarded leaf refuses live provider CLIs under unit tests and still runs local programs', async () => {
    for (const program of ['gh', '/opt/homebrew/bin/gh', 'twg', 'az'])
        await expect(spawnCommand(program, ['api', 'user'], { readOnly: true }), program).rejects.toThrow('blocked under unit tests');
    await expect(spawnCommand('git', ['--version'], { readOnly: true })).resolves.toMatch(/git version/);
});

test('a cancelled call is refused before dispatch', async () => {
    const controller = new AbortController(); controller.abort();
    const refusal = await spawnCommand('git', ['--version'], { signal: controller.signal }).catch(error => error);
    expect(refusal).toBeInstanceOf(CommandFailure);
    expect(refusal).toMatchObject({ category: 'cancelled', dispatched: false });
});

test('through a bound Office runner over the real leaf the guard still holds, and a refused call is not counted', async () => {
    const calls = new GitHubCalls();
    await calls.bind(async () => {
        await expect(command('gh', ['api', 'user'], { readOnly: true })).rejects.toThrow('blocked under unit tests');
        await expect(command('git', ['--version'], { readOnly: true })).resolves.toMatch(/git version/);
    });
    await expect(calls.run('gh', ['api', 'user'], { readOnly: true })).rejects.toThrow('blocked under unit tests');
    expect(calls.report().totals.invocations).toBe(0);
});

test('a read-only command retains exact binary stdout to an exclusive file', async () => {
    const root = mkdtempSync(join(tmpdir(), 'office-command-output-'));
    try {
        const path = join(root, 'out.bin');
        const args = ['-e', 'process.stdout.write(Buffer.from([255, 128, 0, 10]));'];
        await expect(spawnCommand(process.execPath, args, { stdoutPath: path })).rejects.toThrow('read-only');
        await expect(spawnCommand(process.execPath, args, { readOnly: true, stdoutPath: path })).resolves.toBe('');
        expect(readFileSync(path)).toEqual(Buffer.from([255, 128, 0, 10]));
        await expect(spawnCommand(process.execPath, args, { readOnly: true, stdoutPath: path })).rejects.toThrow('EEXIST');
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});


test('text stdout flushes an unfinished UTF-8 sequence once when the pipe ends', async () => {
    const chunks: string[] = [];
    const args = ['-e', 'process.stdout.write(Buffer.from([65, 226, 130]));'];
    await expect(spawnCommand(process.execPath, args, {
        readOnly: true,
        onOutput(stream, text) { if (stream === 'stdout') chunks.push(text); },
    })).resolves.toBe('A\uFFFD');
    expect(chunks).toEqual(['A', '\uFFFD']);
});
