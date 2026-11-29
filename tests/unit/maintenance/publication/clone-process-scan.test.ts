import { expect, test } from 'vitest';
import { spawn } from 'node:child_process';
import { instanceOf, parseCwdHolders, parseProcArgs, parseProcessMeta, readArguments, readProcessMeta } from '../../../../server/maintenance/publication/clone-process-scan';
import { command } from '../../../../server/workers/process';

test('process rows keep each process\'s group, state and start time, and nothing else', () => {
    const rows = parseProcessMeta('    1     1 Ss   Sun Nov 29 08:00:00 2026\n  412   412 Ss   Mon Dec  1 09:05:07 2026\n  413   400 S+   Sun Nov 29 08:00:01 2026\n');
    expect([...rows.values()]).toEqual([
        { pid: 1, pgid: 1, state: 'Ss', start: 'Sun Nov 29 08:00:00 2026' },
        { pid: 412, pgid: 412, state: 'Ss', start: 'Mon Dec 1 09:05:07 2026' },
        { pid: 413, pgid: 400, state: 'S+', start: 'Sun Nov 29 08:00:01 2026' },
    ]);
    expect(instanceOf(rows.get(412)!)).toBe('412@Mon Dec 1 09:05:07 2026');
    expect(() => parseProcessMeta('')).toThrow(/empty/);
    // A row with arguments, or without a start time, is not this inventory.
    expect(() => parseProcessMeta('  412   412 Ss   Sun Nov 29 08:00:00 2026 /usr/bin/python3\n')).toThrow(/malformed/);
    expect(() => parseProcessMeta('  412   412 Ss\n')).toThrow(/malformed/);
});

test('holders are the processes working in the clone root or below it, and nothing beside it', () => {
    const raw = ['p10', 'fcwd', 'n/tmp/office-maintenance/editor-1', 'p11', 'fcwd', 'n/tmp/office-maintenance/editor-1/repo/src', 'p12', 'fcwd', 'n/tmp/office-maintenance/editor-10', 'p13', 'fcwd', 'n/'].join('\n');
    expect([...parseCwdHolders(raw, '/tmp/office-maintenance/editor-1')]).toEqual([10, 11]);
});

test('an empty, malformed or incomplete working-directory inventory is a failed read, never an empty set', () => {
    const root = '/tmp/office-maintenance/editor-1';
    // One process outside the clone, and a second with no directory: its directory is unknown, so the read fails.
    expect(() => parseCwdHolders('p1\nfcwd\nn/\np500\nfcwd\n', root)).toThrow(/no directory for process 500/);
    expect(() => parseCwdHolders('', root)).toThrow(/empty/);
    expect(() => parseCwdHolders('n/tmp/x', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p0\nn/tmp', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nnrelative/path', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nn/a\nn/b', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nn/a\np7\nn/a', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nx?\nn/a', root)).toThrow(/malformed/);
    // An unexpected descriptor, a second descriptor, or a descriptor after the directory: not a working-directory inventory.
    expect(() => parseCwdHolders('p7\nftxt\nn/a', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nfcwd\nfcwd\nn/a', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('p7\nfcwd\nn/a\nfcwd\n', root)).toThrow(/malformed/);
    expect(() => parseCwdHolders('fcwd\np7\nn/a', root)).toThrow(/malformed/);
    expect([...parseCwdHolders(`p7\nfcwd\nn${root}\np8\nn/\n`, root)]).toEqual([7]);
});

test('a process table naming one id twice is malformed', () => {
    expect(() => parseProcessMeta('  412   412 Ss   Sun Nov 29 08:00:00 2026\n  412   412 Ss   Sun Nov 29 08:00:09 2026\n')).toThrow(/malformed/);
});

/** A kernel argument record: argc, the executable path, padding, then each argument, NUL-terminated. */
const record = (executable: string, argv: string[]) => {
    const argc = Buffer.alloc(4); argc.writeInt32LE(argv.length);
    return Buffer.concat([argc, Buffer.from(`${executable}\0\0\0`), ...argv.map(arg => Buffer.from(`${arg}\0`)), Buffer.from('PATH=/bin\0')]).toString('hex');
};

test('the argument record keeps each argument whole, with its own boundaries', () => {
    expect(parseProcArgs(record('/usr/bin/python3', ['/usr/bin/python3', '-c', '\nimport time\ntime.sleep(1)\n', 'x y'])))
        .toEqual({ executable: '/usr/bin/python3', argv: ['/usr/bin/python3', '-c', '\nimport time\ntime.sleep(1)\n', 'x y'] });
    expect(() => parseProcArgs('')).toThrow(/malformed/);
    expect(() => parseProcArgs('zz')).toThrow(/malformed/);
    expect(() => parseProcArgs(record('/usr/bin/python3', []))).toThrow(/malformed/);
    expect(() => parseProcArgs(record('/usr/bin/python3', ['a', 'b']).slice(0, -24))).toThrow(/truncated/);
});

test.runIf(process.platform === 'darwin')('on this host, a live process reads back with its exact arguments, its session and its start time', async () => {
    const child = spawn('python3', ['-c', '\nimport time\ntime.sleep(3)\n', 'x y'], { detached: true, stdio: 'ignore' });
    try {
        await new Promise(done => setTimeout(done, 700));
        const args = await readArguments(command, child.pid!);
        expect(args.argv.slice(1)).toEqual(['-c', '\nimport time\ntime.sleep(3)\n', 'x y']);
        expect(args.executable).toMatch(/python3(\.\d+)?$/);
        expect((await readProcessMeta(command)).get(child.pid!)).toMatchObject({ pid: child.pid, pgid: child.pid, state: expect.stringContaining('s') });
    } finally { child.kill(); }
}, 15000);
