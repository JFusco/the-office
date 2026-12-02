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

test('identical failed turns carry native exit evidence only when the runner did not stop the process', async () => {
    const transcript = [
        {type:'thread.started', thread_id:'a008dba1-0c16-43dd-acd9-da592f8659a8'}, {type:'turn.started'},
        {type:'turn.failed', error:{message:'synthetic failure'}},
    ].map(event => JSON.stringify(event) + '\n').join('');
    const finish = 'require("node:fs").writeSync(1, ' + JSON.stringify(transcript) + '); process.exit(23);';
    for (const stop of [false, true]) {
        const controller = new AbortController();
        const script = stop ? 'process.on("SIGTERM", () => {' + finish + '}); console.error("ready"); setInterval(() => {}, 1000);' : finish;
        let stdout = '';
        const error = await spawnCommand(process.execPath, ['-e', script], {
            signal: controller.signal, interruptFirst:false,
            onOutput(stream, text) {
                if (stream === 'stdout') stdout += text;
                if (stream === 'stderr' && text.includes('ready')) controller.abort();
            },
        }).catch(e => e);
        expect(error).toBeInstanceOf(CommandFailure);
        expect(stdout).toBe(transcript);
        expect(error.nativeExitCode).toBe(stop ? undefined : 23);
    }
});
