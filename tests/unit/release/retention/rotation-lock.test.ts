import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { acquireDeployLock, deployLockPath } from '../../../../server/release/deploy-lock';
import { RotationLock } from '../../../../server/release/retention/rotation-lock';
import { fixture } from './fixture';

test('rotation excludes deployment and refuses any foreign live or abandoned deployment lock', () => {
    const { root } = fixture();
    const lock = new RotationLock(root);
    try {
        expect(() => lock.check(root)).not.toThrow();
        expect(() => acquireDeployLock(root, 'deploy')).toThrow();
        expect(() => new RotationLock(root)).toThrow();
    } finally { lock.close(); }
    for (const pid of [process.pid, 999999]) {
        const foreign = acquireDeployLock(root, 'deploy', { pid });
        try {
            expect(() => new RotationLock(root)).toThrow(/Deployment lock/);
            expect(existsSync(deployLockPath(root))).toBe(true);
        } finally { foreign.release(); }
    }
});

test('a removed or replaced lock can no longer qualify a staged copy', () => {
    const { root } = fixture();
    const lock = new RotationLock(root);
    unlinkSync(deployLockPath(root));
    expect(() => lock.check(root)).toThrow();
    writeFileSync(deployLockPath(root), '{"operation":"backup-rotation"}');
    expect(() => lock.check(root)).toThrow(/Lost rotation lock/);
    lock.close();
    expect(existsSync(deployLockPath(root))).toBe(true);
});
