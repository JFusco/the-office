import { mkdtempSync, readFileSync, rmSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { GitHubCalls } from '../../../server/github/github-calls';
import { spawnCommand } from '../../../server/workers/spawn-command';
import { command, CommandFailure } from '../../../server/workers/process';

import type { WriteObservation } from '../../../server/workers/binary-write-observation';

const faults = vi.hoisted(() => ({ mode: '', fd: -1, calls: 0, path: '' }));
vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    return { ...fs, openSync: (...args: Parameters<typeof fs.openSync>) => {
        const fd = fs.openSync(...args);
        if (faults.path && args[0] === faults.path && args[1] === 'wx') faults.fd = fd;
        return fd;
    }, writeSync: (fd: number, buffer: Buffer, offset: number, length: number, position: number | null) => {
        if (fd === faults.fd && faults.mode) {
            if (faults.mode === 'partial' && faults.calls) throw new Error('synthetic write failure');
            faults.calls++;
            if (['short','partial'].includes(faults.mode)) length = Math.min(length,2);
        }
        return fs.writeSync(fd,buffer,offset,length,position);
    }, closeSync: (fd: number) => {
        fs.closeSync(fd);
        if (fd === faults.fd && faults.mode === 'close') throw new Error('synthetic close failure');
    } };
});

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


test('a synchronous spawn rejection retains the creation and closes the archive with no child', async () => {
    const root = mkdtempSync(join(tmpdir(), 'office-spawn-rejection-')), path = join(root, 'archive');
    const invocation = crypto.randomUUID(), results: WriteObservation[] = [];
    try {
        // Node rejects a NUL argument synchronously before creating a child.
        await expect(spawnCommand(process.execPath, ['\0'], { readOnly: true, stdoutPath: path,
            observeBinaryWrite: { invocation, checkDestination() {}, completed: observation => results.push(observation) },
        })).rejects.toMatchObject({ code: 'ERR_INVALID_ARG_VALUE' });
        expect(results).toHaveLength(1);
        expect(results[0]).toMatchObject({ invocation, officePid: process.pid, accepted: 0,
            initial: { dev: expect.any(Number), ino: expect.any(Number), size: 0 }, result: 'command-failed' });
        expect(results[0].childPid).toBeUndefined();
        expect(results[0].final).toEqual(results[0].initial);
        expect(readFileSync(path)).toHaveLength(0);
    } finally { rmSync(root, { recursive: true, force: true }); }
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

/** Blocks this thread without running any callback, as a stalled event loop does. */
const stallEventLoop = (milliseconds: number) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
const timedOut = (readOnly: boolean) => readOnly
    ? { message: '/bin/sh read timed out; saved observations retained; safe to retry the read', category: 'transient-read' }
    : { message: '/bin/sh timed out; previous action outcome must be reconciled', category: 'uncertain-effect' };

test('a command that exits while the event loop stalls past its deadline settles on its exit code', async () => {
    for (const readOnly of [true, false])
        for (const limits of [{ timeout: 200 }, { timeout: 0, inactivityTimeout: 200 }]) {
            const run = spawnCommand('/bin/sh', ['-c', 'echo ok'], { readOnly, ...limits });
            stallEventLoop(1000);
            await expect(run, JSON.stringify({ readOnly, ...limits })).resolves.toBe('ok\n');
        }
});

test('a command still running at its deadline is stopped as before, read-only and write alike', async () => {
    for (const readOnly of [true, false])
        for (const stalled of [false, true]) {
            const run = spawnCommand('/bin/sh', ['-c', 'sleep 10'], { readOnly, timeout: 200 });
            if (stalled) stallEventLoop(1000);
            const failure = await run.catch(error => error);
            expect(failure).toBeInstanceOf(CommandFailure);
            expect(failure, JSON.stringify({ readOnly, stalled })).toMatchObject(timedOut(readOnly));
        }
});

test('a leader that exits while a helper holds its pipes is stopped after one more deadline', async () => {
    for (const readOnly of [true, false]) {
        // A deadline long enough that the leader has surely exited by the first one, even on a loaded machine.
        const started = performance.now();
        const failure = await spawnCommand('/bin/sh', ['-c', 'sleep 10 & echo ok'], { readOnly, timeout: 1000 }).catch(error => error);
        expect(failure).toMatchObject(timedOut(readOnly));
        // About two deadlines; well before the helper would let go of the pipe.
        expect(performance.now() - started).toBeGreaterThanOrEqual(1900);
        expect(performance.now() - started).toBeLessThan(6000);
    }
});

test.each(['short','partial','close','nonzero','replacement','second writer','exists'])('real Office output writer observes %s against a synthetic local child',async mode => {
    const root = mkdtempSync(join(tmpdir(),'office-leaf-proof-')), path = join(root,'archive');
    const results: WriteObservation[] = [], payload = 'abcdefgh';
    const invocation = crypto.randomUUID(); let checks = 0;
    Object.assign(faults,{mode,fd:-1,calls:0,path});
    try {
        if (mode === 'exists') writeFileSync(path,'reserved bytes');
        const call = spawnCommand(process.execPath,['-e',`process.stdout.write('abcdefgh'); process.exitCode=${mode === 'nonzero' ? 1 : 0}`],{
            stdoutPath:path, stdoutLimit:64, readOnly:true, observeBinaryWrite:{invocation,completed:r=>results.push(r),
                checkDestination() {
                    if (++checks !== 2) return;
                    if (mode === 'second writer') writeFileSync(path,'xxxxxxxx');
                    if (mode === 'replacement') { renameSync(path,path+'.old'); writeFileSync(path,payload,{mode:0o600}); }
                }},
        });
        if (['partial','close','nonzero','exists'].includes(mode)) await expect(call).rejects.toThrow();
        else await expect(call).resolves.toBe('');
        if(mode === 'exists') { expect(results).toEqual([]); expect(readFileSync(path,'utf8')).toBe('reserved bytes'); return; }
        expect(results[0]).toMatchObject({ invocation,officePid:process.pid,childPid:expect.any(Number),accepted:mode === 'partial' ? 2 : 8,
            result:({short:'matched',partial:'partial-write',close:'close-failed',nonzero:'command-failed',replacement:'conflicting-identity','second writer':'conflicting-bytes'})[mode] });
        if(mode === 'short') expect(faults.calls).toBe(4);
    } finally { Object.assign(faults,{mode:'',fd:-1,path:''}); rmSync(root,{recursive:true,force:true}); }
});
