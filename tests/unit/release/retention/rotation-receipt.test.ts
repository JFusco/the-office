import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { expect, test, vi } from 'vitest';
import * as durableFile from '../../../../server/release/durable-file';
import { fingerprint } from '../../../../server/release/retention/read-inventory';
import { recoverRotation } from '../../../../server/release/retention/rotate';
import { RotationLock } from '../../../../server/release/retention/rotation-lock';
import { RotationJournal, type RotationReceipt } from '../../../../server/release/retention/rotation-receipt';
import { reviewFixture } from './review-fixture';

async function interrupted(count: number, removing = false) {
    const { root, sets: backups } = await reviewFixture(4);
    const sets = backups.slice(0, 3).map(set => ({ ...set, db: join(set.directory, 'office-control.sqlite') }));
    const survivor = backups[3], payloads = sets.map(set => readFileSync(set.db));
    const receipt: RotationReceipt = {
        version: 1, policyVersion: 1, status: 'pending', startedAt: '2026-12-10T00:00:00Z',
        reviewSha256: fingerprint('approval'), rootSha256: fingerprint(realpathSync(root)),
        approved: sets.map(set => ({ operation: set.operation, inventorySha256: set.inventorySha256,
            survivor: survivor.operation, survivorSha256: survivor.inventorySha256 })),
        removing: null, removed: [], restored: [],
    };
    const lock = new RotationLock(root);
    try {
        const journal = new RotationJournal(root, lock);
        journal.begin(receipt);
        for (const set of sets.slice(0, count)) journal.stage(set.operation);
        if (removing) {
            receipt.removing = sets[0].operation;
            journal.save(receipt);
        }
    } finally { lock.close(); }
    return { root, sets, receipt, payloads, staged: join(root, 'backup-rotation') };
}

test.each([0, 1, 2, 3])('a fresh process can reverse an interruption after %i moves', async count => {
    const { root, sets, receipt, staged, payloads } = await interrupted(count);
    const result = recoverRotation(root);
    expect(result.status).toBe('restored');
    expect(result.restored).toEqual(sets.slice(0, count).map(set => set.operation));
    expect(sets.map(set => readFileSync(set.db))).toEqual(payloads);
    expect(readdirSync(staged)).toEqual([receipt.reviewSha256 + '.json']);
    expect(() => recoverRotation(root)).toThrow(/No pending/);
});

test('recovery preserves a replacement, the disputed copy and the pending receipt while restoring other sets', async () => {
    const { root, sets, staged } = await interrupted(2);
    mkdirSync(sets[0].directory);
    writeFileSync(sets[0].db, 'replacement');
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(readFileSync(sets[0].db, 'utf8')).toBe('replacement');
    expect(existsSync(join(staged, sets[0].operation))).toBe(true);
    expect(existsSync(sets[1].db)).toBe(true);
    expect(existsSync(join(staged, 'pending.json'))).toBe(true);
});

test('an interrupted deletion is never presumed complete or restored as a verified backup', async () => {
    const { root, sets, staged } = await interrupted(2, true);
    unlinkSync(join(staged, sets[0].operation, basename(sets[0].db)));
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(existsSync(sets[0].directory)).toBe(false);
    expect(existsSync(join(staged, sets[0].operation))).toBe(true);
    expect(existsSync(sets[1].db)).toBe(true);
    const pending = JSON.parse(readFileSync(join(staged, 'pending.json'), 'utf8'));
    expect(pending).toMatchObject({ status: 'pending', removing: sets[0].operation, removed: [], restored: [sets[1].operation] });
});

test('a changed manifest does not prevent recovery of other intact staged copies', async () => {
    const { root, sets, staged } = await interrupted(2);
    writeFileSync(join(staged, sets[0].operation, 'inventory.json'), '{}');
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(existsSync(sets[0].directory)).toBe(false);
    expect(existsSync(sets[1].db)).toBe(true);
});

