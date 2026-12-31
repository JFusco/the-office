import { realpathSync, mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { pinnedPnpm } from '../../../../../server/delivery/readiness/major-upgrades/pinned-pnpm';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';

afterEach(cleanupFakes);

test('accept only fixed script names inside the exact installed package, including a pnpm-managed version link', () => {
    const { root } = majorFixture();
    const tools = resolve(realpathSync(root), 'Library/pnpm/.tools/pnpm');
    const bin = resolve(tools, '10.1.2_tmp_1/node_modules/pnpm/bin');
    mkdirSync(bin, { recursive: true });
    symlinkSync('10.1.2_tmp_1', resolve(tools, '10.1.2'));
    const script = resolve(bin, 'pnpm.cjs');
    writeFileSync(script, '');
    expect(pinnedPnpm('pnpm@10.1.2+sha512.abcd')).toBe(script);
    expect(pinnedPnpm('pnpm@12.29.0')).toMatch(/12\.29\.0\/node_modules\/pnpm\/bin\/pnpm\.mjs$/);
    for (const invalid of ['pnpm@10', 'npm@10.1.2', 'pnpm@10.1.2/..', 'pnpm@10.1.3'])
        expect(() => pinnedPnpm(invalid)).toThrow();
    const other = resolve(tools, '10.1.3/node_modules/pnpm/bin');
    mkdirSync(other, { recursive: true });
    symlinkSync(script, resolve(other, 'pnpm.cjs'));
    expect(() => pinnedPnpm('pnpm@10.1.3')).toThrow();
});
