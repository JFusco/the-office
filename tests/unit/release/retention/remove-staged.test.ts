import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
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
