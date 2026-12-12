import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { checkRestore } from '../../../../server/release/check-restore';
import { deployLockPath } from '../../../../server/release/deploy-lock';
import { reviewRetention } from '../../../../server/release/retention/review';
import { rotateBackups } from '../../../../server/release/retention/rotate';
import { RotationJournal, type RotationReceipt } from '../../../../server/release/retention/rotation-receipt';
import { reviewFixture } from './review-fixture';

afterEach(() => { vi.restoreAllMocks(); });

test('an exact approval removes the intended local sets once and the protected survivor still passes its drill', async () => {
    const { root, now, sets } = await reviewFixture();
    const manual = join(root, 'backups/manual');
    mkdirSync(manual);
    const review = reviewRetention(root, now);
    const apply = () => rotateBackups(root, review, review.reviewSha256, now);
    expect(() => rotateBackups(root, review, '0'.repeat(64), now)).toThrow();
    expect(existsSync(deployLockPath(root))).toBe(false);
    const result = apply();
    expect(result.status).toBe('completed');
    expect(result.removed).toEqual(review.candidates.map(item => item.target.operation));
    expect(result.removed).toHaveLength(2);
    expect(sets.map(set => existsSync(set.directory))).toEqual([false, false, true, true, true, true, true]);
    expect(checkRestore(sets[6]).status).toBe('verified');
    expect(existsSync(manual)).toBe(true);
    expect(apply()).toEqual(result);
    expect(existsSync(deployLockPath(root))).toBe(false);
}, 90000);

test.each(['STOP', 'incident hold', 'same-size survivor corruption'])('%s after removal intent preserves the approved copy', async fault => {
    const { root, now, control, sets } = await reviewFixture(6);
    const review = reviewRetention(root, now);
    expect(review.candidates).toHaveLength(1);
    const [{ target, survivor }] = review.candidates;
    const save = RotationJournal.prototype.save;
    const injected = vi.fn(() => {
        if (fault === 'STOP') writeFileSync(join(root, 'deployments/STOP.json'), '{}');
        if (fault === 'incident hold') {
            const db = new DatabaseSync(control);
            try { db.prepare('INSERT INTO incidents(id,body) VALUES(?,?)').run('hold', JSON.stringify({ operation: target.operation })); }
            finally { db.close(); }
        }
        if (fault === 'same-size survivor corruption') {
            const path = join(root, 'backups', survivor.operation, 'office-control.sqlite'), bytes = readFileSync(path);
            bytes[0] ^= 1;
            writeFileSync(path, bytes);
        }
    });
    vi.spyOn(RotationJournal.prototype, 'save').mockImplementation(function (this: RotationJournal, row: RotationReceipt) {
        save.call(this, row);
        if (row.removing) injected();
    });
    const apply = () => rotateBackups(root, review, review.reviewSha256, now);
    expect(apply).toThrow();
    expect(injected).toHaveBeenCalledOnce();
    expect(sets.every(set => existsSync(set.file))).toBe(true);
    expect(checkRestore({ directory: join(root, 'backups', target.operation) }).status).toBe('verified');
    const receipt = JSON.parse(readFileSync(join(root, 'backup-rotation', review.reviewSha256 + '.json'), 'utf8'));
    expect(receipt).toMatchObject({ status: 'restored', removing: null, removed: [], restored: [target.operation] });
    expect(apply()).toEqual(receipt);
}, 90000);

test.each(['unrelated replacement', 'same bytes at a new inode', 'missing'])('a %s pending receipt stops rotation before removal', async fault => {
    const { root, now } = await reviewFixture(6);
    const review = reviewRetention(root, now);
    expect(review.candidates).toHaveLength(1);
    const [{ target }] = review.candidates;
    const directory = join(root, 'backup-rotation'), pending = join(directory, 'pending.json');
    const stage = RotationJournal.prototype.stage;
    let replacement: Buffer | undefined;
    const replace = vi.spyOn(RotationJournal.prototype, 'stage').mockImplementation(function (this: RotationJournal, op) {
        stage.call(this, op);
        if (fault === 'missing') { unlinkSync(pending); return; }
        replacement = fault === 'unrelated replacement' ? Buffer.from('unrelated') : readFileSync(pending);
        writeFileSync(pending + '.replacement', replacement);
        renameSync(pending + '.replacement', pending);
    });
    expect(() => rotateBackups(root, review, review.reviewSha256, now)).toThrow(/Pending rotation receipt changed/);
    expect(replace).toHaveBeenCalledOnce();
    expect(existsSync(join(root, 'backups', target.operation))).toBe(false);
    expect(checkRestore({ directory: join(directory, target.operation) }).status).toBe('verified');
    if (replacement) expect(readFileSync(pending)).toEqual(replacement);
    else expect(existsSync(pending)).toBe(false);
    expect(existsSync(join(directory, review.reviewSha256 + '.json'))).toBe(false);
}, 90000);

test('a held or changed target cannot pass by reusing the previous approval', async () => {
    const { root, now, control, sets } = await reviewFixture();
    const review = reviewRetention(root, now);
    const db = new DatabaseSync(control);
    try { db.prepare('INSERT INTO incidents(id,body) VALUES(?,?)').run('fix', JSON.stringify({ operation: sets[1].operation })); }
    finally { db.close(); }
    const target = join(sets[0].directory, 'office-control.sqlite'), bytes = readFileSync(target);
    bytes[0] ^= 1;
    writeFileSync(target, bytes);
    expect(() => rotateBackups(root, review, review.reviewSha256, now)).toThrow(/eligible/);
    expect(sets.every(set => existsSync(set.directory))).toBe(true);
}, 90000);

test.each(['retained proof', 'new stop'])('%s changed after staging restores every target before removal', async fault => {
    const { root, now, sets } = await reviewFixture();
    const review = reviewRetention(root, now);
    const stage = RotationJournal.prototype.stage;
    let moves = 0;
    vi.spyOn(RotationJournal.prototype, 'stage').mockImplementation(function (this: RotationJournal, op) {
        stage.call(this, op);
        if (++moves !== review.candidates.length) return;
        if (fault === 'new stop') writeFileSync(join(root, 'deployments/STOP.json'), '{}');
        else writeFileSync(join(sets[6].directory, 'office-control.sqlite'), 'replaced');
    });
    expect(() => rotateBackups(root, review, review.reviewSha256, now)).toThrow();
    expect(moves).toBe(2);
    expect(sets.every(set => existsSync(set.directory))).toBe(true);
    const receipt = JSON.parse(readFileSync(join(root, 'backup-rotation', review.reviewSha256 + '.json'), 'utf8'));
    expect(receipt).toMatchObject({ status: 'restored', removed: [] });
    expect(receipt.restored).toHaveLength(2);
}, 90000);
