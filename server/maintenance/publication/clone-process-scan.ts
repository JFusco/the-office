import { resolve, sep } from 'node:path';
import type { command } from '../../workers/process';

type Execute = typeof command;

/**
 * One harness read of the host's processes for an editor clone (#612): every process's group and arguments (`ps`),
 * and which of this user's processes have their working directory in the clone (`lsof`). Metadata only; no signal
 * is sent and nothing is written.
 */
export interface ProcessRow { pid: number; pgid: number; args: string }

const SCAN_ENVIRONMENT = Object.freeze({ PATH: '/bin:/usr/bin:/usr/sbin:/sbin', LC_ALL: 'C' });
const options = { timeout: 10000, replaceEnv: { ...SCAN_ENVIRONMENT } };

/** `ps -ww -A -o pid=,pgid=,args=`: one row per process, its arguments as `ps` renders them. */
export function parseProcesses(raw: string): Map<number, ProcessRow> {
    const rows = new Map<number, ProcessRow>();
    for (const line of raw.split('\n')) {
        if (!line.trim()) continue;
        const match = /^\s*(\d+)\s+(\d+)(?:\s(.*))?$/.exec(line);
        if (!match) throw new Error('The process inventory is malformed');
        rows.set(Number(match[1]), { pid: Number(match[1]), pgid: Number(match[2]), args: (match[3] ?? '').replace(/^\s+/, '') });
    }
    if (!rows.size) throw new Error('The process inventory is empty');
    return rows;
}

/** `lsof -Fpn` of working directories: the processes whose working directory is `root` or below it. */
export function parseCwdHolders(raw: string, root: string): Set<number> {
    let pid = 0;
    const holders = new Set<number>(), base = resolve(root);
    for (const line of raw.split('\n')) {
        if (line[0] === 'p') {
            pid = Number(line.slice(1));
            if (!Number.isSafeInteger(pid) || pid <= 0) throw new Error('The working-directory inventory is malformed');
        } else if (line[0] === 'n') {
            if (!pid) throw new Error('The working-directory inventory is malformed');
            const cwd = resolve(line.slice(1));
            if (cwd === base || cwd.startsWith(base + sep)) holders.add(pid);
        }
    }
    return holders;
}

/**
 * How `ps` shows an argument that is printable ASCII and newlines, as `detachedPayload` admits: each newline as the
 * four characters `\012`, everything else as itself.
 */
export const psRendering = (text: string) => text.replace(/\n/g, '\\012');

export const readProcesses = async (execute: Execute) => parseProcesses(await execute('ps', ['-ww', '-A', '-o', 'pid=,pgid=,args='], options));
/** This user's processes whose working directory is in `root`. */
export const readHolders = async (execute: Execute, root: string, uid: number) =>
    parseCwdHolders(await execute('lsof', ['-a', '-u', String(uid), '-d', 'cwd', '-Fpn'], options), root);
/** Where one process works, or '' when the read finds no such process. */
export async function readCwd(execute: Execute, pid: number): Promise<string> {
    const raw = await execute('lsof', ['-a', '-p', String(pid), '-d', 'cwd', '-Fpn'], options);
    const line = raw.split('\n').find(row => row[0] === 'n');
    return line ? resolve(line.slice(1)) : '';
}
