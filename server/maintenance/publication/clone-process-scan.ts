import { isAbsolute, resolve, sep } from 'node:path';
import type { command } from '../../workers/process';

type Execute = typeof command;

/**
 * The harness's reads of the host's processes for an editor clone (#612). Metadata only: no signal is sent and
 * nothing is written.
 * - Every process's group, state and start time, never its arguments (`ps`).
 * - Which of this user's processes work in the clone (`lsof`).
 * - The exact arguments of one candidate process at a time: the kernel's own argument record (`KERN_PROCARGS2`),
 *   which `ps` reads too but joins with spaces.
 */
export interface ProcessMeta { pid: number; pgid: number; state: string; start: string }
/** A process instance: its id and start time, so a reused id is never taken for the same process. */
export const instanceOf = (meta: Pick<ProcessMeta, 'pid' | 'start'>) => `${meta.pid}@${meta.start}`;

const SCAN_ENVIRONMENT = Object.freeze({ PATH: '/bin:/usr/bin:/usr/sbin:/sbin', LC_ALL: 'C' });
const options = () => ({ timeout: 10000, replaceEnv: { ...SCAN_ENVIRONMENT } });
const START = /^\s*(\d+)\s+(\d+)\s+(\S+)\s+([A-Za-z]{3}\s+[A-Za-z]{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2}\s+\d{4})\s*$/;

/** `ps -A -o pid=,pgid=,state=,lstart=`: every process, with no arguments. Anything else is a failed read. */
export function parseProcessMeta(raw: string): Map<number, ProcessMeta> {
    const rows = new Map<number, ProcessMeta>();
    for (const line of raw.split('\n')) {
        if (!line.trim()) continue;
        const match = START.exec(line);
        if (!match) throw new Error('The process inventory is malformed');
        rows.set(Number(match[1]), { pid: Number(match[1]), pgid: Number(match[2]), state: match[3], start: match[4].replace(/\s+/g, ' ') });
    }
    if (!rows.size) throw new Error('The process inventory is empty');
    return rows;
}

/**
 * `lsof -Fpn` of working directories: the processes whose working directory is `root` or below it. Every process
 * the inventory reports must name one absolute working directory. An empty, malformed or incomplete inventory is a
 * failed read, never an empty set.
 */
export function parseCwdHolders(raw: string, root: string): Set<number> {
    const holders = new Set<number>(), base = resolve(root), cwd = new Map<number, string>();
    let pid = 0;
    for (const line of raw.split('\n')) {
        if (!line) continue;
        if (line[0] === 'p') {
            pid = Number(line.slice(1));
            if (!Number.isSafeInteger(pid) || pid <= 0 || cwd.has(pid)) throw new Error('The working-directory inventory is malformed');
            cwd.set(pid, '');
        } else if (line[0] === 'n') {
            const path = line.slice(1);
            if (!pid || cwd.get(pid) || !isAbsolute(path)) throw new Error('The working-directory inventory is malformed');
            cwd.set(pid, path);
        } else if (line[0] !== 'f') throw new Error('The working-directory inventory is malformed');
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
 * The kernel's argument record for one process, as `perl` prints it in hex: argc, the executable path, then the
 * arguments, each NUL-terminated. Anything that does not parse is a failed read.
 */
export function parseProcArgs(hex: string): { executable: string; argv: string[] } {
    if (!/^(?:[0-9a-f]{2})+$/.test(hex.trim())) throw new Error('The argument record is malformed');
    const bytes = Buffer.from(hex.trim(), 'hex');
    if (bytes.length < 4) throw new Error('The argument record is malformed');
    const argc = bytes.readInt32LE(0);
    let at = 4;
    const next = () => { const end = bytes.indexOf(0, at); if (end < 0) throw new Error('The argument record is truncated'); const text = bytes.subarray(at, end).toString('utf8'); at = end + 1; return text; };
    const executable = next();
    while (at < bytes.length && bytes[at] === 0) at++;
    if (argc < 1 || argc > 4096) throw new Error('The argument record is malformed');
    const argv: string[] = [];
    for (let index = 0; index < argc; index++) argv.push(next());
    return { executable, argv };
}

/**
 * `sysctl({CTL_KERN, KERN_PROCARGS2, pid})` (`__sysctl` is BSD system call 202 on every macOS architecture), into a
 * buffer of `kern.argmax` (1 MiB; a larger one is refused).
 */
const PROC_ARGS = 'my ($pid) = @ARGV; exit 2 unless defined $pid && $pid =~ /^[0-9]+$/; my $mib = pack("i3", 1, 49, $pid); '
    + 'my $buf = "\\0" x 1048576; my $len = pack("Q", length $buf); syscall(202, $mib, 3, $buf, $len, 0, 0) == 0 or exit 3; '
    + 'print unpack("H*", substr($buf, 0, unpack("Q", $len)));';

export const readProcessMeta = async (execute: Execute) => parseProcessMeta(await execute('ps', ['-A', '-o', 'pid=,pgid=,state=,lstart='], options()));
/** This user's processes whose working directory is in `root`. */
export const readHolders = async (execute: Execute, root: string, uid: number) =>
    parseCwdHolders(await execute('lsof', ['-a', '-u', String(uid), '-d', 'cwd', '-Fpn'], options()), root);
/** One process's exact executable and arguments. */
export const readArguments = async (execute: Execute, pid: number) =>
    parseProcArgs(await execute('/usr/bin/perl', ['-e', PROC_ARGS, String(pid)], options()));
