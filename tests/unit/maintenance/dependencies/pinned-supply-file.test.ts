import { createHash } from 'node:crypto';
import { linkSync, mkdtempSync, realpathSync, rmSync, symlinkSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { pinnedSupplyFile } from '../../../../server/maintenance/dependencies/offline-dependency-runner';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';

let dir: string;
beforeEach(() => { dir = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-pinned-supply-'))); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

it('streams the whole exact Node pin above the normal tool limit and keeps both limits bounded', () => {
    const path = resolve(dir, 'node'), megabyte = Buffer.alloc(1024 * 1024);
    writeFileSync(path, '');
    truncateSync(path, megabyte.length * 128 + 1);
    const expected = createHash('sha256');
    for (let i = 0; i < 128; i++) expected.update(megabyte);
    const node = { path, sha256: expected.update(megabyte.subarray(0, 1)).digest('hex') };
    expect(pinnedSupplyFile(node, node)).toBe(path);
    expect(() => pinnedSupplyFile(node)).toThrow(/size bound/);
    expect(() => pinnedSupplyFile(node, { ...node, path: resolve(dir, 'different') })).toThrow(/size bound/);
    expect(() => pinnedSupplyFile(node, { ...node, sha256: dependencyHash('wrong') })).toThrow(/size bound/);
    truncateSync(path, megabyte.length * 256 + 1);
    expect(() => pinnedSupplyFile(node, node)).toThrow(/size bound/);
});

it('requires exact bytes at a physical regular file with one name', () => {
    const pin = { path: resolve(dir, 'node'), sha256: dependencyHash('reviewed bytes') };
    writeFileSync(pin.path, 'different bytes');
    expect(() => pinnedSupplyFile(pin, pin)).toThrow(/exact pin/);
    writeFileSync(pin.path, 'reviewed bytes');
    const alias = { ...pin, path: resolve(dir, 'alias') };
    symlinkSync(pin.path, alias.path);
    expect(() => pinnedSupplyFile(alias, alias)).toThrow(/redirected/);
    linkSync(pin.path, resolve(dir, 'second'));
    expect(() => pinnedSupplyFile(pin, pin)).toThrow(/linked/);
});