test.each(['missing', 'corrupted', 'invalid original replacement'])('%s database leaves recovery pending with the original inventory', async fault => {
    const { root, sets: [damaged, intact], staged } = await interrupted(2);
    const directory = join(staged, damaged.operation), replacement = fault === 'invalid original replacement';
    if (replacement) renameSync(directory, damaged.directory);
    const copy = replacement ? damaged.directory : directory;
    const database = join(copy, basename(damaged.db));
    if (fault === 'missing') unlinkSync(database);
    else {
        const bytes = readFileSync(database);
        bytes[0] ^= 1;
        writeFileSync(database, bytes);
    }
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(existsSync(damaged.directory)).toBe(replacement);
    expect(existsSync(directory)).toBe(!replacement);
    expect(fingerprint(readFileSync(join(copy, 'inventory.json')))).toBe(damaged.inventorySha256);
    expect(existsSync(intact.db)).toBe(true);
    const pending = JSON.parse(readFileSync(join(staged, 'pending.json'), 'utf8'));
    expect(pending).toMatchObject({ status: 'pending', removed: [], restored: [intact.operation] });
});

test('recovery records a reverse rename interrupted before its completion was saved', async () => {
    const { root, sets, staged, receipt } = await interrupted(2);
    const [first, second, neverStaged] = sets;
    const save = RotationJournal.prototype.save;
    const interrupt = vi.spyOn(RotationJournal.prototype, 'save').mockImplementation(function (this: RotationJournal, row: RotationReceipt) {
        if (row.restored.includes(first.operation)) throw Error('interrupted after reverse rename');
        save.call(this, row);
    });
    try { expect(() => recoverRotation(root)).toThrow(/interrupted after reverse rename/); }
    finally { interrupt.mockRestore(); }
    expect(existsSync(first.db)).toBe(true);
    expect(existsSync(join(staged, first.operation))).toBe(false);
    expect(existsSync(join(staged, second.operation))).toBe(true);
    expect(existsSync(neverStaged.db)).toBe(true);
    const pending = JSON.parse(readFileSync(join(staged, 'pending.json'), 'utf8'));
    expect(pending).toMatchObject({ status: 'pending', restoring: [first.operation], restored: [] });
    const result = recoverRotation(root);
    expect(result).toMatchObject({ status: 'restored', restored: [first.operation, second.operation] });
    expect(sets.every(set => existsSync(set.db))).toBe(true);
    expect(readdirSync(staged)).toEqual([receipt.reviewSha256 + '.json']);
    expect(JSON.parse(readFileSync(join(staged, receipt.reviewSha256 + '.json'), 'utf8'))).toEqual(result);
});

test('a staged copy changed during the reverse intent write stays pending while its peer is restored', async () => {
    const { root, sets: [first, second], staged } = await interrupted(2);
    const disputed = join(staged, first.operation), path = join(disputed, basename(first.db));
    const save = RotationJournal.prototype.save;
    const change = vi.spyOn(RotationJournal.prototype, 'save').mockImplementation(function (this: RotationJournal, row: RotationReceipt) {
        save.call(this, row);
        if (row.restoring?.includes(first.operation) && existsSync(path)) writeFileSync(path, 'changed');
    });
    try { expect(() => recoverRotation(root)).toThrow(/Inspect/); }
    finally { change.mockRestore(); }
    expect(readFileSync(path, 'utf8')).toBe('changed');
    expect(existsSync(first.directory)).toBe(false);
    expect(existsSync(second.db)).toBe(true);
    const pending = JSON.parse(readFileSync(join(staged, 'pending.json'), 'utf8'));
    expect(pending).toMatchObject({ status: 'pending', restoring: [first.operation], restored: [second.operation] });
});

test('a pending receipt replaced while its next version is prepared remains untouched', async () => {
    const { root, sets: [first], staged, receipt } = await interrupted(1);
    const pending = join(staged, 'pending.json'), write = durableFile.writeDurableIfAbsent;
    const lock = new RotationLock(root);
    const journal = new RotationJournal(root, lock);
    expect(journal.read()).toEqual(receipt);
    const replace = vi.spyOn(durableFile, 'writeDurableIfAbsent').mockImplementation((path, content, mode) => {
        const published = write(path, content, mode);
        writeFileSync(pending, 'replacement');
        return published;
    });
    try {
        expect(() => journal.save({ ...receipt, removing: first.operation })).toThrow(/Pending rotation receipt changed/);
        expect(() => journal.recover()).toThrow(/Pending rotation receipt changed/);
    } finally { replace.mockRestore(); lock.close(); }
    expect(readFileSync(pending, 'utf8')).toBe('replacement');
    expect(readdirSync(staged).sort()).toEqual([first.operation, 'pending.json']);
});
