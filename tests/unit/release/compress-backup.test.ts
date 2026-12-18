import { afterEach, expect, test, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { chmodSync, linkSync, lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { compressBackup } from '../../../server/release/compress-backup';
import type { command } from '../../../server/workers/process';

const roots: string[] = [];
afterEach(() => { for (const dir of roots.splice(0)) rmSync(dir, { recursive: true, force: true }); });

function fixture() {
    const dir = mkdtempSync(join(tmpdir(), 'office-compression-'));
    roots.push(dir);
    const file = 'project.sqlite', path = join(dir, file), data = Buffer.alloc(2 ** 20);
    writeFileSync(path, data, { mode: 0o600 });
    const entry = { name: 'project', source: '', file, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex'), userVersion: 1, schemaDigest: '' };
    const original = lstatSync(path);
    const run = (execute: typeof command) => compressBackup(dir, [entry], execute, 'darwin', () => 1e9);
    return { dir, file, path, data, entry, original, run };
}

// A sparse file supplies the same logical bytes with fewer allocated blocks on both CI and macOS.
function sparse(path: string) {
    writeFileSync(path, '', { mode: 0o600 });
    truncateSync(path, 2 ** 20);
}

test('selects only the smaller verified private copy, keeping the SQLite path and bytes', async () => {
    const f = fixture();
    const execute = vi.fn<typeof command>(async (_program, args) => { sparse(args[3]); return ''; });
    await f.run(execute);
    expect(execute).toHaveBeenCalledWith('/usr/bin/ditto', ['--hfsCompression', '--noclone', f.path, expect.stringContaining('.compress-')], expect.objectContaining({ timeout: expect.any(Number) }));
    const saved = lstatSync(f.path);
    expect(saved.blocks).toBeLessThan(f.original.blocks);
    expect(saved.mode).toBe(f.original.mode);
    expect(readFileSync(f.path).equals(f.data)).toBe(true);
    expect(readdirSync(f.dir)).toEqual([f.file]);
});

test.each(['failed', 'different', 'truncated', 'link', 'symlink', 'same', 'permissions'])('preserves original on %s copy', async kind => {
    const f = fixture();
    await f.run(async (_program, args) => {
        const copy = args[3];
        if (kind === 'failed') throw Error('Timed out');
        if (kind === 'link') { sparse(copy); linkSync(copy, copy + '.second'); }
        if (kind === 'symlink') symlinkSync(f.path, copy);
        if (kind === 'same') writeFileSync(copy, f.data, { mode: 0o600 });
        if (kind === 'truncated') writeFileSync(copy, '', { mode: 0o600 });
        if (kind === 'different' || kind === 'permissions') {
            writeFileSync(copy, kind === 'different' ? 'a' : '', { mode: 0o600 });
            truncateSync(copy, f.data.length);
            if (kind === 'permissions') chmodSync(copy, 0o400);
        }
        return '';
    });
    expect(lstatSync(f.path).ino).toBe(f.original.ino);
    expect(readFileSync(f.path).equals(f.data)).toBe(true);
    expect(readdirSync(f.dir)).toEqual([f.file]);
});

test('refuses a changed staging source and never publishes a hard link', async () => {
    const f = fixture();
    await expect(f.run(async (_program, args) => {
        sparse(args[3]);
        writeFileSync(f.path, 'changed');
        return '';
    })).rejects.toThrow(/changed/);
    expect(readFileSync(f.path, 'utf8')).toBe('changed');
    expect(readdirSync(f.dir)).toEqual([f.file]);
});

test('unsupported systems, low space and a spent command budget do no work', async () => {
    const { dir, entry } = fixture(), execute = vi.fn<typeof command>();
    await compressBackup(dir, [entry], execute, 'linux');
    await compressBackup(dir, [entry], execute, 'darwin', () => 100);
    const times = [0, 8_001];
    await compressBackup(dir, [entry], execute, 'darwin', () => 1e9, () => times.shift()!);
    expect(execute).not.toHaveBeenCalled();
});
