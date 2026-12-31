import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { WorkTime } from '../../src/shared';

export class MissingOfflineSession extends Error {}

/** Original native sessions are dated in UTC. Check adjacent days for a session opened at the boundary. */
export function findOfflineCodexSession(root: string, work: Pick<WorkTime, 'sessionId' | 'startedAt'>) {
    const start = Date.parse(work.startedAt);
    if (!work.sessionId || !Number.isFinite(start)) throw new Error('Original offline native identity missing');
    const matches: string[] = [];
    for (const delta of [-1, 0, 1]) {
        const day = new Date(start + delta * 86400000).toISOString().slice(0, 10).replaceAll('-', '/');
        const dir = resolve(root, day);
        let names: string[];
        try { names = readdirSync(dir); }
        catch (error) {
            if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue;
            throw error;
        }
        if (names.length > 10000) throw new Error('Native offline directory exceeds bound');
        matches.push(...names.filter(name => name.endsWith(`-${work.sessionId}.jsonl`)).map(name => resolve(dir, name)));
    }
    if (!matches.length) throw new MissingOfflineSession('One original offline native session required');
    if (matches.length !== 1) throw new Error('One original offline native session required');
    return matches[0];
}

export type NativeCodexRecord = { type: string; timestamp: string; payload: Record<string, any> };

export function completeCodexRecords(bytes: Uint8Array): NativeCodexRecord[] {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    if (!text.endsWith('\n')) throw new Error('The original transcript has no terminal record boundary');
    const lines = text.slice(0, -1).split('\n');
    if (lines.length > 4096) throw new Error('The original transcript exceeds the record bound');
    return lines.map(line => {
        const row = JSON.parse(line);
        if (!row || typeof row.type !== 'string' || !Number.isFinite(Date.parse(row.timestamp)) ||
            !row.payload || typeof row.payload !== 'object' || Array.isArray(row.payload)) {
            throw new Error('The original transcript contains an invalid record');
        }
        return row;
    });
}
