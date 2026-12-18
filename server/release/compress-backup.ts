import { lstatSync, mkdtempSync, renameSync, rmSync, statfsSync } from 'node:fs';
import { join } from 'node:path';
import type { command } from '../workers/process';
import type { BackupEntry } from './backup-stores';
import { measureFile } from './restore-files';

const MiB = 1024 * 1024;

function available(directory: string) {
    const volume = statfsSync(directory);
    return volume.bavail * volume.bsize;
}

/** Spend at most one shared command budget on transparent filesystem compression before sealing the inventory. */
export async function compressBackup(staging: string, entries: BackupEntry[], execute: typeof command,
    platform = process.platform, free = available, clock = () => performance.now()) {
    if (platform !== 'darwin') return;
    const deadline = clock() + 8_000;
    for (const entry of entries) {
        if (entry.bytes < MiB || !/^[a-z0-9-]+\.sqlite$/.test(entry.file)) continue;
        const path = join(staging, entry.file);
        const original = lstatSync(path);
        if (!original.isFile() || original.nlink !== 1 || original.size !== entry.bytes)
            throw Error('Staged backup identity changed');
        let scratch: string | undefined;
        let replacement: string | undefined;
        try {
            // Limit temporary space to one copy, with headroom for the inventory and journal.
            if (free(staging) < entry.bytes + 64 * MiB) continue;
            const timeout = Math.floor(deadline - clock());
            if (timeout < 1) return;
            scratch = mkdtempSync(join(staging, '.compress-'));
            const candidate = join(scratch, entry.file);
            await execute('/usr/bin/ditto', ['--hfsCompression', '--noclone', path, candidate], { cwd: scratch, timeout });
            const copy = lstatSync(candidate);
            if (!copy.isFile() || copy.nlink !== 1 || copy.dev !== original.dev || copy.ino === original.ino ||
                copy.uid !== original.uid || copy.gid !== original.gid || copy.mode !== original.mode ||
                copy.size !== entry.bytes || copy.blocks >= original.blocks || measureFile(candidate).sha256 !== entry.sha256) continue;
            replacement = candidate;
        } catch {
            // Compression is optional. A failed command or an unreadable copy leaves the ordinary backup in place.
        } finally {
            try {
                const current = lstatSync(path);
                if (original.dev !== current.dev || original.ino !== current.ino || original.ctimeMs !== current.ctimeMs ||
                    original.size !== current.size || original.mode !== current.mode || current.nlink !== 1)
                    throw Error('Staged backup changed during compression');
                if (replacement) {
                    try { renameSync(replacement, path); }
                    catch { /* The original staged store remains authoritative. */ }
                }
            } finally {
                if (scratch) rmSync(scratch, { recursive: true, force: true });
            }
        }
    }
}
