import { randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync, readdirSync, realpathSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { writeDurableIfAbsent } from '../durable-file';
import { deploymentName, fingerprint } from './read-inventory';
import { syncDirectory, verifyLocalCopy } from './remove-staged';
import type { RotationLock } from './rotation-lock';

const sha = z.string().regex(/^[a-f0-9]{64}$/), operation = z.string().regex(deploymentName);
const schema = z.strictObject({
    version: z.literal(1), policyVersion: z.int().positive(), reviewSha256: sha, rootSha256: sha, startedAt: z.iso.datetime(),
    status: z.enum(['pending', 'completed', 'restored', 'partial']), finishedAt: z.iso.datetime().optional(),
    approved: z.strictObject({ operation, inventorySha256: sha, survivor: operation, survivorSha256: sha }).array().min(1),
    removing: operation.nullable(), removed: operation.array(), restored: operation.array(), restoring: operation.array().optional(),
}).refine(row => {
    const targets = new Set(row.approved.map(item => item.operation));
    const seen = [...row.removed, ...row.restored, ...(row.restoring ?? []), ...(row.removing ? [row.removing] : [])];
    return targets.size === row.approved.length && row.approved.every(item => !targets.has(item.survivor))
        && new Set(seen).size === seen.length && seen.every(op => targets.has(op))
        && (row.status === 'pending' || !row.removing && !row.restoring?.length && !!row.finishedAt)
        && (row.status !== 'completed' || row.removed.length === targets.size);
});
export type RotationReceipt = z.infer<typeof schema>;
const exists = (path: string) => !!lstatSync(path, { throwIfNoEntry: false });

function receiptFile(path: string) {
    const file = readBoundedBytesNoFollowSync(path, 16 * 1024 * 1024);
    if ('reason' in file) {
        if (file.reason === 'missing') return null;
        throw Error('Unreadable rotation receipt');
    }
    return file;
}

function receiptIdentity({ sha256, identity }: NonNullable<ReturnType<typeof receiptFile>>) {
    return { sha256, identity };
}

function inspectedCopy(root: string, directory: string, item: RotationReceipt['approved'][number]) {
    try { return verifyLocalCopy(root, directory, item); }
    catch { return null; }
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
    private observedPending?: ReturnType<typeof receiptIdentity>;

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
        if (!this.observedPending && !exists(this.directory)) return null;
        this.check();
        const file = digest ? receiptFile(join(this.directory, sha.parse(digest) + '.json'))
            : this.observedPending ? this.checkPending() : receiptFile(this.pending);
        if (!file) return null;
        const row = schema.parse(JSON.parse(file.bytes.toString('utf8')));
        if (row.rootSha256 !== fingerprint(realpathSync(this.root)) || digest && row.reviewSha256 !== digest)
            throw Error('Mismatched rotation receipt');
        if (!digest) this.observedPending = receiptIdentity(file);
        return row;
    }

    checkPending() {
        this.check();
        const file = receiptFile(this.pending);
        if (!file || !isDeepStrictEqual(this.observedPending, receiptIdentity(file))) throw Error('Pending rotation receipt changed');
        return file;
    }

    private rememberPending(content: string) {
        const file = receiptFile(this.pending);
        if (!file || file.sha256 !== fingerprint(content)) throw Error('Pending rotation receipt changed');
        this.observedPending = receiptIdentity(file);
    }

    begin(row: RotationReceipt) {
        this.lock.check(this.root);
        if (!exists(this.directory)) {
            mkdirSync(this.directory, { mode: 0o700 });
            syncDirectory(this.root);
        }
        this.check();
        const content = JSON.stringify(schema.parse(row));
        if (readdirSync(this.directory).some(name => !/^[a-f0-9]{64}\.json$/.test(name))
            || this.read(row.reviewSha256) || !writeDurableIfAbsent(this.pending, content))
            throw Error('Outstanding backup rotation requires recovery');
        this.rememberPending(content);
    }

    save(row: RotationReceipt) {
        const content = JSON.stringify(schema.parse(row));
        this.checkPending();
        const draft = this.pending + '.' + randomUUID() + '.tmp';
        if (!writeDurableIfAbsent(draft, content)) throw Error('Rotation receipt draft already exists');
        try {
            this.checkPending();
            renameSync(draft, this.pending);
        } catch (error) {
            rmSync(draft, { force: true });
            throw error;
        }
        syncDirectory(this.directory);
        this.rememberPending(content);
        if (row.status !== 'pending') {
            const receipt = join(this.directory, row.reviewSha256 + '.json');
            if (exists(receipt)) throw Error('A rotation receipt already exists');
            this.checkPending();
            renameSync(this.pending, receipt);
            syncDirectory(this.directory);
            this.observedPending = undefined;
        }
    }

    stage(op: string) {
        this.checkPending();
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
            const hasStaged = exists(staged), hasOriginal = exists(original);
            const copy = hasStaged === hasOriginal || hasStaged && row.restored.includes(op)
                ? null : inspectedCopy(this.root, hasStaged ? staged : original, item);
            if (!copy) { conflict = true; continue; }
            const restoring = row.restoring?.includes(op);
            if (hasStaged) {
                if (!restoring) {
                    row.restoring = [...row.restoring ?? [], op];
                    this.save(row);
                }
                this.checkPending();
                try { copy.checkTree(); move(staged, original); }
                catch { conflict = true; continue; }
            } else {
                if (!restoring) continue;
                // A prior process may have renamed the directory before syncing either parent.
                syncDirectory(this.directory);
                syncDirectory(dirname(original));
            }
            row.restored.push(op);
            row.restoring = row.restoring?.filter(pending => pending !== op);
            if (!row.restoring?.length) delete row.restoring;
            this.save(row);
        }
        if (conflict) throw Error('Rotation stopped. Inspect pending.json and the staged files');
        row.status = row.removed.length ? 'partial' : 'restored';
        row.finishedAt = new Date().toISOString();
        this.save(row);
        return row;
    }
}
