import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { fingerprint } from '../../../../server/release/retention/read-inventory';
import { recoverRotation } from '../../../../server/release/retention/rotate';
import { RotationLock } from '../../../../server/release/retention/rotation-lock';
import { RotationJournal, type RotationReceipt } from '../../../../server/release/retention/rotation-receipt';
import { fixture } from './fixture';

function interrupted(count: number, removing = false) {
    const { root, add } = fixture();
    const sets = [add(1), add(2), add(3)], survivor = add(4);
    const receipt: RotationReceipt = {
        version: 1, policyVersion: 1, status: 'pending', startedAt: '2026-12-10T00:00:00Z',
        reviewSha256: fingerprint('approval'), rootSha256: fingerprint(realpathSync(root)),
        approved: sets.map(set => ({ operation: set.operation, inventorySha256: fingerprint(readFileSync(set.file)),
            survivor: survivor.operation, survivorSha256: fingerprint(readFileSync(survivor.file)) })),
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
    return { root, sets, receipt, staged: join(root, 'backup-rotation') };
}

test.each([0, 1, 2, 3])('a fresh process can reverse an interruption after %i moves', count => {
    const { root, sets, receipt, staged } = interrupted(count);
    const result = recoverRotation(root);
    expect(result.status).toBe('restored');
    expect(result.restored).toEqual(sets.slice(0, count).map(set => set.operation));
    expect(sets.map(set => readFileSync(set.db, 'utf8'))).toEqual(['db1', 'db1', 'db1']);
    expect(readdirSync(staged)).toEqual([receipt.reviewSha256 + '.json']);
    expect(() => recoverRotation(root)).toThrow(/No pending/);
});

test('recovery preserves a replacement, the disputed copy and the pending receipt while restoring other sets', () => {
    const { root, sets, staged } = interrupted(2);
    mkdirSync(sets[0].dir);
    writeFileSync(sets[0].db, 'replacement');
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(readFileSync(sets[0].db, 'utf8')).toBe('replacement');
    expect(existsSync(join(staged, sets[0].operation))).toBe(true);
    expect(existsSync(sets[1].db)).toBe(true);
    expect(existsSync(join(staged, 'pending.json'))).toBe(true);
});

test('an interrupted deletion is never presumed complete or restored as a verified backup', () => {
    const { root, sets, staged } = interrupted(2, true);
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(existsSync(sets[0].dir)).toBe(false);
    expect(existsSync(join(staged, sets[0].operation))).toBe(true);
    expect(existsSync(sets[1].db)).toBe(true);
});

test('a changed manifest does not prevent recovery of other intact staged copies', () => {
    const { root, sets, staged } = interrupted(2);
    writeFileSync(join(staged, sets[0].operation, 'inventory.json'), '{}');
    expect(() => recoverRotation(root)).toThrow(/Inspect/);
    expect(existsSync(sets[0].dir)).toBe(false);
    expect(existsSync(sets[1].db)).toBe(true);
});
