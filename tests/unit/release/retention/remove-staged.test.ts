import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { removeStaged } from '../../../../server/release/retention/remove-staged';
import { reviewRetention } from '../../../../server/release/retention/review';
import { RotationLock } from '../../../../server/release/retention/rotation-lock';
import { reviewFixture } from './review-fixture';

test('a manual file in the staged tree blocks removal before the destructive intent', async () => {
    const { root, now } = await reviewFixture(6);
    const [{ target }] = reviewRetention(root, now).candidates;
    mkdirSync(join(root, 'backup-rotation'));
    const staged = join(root, 'backup-rotation', target.operation);
    renameSync(join(root, 'backups', target.operation), staged);
    writeFileSync(join(staged, 'manual'), 'keep me');
    const claim = vi.fn();
    const lock = new RotationLock(root);
    try { expect(() => removeStaged(root, target, lock, claim)).toThrow(); }
    finally { lock.close(); }
    expect(claim).not.toHaveBeenCalled();
    expect(existsSync(join(staged, 'manual'))).toBe(true);
    expect(existsSync(join(staged, 'inventory.json'))).toBe(true);
}, 90000);

test.each(['inventory', 'database', 'extra file', 'unchanged'])('staged tree after authorization: %s', async fault => {
    const { root, now } = await reviewFixture(6);
    const [{ target }] = reviewRetention(root, now).candidates;
    mkdirSync(join(root, 'backup-rotation'));
    const staged = join(root, 'backup-rotation', target.operation);
    renameSync(join(root, 'backups', target.operation), staged);
    const files = readdirSync(staged, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name));
    const authorize = vi.fn(() => {
        if (fault === 'inventory') writeFileSync(join(staged, 'inventory.json'), '{}');
        if (fault === 'database') {
            const path = join(staged, 'office-control.sqlite'), bytes = readFileSync(path);
            bytes[0] ^= 1;
            writeFileSync(path, bytes);
        }
        if (fault === 'extra file') writeFileSync(join(staged, 'manual'), 'keep me');
    });
    const lock = new RotationLock(root);
    try {
        const remove = () => removeStaged(root, target, lock, authorize);
        if (fault === 'unchanged') {
            remove();
            expect(existsSync(staged)).toBe(false);
        } else {
            expect(remove).toThrow();
            expect(files.filter(file => !existsSync(file))).toEqual([]);
        }
    } finally { lock.close(); }
    expect(authorize).toHaveBeenCalledOnce();
}, 90000);
