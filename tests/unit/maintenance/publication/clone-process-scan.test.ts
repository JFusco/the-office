import { expect, test } from 'vitest';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { instanceOf, parseCwdHolders, parseProcessMeta, parseProgramMatch, PROC_ARGS_MATCH, readProcessMeta, readProgramMatch } from '../../../../server/maintenance/publication/clone-process-scan';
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

test('the helper answers none, or a match with its executable and argv[0], and nothing else', () => {
    const hex = (text: string) => Buffer.from(text).toString('hex');
    expect(parseProgramMatch('none\n')).toBeUndefined();
    expect(parseProgramMatch('match 1')).toEqual({ index: 1 });
    // No string of the record is accepted in the answer, so none can leave the helper unnoticed.
    for (const output of ['', 'match', 'match x', `match 0 ${hex('/usr/bin/python3')}`, 'none extra', `match 0 ${hex('a')} ${hex('b')}`]) expect(() => parseProgramMatch(output)).toThrow(/malformed/);
});

test.runIf(existsSync('/usr/bin/perl'))('the helper compares inside itself, so no argument or environment byte of a synthetic kernel record leaves it', () => {
    const program = '\nimport time\n';
    const sentinel = 'OFFICE_SYNTHETIC_SENTINEL=value-not-for-the-harness';
    // A synthetic kernel record: argc, the executable path, padding, the arguments, then an environment.
    const kernel = (argv: string[], executable = '/usr/bin/python3') => {
        const argc = Buffer.alloc(4); argc.writeInt32LE(argv.length);
        return Buffer.concat([argc, Buffer.from(`${executable}\0\0\0`), ...argv.map(arg => Buffer.from(`${arg}\0`)), Buffer.from(`${sentinel}\0`)]).toString('hex');
    };
    // `shown` stands for how `ps` renders the real argument vector: joined with spaces, newlines as \\012.
    const render = (argv: string[]) => argv.join(' ').replace(/\n/g, '\\012');
    const ask = (record: string, programs: string[], real: string[]) => execFileSync('/usr/bin/perl', ['-e',
        `my ($hex, $shown, @programs) = @ARGV; @programs = map { pack("H*", $_) } @programs; $shown = pack("H*", $shown); my $buf = pack("H*", $hex); sub shown { return $shown; } ${PROC_ARGS_MATCH}`,
        record, Buffer.from(render(real)).toString('hex'), ...programs.map(text => Buffer.from(text).toString('hex'))], { encoding: 'utf8', env: { PATH: '/usr/bin:/bin' } });
    // The environment of an all-empty-argument record, shaped to look like a match once the arguments shift.
    const allEmpty = (() => {
        const argc = Buffer.alloc(4); argc.writeInt32LE(3);
        return Buffer.concat([argc, Buffer.from('/usr/bin/python3\0\0\0'), Buffer.from('\0\0\0'), Buffer.from(`OFFICE_SYNTHETIC_SENTINEL/python3\0-c\0${program}\0`)]).toString('hex');
    })();
    const outputs = [
        ask(kernel(['/usr/bin/python3', '-c', program]), ['other', program], ['/usr/bin/python3', '-c', program]),
        ask(kernel(['/usr/bin/python3', '-c', 'not committed']), [program], ['/usr/bin/python3', '-c', 'not committed']),
        // An empty argv[0] reads as padding: the arguments shift, and an environment string is at most compared.
        ask(kernel(['', '-c', program]), [program], ['', '-c', program]),
        ask(kernel(['', '/usr/bin/python3', '-c']), [program, sentinel], ['', '/usr/bin/python3', '-c']),
        ask(kernel(['/usr/bin/python3', '-c', program, 'more']), [program], ['/usr/bin/python3', '-c', program, 'more']),
        ask(kernel(['/bin/sh', '-c', program], '/bin/sh'), [program], ['/bin/sh', '-c', program]),
        ask(allEmpty, [program], ['', '', '']),
        // A name ending in a newline is not a Python name, and an argv[0] that is not the executable never matches.
        ask(kernel(['/usr/bin/python3\n', '-c', program], '/usr/bin/python3\n'), [program], ['/usr/bin/python3\n', '-c', program]),
        ask(kernel(['python3', '-c', program]), [program], ['python3', '-c', program]),
    ];
    expect(parseProgramMatch(outputs[0])).toEqual({ index: 1 });
    // Every other record is refused. The shifted record whose environment string equals a program asked about would
    // otherwise match: `ps` shows its real, empty-led arguments, so it is refused rather than credited.
    expect(outputs.slice(1).map(output => parseProgramMatch(output))).toEqual(Array(8).fill(undefined));
    for (const output of outputs) {
        expect(output).not.toContain('SENTINEL');
        expect(output).not.toContain(Buffer.from('SENTINEL').toString('hex'));
    }
});

test.runIf(process.platform === 'darwin')('on this host, a live process reads back with its session and start time, and a non-Python one never matches', async () => {
    // A child with an explicit, empty environment: nothing of the test runner's.
    const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 3000)', 'x y'], { detached: true, stdio: 'ignore', env: {} });
    try {
        await new Promise(done => setTimeout(done, 700));
        // Not a Python interpreter running a committed program: the helper says none, and prints nothing of it.
        expect(await readProgramMatch(command, child.pid!, ['setTimeout(() => {}, 3000)'])).toBeUndefined();
        expect((await readProcessMeta(command)).get(child.pid!)).toMatchObject({ pid: child.pid, pgid: child.pid, state: expect.stringContaining('s') });
    } finally { child.kill(); }
}, 15000);
