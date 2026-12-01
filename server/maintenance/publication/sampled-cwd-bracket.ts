import { readHolders, readProcessMeta } from './clone-process-scan';
import type { ProcessWitness } from './process-generation';
import type { command } from '../../workers/process';

// ps emits a C-locale local calendar time. UTC here checks the printed fields without guessing the host's zone.
function validStart(start: string) {
    const match = /^([A-Z][a-z]{2}) ([A-Z][a-z]{2}) (\d{1,2}) (\d{2}:\d{2}:\d{2}) (\d{4})$/.exec(start);
    if (!match) return false;
    const canonical = `${match[1]}, ${match[3].padStart(2, '0')} ${match[2]} ${match[5]} ${match[4]} GMT`;
    return new Date(canonical).toUTCString() === canonical;
}

/** Only the second cwd read is authoritative. The first selects the PIDs the exit witness must arm in advance. */
export async function sampledCwdBracket(execute: typeof command, root: string, uid: number, witness: ProcessWitness,
    limit: () => number, sight: (pids: Set<number>) => void, active: ReadonlySet<string>) {
    if (!Number.isSafeInteger(uid) || uid < 0) throw new Error('A real observer uid is required');
    const directories = async () => {
        const rows = await readHolders(execute, root, uid, limit());
        sight(rows); // Account even for a partial bracket or a read that finished after the editor returned.
        for (const pid of rows) if (!Number.isSafeInteger(pid) || pid < 1 || pid > 0x7fffffff) throw new Error('The cwd inventory has an invalid PID');
        return rows;
    };
    const inventory = async () => {
        const rows = await readProcessMeta(execute, limit());
        for (const row of rows.values()) {
            if (![row.pid, row.pgid].every(id => Number.isInteger(id) && id >= 0 && id <= 0x7fffffff) || !validStart(row.start))
                throw new Error('The process inventory has invalid identifiers or a malformed start time');
        }
        return rows;
    };
    const selected = await directories();
    // The witness retains previously seen processes even if they have moved outside the clone.
    const armed = new Set([...selected, ...Array.from(active, key => Number(key.split('@')[0]))]);
    await witness.arm([...selected], limit());
    const before = await inventory();
    const holders = await directories();
    const after = await inventory();
    for (const pid of holders) {
        const first = before.get(pid), last = after.get(pid);
        if (!armed.has(pid) || !first || !last || first.start !== last.start)
            throw new Error('A cwd holder lacks a stable pre-armed bracket');
    }
    const result = await witness.observe([...holders], limit());
    limit(); // A late response cannot establish a completed bracket.
    return { ...result, count: holders.size };
}
