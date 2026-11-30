import { isAbsolute } from 'node:path';
import type { LiveSession } from './session-bridge';

type NativeRow = Record<string, unknown>;
type Inventory = 'active' | 'combined';

function unavailable(): never {
    throw new Error('Claude session activity is unavailable');
}

function activity(row: NativeRow, inventory: Inventory): LiveSession['status'] | undefined {
    const { kind, state, status, pid, waitingFor } = row;
    if (kind != null && kind !== 'background' && kind !== 'interactive') return unavailable();
    if (kind === 'interactive' && (state != null || row.id != null)) return unavailable();
    if (pid != null && (typeof pid !== 'number' || !Number.isSafeInteger(pid) || pid <= 0 || status == null)) return unavailable();
    if (waitingFor != null && (status !== 'waiting' || typeof waitingFor !== 'string')) return unavailable();

    if (status == null) {
        // Active inventory includes unfinished background tasks whose process has exited.
        if (kind === 'background' && state === 'working') return 'active';
        if (kind === 'background' && state === 'blocked') return 'waiting';
        if (inventory === 'combined' && (state === 'done' || state === 'failed' || state === 'stopped')) return;
        return unavailable();
    }
    if (status !== 'idle' && status !== 'waiting' && status !== 'busy' && status !== 'working' && status !== 'running')
        return unavailable();
    if (state == null) return status === 'idle' || status === 'waiting' ? status : 'active';
    // Task state also covers intervals between autonomous steps and a task waiting for its operator.
    if (state === 'working' && status !== 'waiting') return 'active';
    if (state === 'blocked' && (status === 'idle' || status === 'waiting')) return 'waiting';
    if (state === 'done' && status === 'idle') return 'idle';
    return unavailable();
}

function uniqueId(value: unknown, seen: Set<string>) {
    if (typeof value !== 'string' || !/^[a-z0-9-]+$/i.test(value) || seen.has(value.toLowerCase())) return unavailable();
    seen.add(value.toLowerCase());
    return value;
}

/** Parse one native result atomically. The existing combined-list reader can also read historical completions. */
export function claudeSessions(raw: string, inventory: Inventory = 'combined'): LiveSession[] {
    let data: unknown;
    try { data = JSON.parse(raw); }
    catch { throw new Error('Claude session inventory is invalid'); }
    if (!Array.isArray(data)) throw new Error('Claude session inventory is invalid');
    const sessions: LiveSession[] = [], ids = new Set<string>(), backgroundIds = new Set<string>();
    const livePids = new Set<number>();
    for (const row of data) {
        if (!row || typeof row !== 'object' || Array.isArray(row)) return unavailable();
        const id = row.sessionId == null ? undefined : uniqueId(row.sessionId, ids);
        if (row.id != null) uniqueId(row.id, backgroundIds);
        const status = activity(row, inventory);
        if (!status) {
            if (!id && !(row.kind === 'background' && row.id)) return unavailable();
            continue;
        }
        if (!id || typeof row.cwd !== 'string' || !isAbsolute(row.cwd) || row.cwd.includes('\0')) return unavailable();
        if (row.pid != null) {
            if (livePids.has(row.pid)) return unavailable();
            livePids.add(row.pid);
        }
        if (row.name != null && typeof row.name !== 'string') return unavailable();
        sessions.push({ id, provider: 'claude', cwd: row.cwd, title: String(row.name || 'Claude session').split('\n')[0].slice(0, 160),
            branch: '', status, source: 'Claude native agents inventory' });
    }
    return sessions;
}
