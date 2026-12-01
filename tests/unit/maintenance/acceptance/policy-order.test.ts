import { afterEach, expect, test } from 'vitest';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { withMaintenancePolicyLock } from '../../../../server/maintenance/acceptance/policy-order';
import { enrollmentExists, protectedInput } from '../../../../server/maintenance/acceptance/protected-input';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).reverse().forEach(fn => fn()));
function fixture() {
    const root = mkdtempSync(join(tmpdir(), 'v2-policy-order-')), config = join(root, 'maintenance-v2');
    cleanup.push(() => rmSync(root, { recursive: true, force: true }));
    mkdirSync(config, { mode: 0o700 });
    const store = new Store(':memory:', projectById('cms-field-vocabulary'), root);
    cleanup.push(() => store.close());
    return { root, config, store };
}
test('a competing policy writer cannot enter while a ref dispatch awaits its outcome', async () => {
    const { store } = fixture();
    const order: string[] = [];
    await withMaintenancePolicyLock(store, async () => {
        order.push('dispatch');
        await expect(withMaintenancePolicyLock(store, async () => order.push('conflict'))).rejects.toThrow(/fence/);
        order.push('result');
    });
    await withMaintenancePolicyLock(store, async () => order.push('withdraw'));
    expect(order).toEqual(['dispatch', 'result', 'withdraw']);
});
test('an unfinished decision keeps a second dispatch held', async () => {
    const { config, store } = fixture();
    mkdirSync(join(config, 'policy.lock'));
    await expect(withMaintenancePolicyLock(store, async () => { throw new Error('unexpected dispatch'); })).rejects.toThrow(/fence/);
});
test('qualification inputs must match private regular bytes at their recorded path', () => {
    const { root, config } = fixture(), file = join(config, 'enrollment.json');
    expect(enrollmentExists(root)).toBe(false);
    writeFileSync(file, 'original', { mode: 0o600 });
    const digest = createHash('sha256').update('original').digest('hex');
    expect(protectedInput(root, ['enrollment.json'], digest).toString()).toBe('original');
    writeFileSync(file, 'changed');
    expect(() => protectedInput(root, ['enrollment.json'], digest)).toThrow(/digest/);
    chmodSync(file, 0o644);
    expect(() => protectedInput(root, ['enrollment.json'])).toThrow(/private/);
    rmSync(file); symlinkSync(join(config, 'missing'), file);
    expect(enrollmentExists(root)).toBe(true);
    expect(() => protectedInput(root, ['enrollment.json'])).toThrow();
});
