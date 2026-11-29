import { isAbsolute, resolve, sep } from 'node:path';
import type { command } from '../../workers/process';

type Execute = typeof command;

/**
 * The harness's reads of the host's processes for an editor clone (#612). Metadata only: no signal is sent and
 * nothing is written.
 * - Every process's group, state and start time, never its arguments (`ps`).
 * - Which of this user's processes work in the clone (`lsof`).
 * - Whether one candidate process runs exactly a committed program: decided from the kernel's own argument record
 *   (`KERN_PROCARGS2`), which `ps` reads too but joins with spaces, inside the helper, which prints only the answer.
 */
export interface ProcessMeta { pid: number; pgid: number; state: string; start: string }
/** A process instance: its id and start time, so a reused id is never taken for the same process. */
export const instanceOf = (meta: Pick<ProcessMeta, 'pid' | 'start'>) => `${meta.pid}@${meta.start}`;

const SCAN_ENVIRONMENT = Object.freeze({ PATH: '/bin:/usr/bin:/usr/sbin:/sbin', LC_ALL: 'C' });
const options = (timeout = 10000) => ({ timeout, replaceEnv: { ...SCAN_ENVIRONMENT } });
const START = /^\s*(\d+)\s+(\d+)\s+(\S+)\s+([A-Za-z]{3}\s+[A-Za-z]{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2}\s+\d{4})\s*$/;

/** `ps -A -o pid=,pgid=,state=,lstart=`: every process, with no arguments. Anything else is a failed read. */
export function parseProcessMeta(raw: string): Map<number, ProcessMeta> {
    const rows = new Map<number, ProcessMeta>();
    for (const line of raw.split('\n')) {
        if (!line.trim()) continue;
        const match = START.exec(line);
        if (!match || rows.has(Number(match[1]))) throw new Error('The process inventory is malformed');
        rows.set(Number(match[1]), { pid: Number(match[1]), pgid: Number(match[2]), state: match[3], start: match[4].replace(/\s+/g, ' ') });
    }
    if (!rows.size) throw new Error('The process inventory is empty');
    return rows;
}

/**
 * `lsof -Fpn` of working directories: the processes whose working directory is `root` or below it. Each process the
 * inventory reports is `p<pid>`, at most one `fcwd`, then exactly one absolute `n<directory>`, in that order. An empty,
 * malformed, out-of-order or incomplete inventory is a failed read, never an empty set.
 */
export function parseCwdHolders(raw: string, root: string): Set<number> {
    const holders = new Set<number>(), base = resolve(root), cwd = new Map<number, string>();
    let pid = 0, descriptor = false;
    const malformed = () => new Error('The working-directory inventory is malformed');
    for (const line of raw.split('\n')) {
        if (!line) continue;
        if (line[0] === 'p') {
            pid = Number(line.slice(1));
            if (!Number.isSafeInteger(pid) || pid <= 0 || cwd.has(pid)) throw malformed();
            cwd.set(pid, '');
            descriptor = false;
        } else if (line[0] === 'f') {
            if (!pid || line !== 'fcwd' || descriptor || cwd.get(pid)) throw malformed();
            descriptor = true;
        } else if (line[0] === 'n') {
            const path = line.slice(1);
            if (!pid || cwd.get(pid) || !isAbsolute(path)) throw malformed();
            cwd.set(pid, path);
        } else throw malformed();
    }
    if (!cwd.size) throw new Error('The working-directory inventory is empty');
    for (const [holder, path] of cwd) {
        if (!path) throw new Error(`The working-directory inventory has no directory for process ${holder}`);
        const at = resolve(path);
        if (at === base || at.startsWith(base + sep)) holders.add(holder);
    }
    return holders;
}

/**
 * What the helper says about one process: `none`, or `match <index>` with the hex of its executable path and of its
 * argv[0]. Nothing else of its arguments, and nothing of its environment, ever leaves the helper. Anything else is a
 * failed read.
 */
