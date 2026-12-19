import { appendFileSync, existsSync, mkdirSync, readdirSync, rmSync, symlinkSync, truncateSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { project, readCheckpoint, type Checkpoint } from '../../../server/release/legacy-checkpoint';
import { seedCheckpoint } from './legacy-checkpoint-fixture';
import { backupObserver } from '../../../server/release/backup-observer';
import { schemaOf } from '../../../server/release/backup-stores';
import { checkRestore } from '../../../server/release/check-restore';
import { acquireDeployLock, deployLockPath } from '../../../server/release/deploy-lock';
import { observerPath } from '../../../server/release/observer-proof';
import { restoreInventory } from '../../../server/release/restore-inventory';
import { recoverySet } from './restore-fixture';

const decision: Checkpoint = {
    version: 1, failures: 1, observedAt: '2026-12-10T08:00:00Z', nextAt: '2026-12-10T08:05:00Z',
    outageEscalatedAt: '2026-12-10T08:00:00Z',
    observation: { reason: 'Office unavailable', instance: null, commit: null, selected: null, rows: [] },
};
function withObserver(setup: (dir: string) => void) {
    return recoverySet('parts', undefined, ({ controller }) => {
        const dir = resolve(controller, '../../overlord');
        mkdirSync(dir);
        setup(dir);
    });
}

test('a missing installation stays missing and a locked, empty installation has no checkpoint to restore', async () => {
    const old = await recoverySet();
    expect(existsSync(resolve(old.dataRoot, 'overlord'))).toBe(false);
    expect(checkRestore(old).status).toBe('verified');
    const empty = await withObserver(() => {});
    expect(empty.inventory.absent).toContainEqual({ name: project.id, source: resolve(empty.dataRoot, observerPath) });
    expect(checkRestore(empty).status).toBe('verified');
    expect(readdirSync(resolve(empty.dataRoot, 'overlord'))).toEqual([]);
});

test('the legacy checkpoint lock prevents an overlapping export even before the first database exists', async () => {
    let held: ReturnType<typeof acquireDeployLock> | undefined;
    try {
        const busy = await withObserver(dir => { held = acquireDeployLock(dir, 'observe'); });
        expect(checkRestore(busy)).toMatchObject({ status: 'unverified', gaps: ['Overlord checkpoint lock unavailable'] });
        expect(existsSync(deployLockPath(resolve(busy.dataRoot, 'overlord')))).toBe(true);
        expect(busy.inventory.absent).toBeUndefined();
    } finally { held?.release(); }
});

test.each(['orphan WAL', 'linked database', 'malformed checkpoint', 'incomplete history'])('%s leaves an explicit gap', async fault => {
    const set = await withObserver(dir => {
        const file = resolve(dir, 'checkpoint.sqlite');
        if (fault === 'orphan WAL') writeFileSync(file + '-wal', 'missing database');
        if (fault === 'linked database') symlinkSync('../office.sqlite', file);
        if (fault === 'malformed checkpoint') writeFileSync(file, 'partial');
        if (fault === 'incomplete history') {
            seedCheckpoint(dir, decision);
            mkdirSync(resolve(dir, 'archive'));
            writeFileSync(resolve(dir, 'archive/seen-2026-12.jsonl'), '{"id":');
        }
    });
    expect(set.inventory.dependencies.some(dep => dep.kind === 'overlord')).toBe(false);
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: ['Overlord checkpoint export incomplete'] });
    expect(existsSync(deployLockPath(resolve(set.dataRoot, 'overlord')))).toBe(false);
});

test('the deployment lock is independent and the checkpoint owns just its frozen history prefix', async () => {
    let held: ReturnType<typeof acquireDeployLock> | undefined;
    try {
        const set = await withObserver(dir => {
            held = acquireDeployLock(resolve(dir, '..'), 'deploy');
            seedCheckpoint(dir, decision);
            mkdirSync(resolve(dir, 'archive'));
            writeFileSync(resolve(dir, 'archive/seen-2026-12.jsonl'), '{"id":"earlier"}\n');
        });
        expect(existsSync(deployLockPath(set.dataRoot))).toBe(true);
        expect(set.inventory.dependencies).toContainEqual(expect.objectContaining({
            kind: 'archive', path: 'overlord/archive/seen-2026-12.jsonl', owner: project.id, records: 1,
        }));
        const file = resolve(set.dataRoot, 'overlord/archive/seen-2026-12.jsonl');
        appendFileSync(file, '{"id":"later"}\n');
        expect(checkRestore(set)).toMatchObject({ status: 'verified', gaps: [] });
        writeFileSync(file, '{"id":"changed"}\n');
        expect(checkRestore(set).status).toBe('failed');
        set.inventory.dependencies = set.inventory.dependencies.filter(dep => dep.kind !== 'archive' || dep.owner !== project.id);
        const gaps: string[] = [];
        restoreInventory(Buffer.from(JSON.stringify(set.inventory)), set.directory, gaps);
        expect(gaps).toContain('Missing archive prefix proof for overlord/archive/seen-2026-12.jsonl');
    } finally { held?.release(); }
});

test.each(['torn copy', 'concurrent change'])('a %s releases the private lock and publishes no checkpoint', async fault => {
    const { dataRoot, inventory } = await recoverySet();
    const dir = resolve(dataRoot, 'overlord'), staging = resolve(dataRoot, 'test-staging');
    mkdirSync(dir);
    mkdirSync(staging);
    seedCheckpoint(dir, decision);
    await expect(backupObserver(dataRoot, staging, inventory, schemaOf, async (source, target) => {
        expect(() => acquireDeployLock(dir, 'observe')).toThrow();
        await backup(source, target);
        if (fault === 'torn copy') truncateSync(target, 32);
        else {
            const changed = new DatabaseSync(resolve(dataRoot, observerPath));
            try { changed.exec("UPDATE overlord_checkpoint SET body='{}'"); }
            finally { changed.close(); }
        }
    })).rejects.toThrow();
    expect(inventory.dependencies.some(dep => dep.kind === 'overlord')).toBe(false);
    expect(readdirSync(staging)).toEqual([]);
    expect(existsSync(deployLockPath(dir))).toBe(false);
});

test('only the exact private database binding is accepted and a lost copy never falls back to the original database', async () => {
    const set = await withObserver(dir => seedCheckpoint(dir, decision));
    const dep = set.inventory.dependencies.find(dep => dep.kind === 'overlord')!;
    expect(dep).toMatchObject({ owner: project.id, path: observerPath, copy: 'recovery/' + observerPath });
    for (const invalid of [{ owner: 'office-deploy' }, { path: 'other', copy: 'recovery/other' }, { schema: undefined }]) {
        const changed = { ...set.inventory, dependencies: set.inventory.dependencies.map(d => d === dep ? { ...dep, ...invalid } : d) };
        expect(() => restoreInventory(Buffer.from(JSON.stringify(changed)), set.directory, [])).toThrow();
    }
    rmSync(resolve(set.directory, dep.copy!));
    const db = new DatabaseSync(resolve(set.dataRoot, observerPath), { readOnly: true });
    try { expect(readCheckpoint(db).last).toEqual(decision); }
    finally { db.close(); }
    expect(checkRestore(set).status).toBe('failed');
});
