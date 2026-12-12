import { chmodSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import { database, project } from '../overlord/read-checkpoint';
import type { RecoveryDependency } from './backup-dependencies';
import type { BackupInventory, StoreSchema } from './backup-stores';
import { acquireDeployLock, deployLockPath } from './deploy-lock';
import { observerPath, observerProof } from './observer-proof';
import { measureFile, recoveryFile } from './restore-files';

const owner = project.id;
const stat = (path: string) => lstatSync(path, { throwIfNoEntry: false });

function identity(path: string) {
    const file = stat(path);
    if (!file) return null;
    if (!file.isFile() || file.nlink !== 1) throw Error('Invalid private checkpoint file');
    return [file.dev, file.ino, file.size, file.mtimeMs, file.ctimeMs].join('/');
}

function privateHistory(dataRoot: string) {
    const directory = resolve(dataRoot, 'overlord/archive');
    const root = stat(directory);
    if (!root) return;
    if (!root.isDirectory()) throw Error('Invalid observer history');
    const records: RecoveryDependency[] = [];
    const files = readdirSync(directory).sort().map(name => {
        const path = 'overlord/archive/' + name;
        const source = recoveryFile(dataRoot, path);
        identity(source);
        const proof = measureFile(source, true);
        records.push({ kind: 'archive', owner, path, ...proof });
        return { name, bytes: proof.bytes };
    });
    return { archive: { directory, files }, records };
}

/** The deploy lock does not exclude a wake. Acquire the observer's own mutex even when its first decision is pending. */
export async function backupObserver(dataRoot: string, staging: string, inventory: BackupInventory,
    schemaOf: (db: DatabaseSync) => StoreSchema, copy: (db: DatabaseSync, path: string) => Promise<unknown> = backup) {
    const dir = resolve(dataRoot, 'overlord'), root = stat(dir);
    if (!root) return; // No observer installation. Preserve the original v2 layout without creating an observer root.
    if (!root.isDirectory()) throw Error('Invalid observer directory');
    const lockPath = deployLockPath(dir);
    identity(lockPath);
    let lock: ReturnType<typeof acquireDeployLock>;
    try { lock = acquireDeployLock(dir, 'checkpoint-export'); }
    catch { inventory.gaps.push('Overlord checkpoint lock unavailable'); return; }
    try {
        const held = identity(lockPath), path = resolve(dataRoot, observerPath);
        const before = identity(path);
        const sidecars = ['-wal', '-shm', '-journal'].map(suffix => identity(path + suffix));
        if (!before) {
            if (sidecars.some(Boolean) || stat(join(dir, 'archive'))) throw Error('Incomplete observer store');
            (inventory.absent ??= []).push({ name: owner, source: path });
            return;
        }

        const temporary = mkdtempSync(resolve(staging, '.observer-'));
        try {
            const file = database(temporary);
            const source = new DatabaseSync(path, { readOnly: true });
            let schema: StoreSchema, original: string;
            try {
                const version = source.prepare('PRAGMA data_version').get()!.data_version;
                schema = schemaOf(source);
                original = observerProof(source);
                await copy(source, file);
                if (version !== source.prepare('PRAGMA data_version').get()!.data_version || before !== identity(path))
                    throw Error('Observer changed during export');
            } finally { source.close(); }
            if (!identity(file) || ['-wal', '-shm', '-journal'].some(suffix => stat(file + suffix))) throw Error('Incomplete SQLite export');
            chmodSync(file, 0o600);
            const saved = new DatabaseSync(file, { readOnly: true });
            try {
                if (saved.prepare('PRAGMA quick_check').get()?.quick_check !== 'ok'
                    || JSON.stringify(schemaOf(saved)) !== JSON.stringify(schema) || observerProof(saved) !== original)
                    throw Error('Observer export differs from the private store');
            } finally { saved.close(); }
            const history = privateHistory(dataRoot);
            if (!held || identity(lockPath) !== held || identity(path) !== before) throw Error('Lost observer lock');
            const location = 'recovery/' + observerPath;
            const proof = measureFile(file);
            mkdirSync(resolve(staging, 'recovery/overlord'), { recursive: true, mode: 0o700 });
            renameSync(file, resolve(staging, location));
            inventory.dependencies.push({ kind: 'overlord', owner, path: observerPath, copy: location, schema, ...proof });
            if (history) {
                inventory.archives.push(history.archive);
                inventory.dependencies.push(...history.records);
            }
        } finally { rmSync(temporary, { recursive: true, force: true }); }
    } finally { lock.release(); }
}