export function parseProgramMatch(output: string): { index: number; executable: string; argv0: string } | undefined {
    const text = output.trim();
    if (text === 'none') return undefined;
    const match = /^match (\d{1,4}) ((?:[0-9a-f]{2})+) ((?:[0-9a-f]{2})+)$/.exec(text);
    if (!match) throw new Error('The program match is malformed');
    return { index: Number(match[1]), executable: Buffer.from(match[2], 'hex').toString('utf8'), argv0: Buffer.from(match[3], 'hex').toString('utf8') };
}

/**
 * `sysctl({CTL_KERN, KERN_PROCARGS2, pid})` (`__sysctl` is BSD system call 202 on every macOS architecture), into a
 * buffer of `kern.argmax` (1 MiB; a larger one is refused), as `$buf`. The committed programs follow the pid, in hex.
 */
export const PROC_ARGS_READ = 'my ($pid, @programs) = @ARGV; exit 2 unless defined $pid && $pid =~ /^[0-9]+$/ && @programs; @programs = map { pack("H*", $_) } @programs; '
    + 'my $mib = pack("i3", 1, 49, $pid); my $buf = "\\0" x 1048576; my $len = pack("Q", length $buf); syscall(202, $mib, 3, $buf, $len, 0, 0) == 0 or exit 3; '
    + '$buf = substr($buf, 0, unpack("Q", $len)); ';
/**
 * From the kernel record in `$buf` (argc, the executable path, padding, the arguments, then the environment): whether
 * the arguments are exactly a Python interpreter, `-c` and one of `@programs`. The comparison happens here, so only
 * `none`, or the match's index with the executable path and argv[0], is printed. The record cannot tell an empty
 * argv[0] from the padding before it; that ambiguity can only move the first environment string into the last
 * argument read, which is compared and never printed.
 */
export const PROC_ARGS_MATCH = 'my $argc = unpack("l<", $buf); exit 4 unless defined $argc && $argc >= 1 && $argc <= 4096; if ($argc != 3) { print "none"; exit 0; } '
    + 'my $at = 4; my $end = index($buf, "\\0", $at); exit 4 if $end < 0; my $exec = substr($buf, $at, $end - $at); $at = $end; '
    + '$at++ while $at < length($buf) && substr($buf, $at, 1) eq "\\0"; my @argv; '
    + 'for (1 .. 3) { $end = index($buf, "\\0", $at); exit 4 if $end < 0; push @argv, substr($buf, $at, $end - $at); $at = $end + 1; } '
    + 'my $python = qr/^python(?:\\d+(?:\\.\\d+)*)?$/i; my ($interpreter) = $exec =~ m{([^/]*)$}; my ($named) = $argv[0] =~ m{([^/]*)$}; '
    + 'if ($argv[1] ne "-c" || $interpreter !~ $python || $named !~ $python) { print "none"; exit 0; } '
    + 'for my $index (0 .. $#programs) { if ($argv[2] eq $programs[$index]) { print "match $index ", unpack("H*", $exec), " ", unpack("H*", $argv[0]); exit 0; } } '
    + 'print "none";';
const PROC_ARGS = PROC_ARGS_READ + PROC_ARGS_MATCH;

/** Each read takes at most `timeout` milliseconds. */
export const readProcessMeta = async (execute: Execute, timeout?: number) => parseProcessMeta(await execute('ps', ['-A', '-o', 'pid=,pgid=,state=,lstart='], options(timeout)));
/** This user's processes whose working directory is in `root`. */
export const readHolders = async (execute: Execute, root: string, uid: number, timeout?: number) =>
    parseCwdHolders(await execute('lsof', ['-a', '-u', String(uid), '-d', 'cwd', '-Fpn'], options(timeout)), root);
/** Whether one process runs exactly one of `programs` (by index), from the kernel's own argument record. */
export const readProgramMatch = async (execute: Execute, pid: number, programs: readonly string[], timeout?: number) =>
    parseProgramMatch(await execute('/usr/bin/perl', ['-e', PROC_ARGS, String(pid), ...programs.map(program => Buffer.from(program, 'utf8').toString('hex'))], options(timeout)));
