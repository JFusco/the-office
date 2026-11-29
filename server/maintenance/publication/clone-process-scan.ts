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
 * What the helper says about one process: `none`, or `match <index>`, the index of the committed program it runs.
 * No string of the process's record (executable, arguments or environment) ever leaves the helper. Anything else is
 * a failed read.
 */
export function parseProgramMatch(output: string): { index: number } | undefined {
    const text = output.trim();
    if (text === 'none') return undefined;
    const match = /^match (\d{1,4})$/.exec(text);
    if (!match) throw new Error('The program match is malformed');
    return { index: Number(match[1]) };
}

/**
 * `sysctl({CTL_KERN, KERN_PROCARGS2, pid})` (`__sysctl` is BSD system call 202 on every macOS architecture), into a
 * buffer of `kern.argmax` (1 MiB; a larger one is refused), as `$buf`. The committed programs follow the pid, in hex.
 */
export const PROC_ARGS_READ = 'my ($pid, @programs) = @ARGV; exit 2 unless defined $pid && $pid =~ /^[0-9]+$/ && @programs; @programs = map { pack("H*", $_) } @programs; '
    + 'my $mib = pack("i3", 1, 49, $pid); my $buf = "\\0" x 1048576; my $len = pack("Q", length $buf); syscall(202, $mib, 3, $buf, $len, 0, 0) == 0 or exit 3; '
    + '$buf = substr($buf, 0, unpack("Q", $len)); '
    // How `ps` shows the process's real argument vector, joined with spaces: empty leading arguments show, the
    // environment does not. Read here, so it never leaves the helper.
    + 'sub shown { open(my $ps, "-|", "/bin/ps", "-ww", "-o", "args=", "-p", $pid) or exit 5; local $/; my $text = <$ps>; close($ps); exit 5 unless defined $text; $text =~ s/\\n\\z//; return $text; } ';
/**
 * From the kernel record in `$buf` (argc, the executable path, padding, the arguments, then the environment): whether
 * the arguments are exactly a Python interpreter, `-c` and one of `@programs`. The comparison happens here, so only
 * `none` or `match <index>` is printed: never a string of the record. The record cannot tell empty leading arguments
 * from the padding before them, so a read can shift environment strings into the compared slots. It therefore
 * matches only when the argv[0] read is the executable path itself, as a launcher's `sys.executable` is, the
 * interpreter's name ends exactly (`\z`) in a Python name, and the arguments read, rendered as `ps` renders them, are
 * exactly what `ps` shows for the process (`shown`, read inside the helper): any other record is `none`.
 */
export const PROC_ARGS_MATCH = 'my $argc = unpack("l<", $buf); exit 4 unless defined $argc && $argc >= 1 && $argc <= 4096; if ($argc != 3) { print "none"; exit 0; } '
    + 'my $at = 4; my $end = index($buf, "\\0", $at); exit 4 if $end < 0; my $exec = substr($buf, $at, $end - $at); $at = $end; '
    + '$at++ while $at < length($buf) && substr($buf, $at, 1) eq "\\0"; my @argv; '
    + 'for (1 .. 3) { $end = index($buf, "\\0", $at); exit 4 if $end < 0; push @argv, substr($buf, $at, $end - $at); $at = $end + 1; } '
    + 'my $python = qr/\\Apython(?:\\d+(?:\\.\\d+)*)?\\z/i; my ($interpreter) = $exec =~ m{([^/]*)\\z}; '
    + 'if ($argv[0] ne $exec || $argv[1] ne "-c" || !defined $interpreter || $interpreter !~ $python) { print "none"; exit 0; } '
    // The arguments read from the record, rendered as `ps` renders them, must be exactly what `ps` shows: a read that
    // empty leading arguments shifted shows otherwise, and is refused rather than credited.
    + 'my $render = join(" ", @argv); $render =~ s/\\n/\\\\012/g; $render =~ s/\\t/\\\\011/g; if (shown() ne $render) { print "none"; exit 0; } '
    + 'for my $index (0 .. $#programs) { if ($argv[2] eq $programs[$index]) { print "match $index"; exit 0; } } '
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
