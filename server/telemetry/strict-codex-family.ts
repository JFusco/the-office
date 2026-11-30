import { lstat, realpath, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { lstatSync, realpathSync } from 'node:fs';
import { dayDirs, createdAt, rolloutHeader } from './codex-rollout-file';

export interface NativeThread { id: string; parent: string | null; path: string; identity: string }

export function nativeFileIdentity(path: string) {
    const s = lstatSync(path,{bigint:true});
    if (!s.isFile() || s.nlink !== 1n || realpathSync(path) !== path) throw new Error('Native session file is aliased');
    return [s.dev,s.ino,s.size,s.ctimeNs].join('/');
}

/** Authorization needs an unambiguous inventory before any thread or response is deduplicated. */
export async function strictCodexFamily(home: string, session: string, startedAt: string) {
    const byId = new Map<string,NativeThread[]>(), byParent = new Map<string,NativeThread[]>();
    const named = new Set<string>(), duplicateNames = new Set<string>();
    const earliest = Date.parse(startedAt) - 600_000;
    if (!Number.isFinite(earliest) || await realpath(home) !== home) throw new Error('Invalid native session root or start');
    let count = 0;
    for (const dir of dayDirs(home, startedAt)) {
        let names: string[];
        try {
            if (await realpath(dir) !== dir) throw new Error('Native session directory is aliased');
            names = await readdir(dir);
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue;
            throw error;
        }
        count += names.length;
        if (count > 20_000) throw new Error('Native thread inventory exceeds its bound');
        for (const name of names) {
            if (!name.startsWith('rollout-') || !name.endsWith('.jsonl')) continue;
            // A second filename carrying this thread's UUID is ambiguous even if its timestamp predates the run.
            // Inspecting names first keeps unrelated, older native headers outside the telemetry read.
            const fileId = name.match(/-([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})\.jsonl$/i)?.[1].toLowerCase();
            if (fileId) {
                if (named.has(fileId)) duplicateNames.add(fileId);
                named.add(fileId);
            }
            const time = createdAt(name);
            if (time === null) throw new Error('Undated native session in the inventory');
            if (time < earliest && !name.endsWith('-' + session + '.jsonl')) continue;
            const path = resolve(dir,name), stat = await lstat(path);
            if (!stat.isFile() || stat.nlink !== 1) throw new Error('Native session file is aliased');
            let row;
            try { row = await rolloutHeader(path); } catch { throw new Error('Unreadable native session header'); }
            const id = row?.payload?.id, parent = row?.payload?.parent_thread_id ?? null;
            if (row?.type !== 'session_meta' || typeof id !== 'string' || !/^[a-f0-9-]{36}$/.test(id) ||
                !name.endsWith('-' + id + '.jsonl') || parent !== null && typeof parent !== 'string') throw new Error('Ambiguous native session header');
            const thread = {id,parent,path,identity:nativeFileIdentity(path)};
            byId.set(id,[...(byId.get(id) || []),thread]);
            if (parent) byParent.set(parent,[...(byParent.get(parent) || []),thread]);
        }
    }
    const root = byId.get(session);
    if (duplicateNames.has(session) || root?.length !== 1 || root[0].parent !== null) throw new Error('A single original native root is required');
    const children = byParent.get(session) || [];
    if (children.some(c => duplicateNames.has(c.id) || byId.get(c.id)?.length !== 1 || byParent.has(c.id))) throw new Error('Ambiguous or nested native descendant');
    return {root:root[0],children:children.sort((a,b)=>a.id.localeCompare(b.id))};
}
