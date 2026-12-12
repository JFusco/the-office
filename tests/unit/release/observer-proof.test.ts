import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import { checkpoint, project } from '../../../server/overlord/checkpoint';
import { observe } from '../../../server/overlord/observe';
import { checkRestore } from '../../../server/release/check-restore';
import { observerPath, observerProof } from '../../../server/release/observer-proof';
import { measureFile } from '../../../server/release/restore-files';
import { Effects } from '../../../server/store/effects';
import { Store } from '../../../server/store/store';
import { fixture, now } from '../overlord/fixture';
import { recoverySet } from './restore-fixture';

test('an observer snapshot includes committed WAL and still refuses a second dispatch after two isolated restarts', async () => {
    const { source } = fixture();
    const dispatch = vi.fn(async () => ({ original: 'receipt' }));
    const work = { projectId: project.id, kind: 'reconciliation' as const, id: 'one-repair' };
    const intent = { id: 'private-action', work, attemptId: 'test', operation: 'fixture', target: 'fixture',
        authorization: 'fixture', payload: {}, expectedState: null, preflight: async () => {}, dispatch, verify: async () => false };
    let writer: Store | undefined, original = '';
    try {
        const set = await recoverySet('parts', async store => {
            const dir = resolve(store.dataRoot, '../../overlord');
            await observe(dir, source, now);
            const file = resolve(dir, 'checkpoint.sqlite');
            writer = new Store(file, project, dir);
            writer.db.exec('PRAGMA wal_autocheckpoint=0');
            writer.claimWork(work, 'interrupted', 'repair', 'operations');
            await expect(new Effects(writer).execute(intent)).rejects.toThrow();
            expect(writer.getEffect(intent.id)).toMatchObject({ status: 'uncertain', receipt: { original: 'receipt' } });
            expect(statSync(file + '-wal').size).toBeGreaterThan(0);
            original = observerProof(writer.db);
        });
        const copy = resolve(set.directory, 'recovery', observerPath);
        expect(readdirSync(dirname(copy))).toEqual(['checkpoint.sqlite']);
        const bytes = readFileSync(copy);
        writer!.close();
        writer = undefined;
        rmSync(resolve(set.dataRoot, 'overlord'), { recursive: true });
        expect(checkRestore(set)).toMatchObject({ status: 'verified', gaps: [] });
        expect(readFileSync(copy).equals(bytes)).toBe(true);
        const isolated = resolve(set.dataRoot, 'isolated'), target = resolve(isolated, 'checkpoint.sqlite');
        mkdirSync(isolated);
        copyFileSync(copy, target);
        for (let pass = 1; pass <= 2; pass++) {
            const restored = new Store(target, project, isolated);
            try {
                expect(observerProof(restored.db)).toBe(original);
                expect(checkpoint(isolated).pending).toBe(true);
                expect(restored.activeClaims()).toHaveLength(1);
                await expect(new Effects(restored).execute(intent)).rejects.toThrow();
                expect(restored.getEffect(intent.id)?.status).toBe('uncertain');
            } finally { restored.close(); }
        }
        expect(dispatch).toHaveBeenCalledTimes(1);
    } finally { writer?.close(); }
});

test('a malformed decision cannot pass isolated verification even when the file hash agrees', async () => {
    const { source } = fixture();
    const set = await recoverySet('parts', async store => {
        await observe(resolve(store.dataRoot, '../../overlord'), source, now);
    });
    const dep = set.inventory.dependencies.find(dep => dep.kind === 'overlord')!;
    const file = resolve(set.directory, dep.copy!), db = new DatabaseSync(file);
    try { db.exec("UPDATE overlord_checkpoint SET body='{}'"); }
    finally { db.close(); }
    Object.assign(dep, measureFile(file));
    writeFileSync(set.inventoryFile, JSON.stringify(set.inventory));
    expect(checkRestore(set)).toMatchObject({
        status: 'failed', gaps: expect.arrayContaining([expect.stringContaining('Unrecognized checkpoint')]),
    });
});

test('an invalid selected incident cannot be recovered as a usable observation', async () => {
    const { dir, source } = fixture();
    await observe(dir, source, now);
    const db = new DatabaseSync(resolve(dir, 'checkpoint.sqlite'));
    try {
        const decision = checkpoint(dir).last!;
        decision.observation.selected = null;
        db.prepare('UPDATE overlord_checkpoint SET body=?').run(JSON.stringify(decision));
        expect(() => observerProof(db)).toThrow('Invalid Overlord checkpoint');
    } finally { db.close(); }
});
