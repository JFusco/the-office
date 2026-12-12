import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { checkRestore } from '../../../../server/release/check-restore';
import { deployLockPath } from '../../../../server/release/deploy-lock';
import { reviewRetention } from '../../../../server/release/retention/review';
import { rotateBackups } from '../../../../server/release/retention/rotate';
import { RotationJournal } from '../../../../server/release/retention/rotation-receipt';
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
