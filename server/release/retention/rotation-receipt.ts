import { closeSync, fsyncSync, lstatSync, mkdirSync, openSync, readdirSync, realpathSync, renameSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { writeDurable, writeDurableIfAbsent } from '../durable-file';
import { deploymentName, fingerprint, readManifestBytes } from './read-inventory';
import type { RotationLock } from './rotation-lock';

const sha = z.string().regex(/^[a-f0-9]{64}$/), operation = z.string().regex(deploymentName);
const schema = z.strictObject({
    version: z.literal(1), policyVersion: z.int().positive(), reviewSha256: sha, rootSha256: sha, startedAt: z.iso.datetime(),
    status: z.enum(['pending', 'completed', 'restored', 'partial']), finishedAt: z.iso.datetime().optional(),
    approved: z.strictObject({ operation, inventorySha256: sha, survivor: operation, survivorSha256: sha }).array().min(1),
    removing: operation.nullable(), removed: operation.array(), restored: operation.array(),
}).refine(row => {
    const targets = new Set(row.approved.map(item => item.operation));
    const seen = [...row.removed, ...row.restored, ...(row.removing ? [row.removing] : [])];
    return targets.size === row.approved.length && row.approved.every(item => !targets.has(item.survivor))
        && new Set(seen).size === seen.length && seen.every(op => targets.has(op))
        && (row.status === 'pending' || !row.removing && !!row.finishedAt)
        && (row.status !== 'completed' || row.removed.length === targets.size);
});
export type RotationReceipt = z.infer<typeof schema>;
const exists = (path: string) => !!lstatSync(path, { throwIfNoEntry: false });

export function syncDirectory(path: string) {
    const fd = openSync(path, 'r');
    try { fsyncSync(fd); } finally { closeSync(fd); }
}

function move(source: string, destination: string) {
    if (!lstatSync(source).isDirectory() || exists(destination)) throw Error('Conflicting rotation paths');
    renameSync(source, destination);
    syncDirectory(dirname(source));
    if (dirname(source) !== dirname(destination)) syncDirectory(dirname(destination));
}

/** Staging is a sibling of backups so the isolated drill still resolves journal and archive prefixes at the same root. */
export class RotationJournal {
    readonly directory: string;
    private readonly pending: string;

    constructor(private root: string, private lock: RotationLock) {
        lock.check(root);
        this.directory = join(root, 'backup-rotation');
        this.pending = join(this.directory, 'pending.json');
        if (exists(this.directory)) this.check();
    }

    private check() {
        this.lock.check(this.root);
        if (![this.directory, join(this.root, 'backups')].every(dir => lstatSync(dir).isDirectory()))
            throw Error('Unsafe rotation directory');
    }

    read(digest?: string): RotationReceipt | null {
        this.lock.check(this.root);
        if (!exists(this.directory)) return null;
        this.check();
        const path = digest ? join(this.directory, sha.parse(digest) + '.json') : this.pending;
        if (!exists(path)) return null;
        const file = readBoundedBytesNoFollowSync(path, 16 * 1024 * 1024);
        if ('reason' in file) throw Error('Unreadable rotation receipt');
        const row = schema.parse(JSON.parse(file.bytes.toString('utf8')));
        if (row.rootSha256 !== fingerprint(realpathSync(this.root)) || digest && row.reviewSha256 !== digest)
            throw Error('Mismatched rotation receipt');
        return row;
    }

    begin(row: RotationReceipt) {
        this.lock.check(this.root);
        if (!exists(this.directory)) {
            mkdirSync(this.directory, { mode: 0o700 });
            syncDirectory(this.root);
        }
        this.check();
        if (readdirSync(this.directory).some(name => !/^[a-f0-9]{64}\.json$/.test(name))
            || this.read(row.reviewSha256) || !writeDurableIfAbsent(this.pending, JSON.stringify(schema.parse(row))))
            throw Error('Outstanding backup rotation requires recovery');
    }

    save(row: RotationReceipt) {
        this.check();
        writeDurable(this.pending, JSON.stringify(schema.parse(row)));
        if (row.status !== 'pending') {
            const receipt = join(this.directory, row.reviewSha256 + '.json');
            if (exists(receipt)) throw Error('A rotation receipt already exists');
            renameSync(this.pending, receipt);
            syncDirectory(this.directory);
        }
    }

    stage(op: string) {
        this.check();
        move(join(this.root, 'backups', operation.parse(op)), join(this.directory, op));
    }

    /** Never infer completion of an interrupted removal or overwrite a replacement. */
    recover() {
        const row = this.read();
        if (!row) throw Error('No pending rotation');
        if (row.status !== 'pending') { this.save(row); return row; }
        let conflict = false;
        for (const item of row.approved) {
            this.check();
            const op = item.operation, staged = join(this.directory, op), original = join(this.root, 'backups', op);
            if (row.removed.includes(op)) continue;
            if (row.removing === op) { conflict = true; continue; }
            if (!exists(staged)) { if (!exists(original)) conflict = true; continue; }
            try {
                if (exists(original) || fingerprint(readManifestBytes(staged, op)) !== item.inventorySha256) { conflict = true; continue; }
                move(staged, original);
                row.restored.push(op);
            } catch { conflict = true; }
        }
        if (!conflict) { row.status = row.removed.length ? 'partial' : 'restored'; row.finishedAt = new Date().toISOString(); }
        this.save(row);
        if (conflict) throw Error('Rotation stopped. Inspect pending.json and the staged files');
        return row;
    }
}
