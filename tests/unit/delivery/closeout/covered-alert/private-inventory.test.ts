import { afterEach, expect, test } from 'vitest';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { privateInventory } from '../../../../../server/delivery/closeout/covered-alert/private-inventory';
import { cleanupFakes } from '../../support/fake-github';
import { nativeFixture } from './native-fixture';
afterEach(cleanupFakes);
test('read-only project inventory exposes action hashes without their private command or output', () => {
    const f = nativeFixture();
    f.store.db.exec('PRAGMA wal_checkpoint(FULL)');
    copyFileSync(resolve(f.root, 'office.sqlite'), resolve(f.store.dataRoot, 'office.sqlite'));
    const read = privateInventory(f.store.project, f.store.dataRoot, f.job.id, f.roots);
    expect(read.actions).toEqual(f.source().actions);
    expect(read.subject.job).toBe(f.job.id);
    expect(JSON.stringify(read)).not.toContain('git status');
    expect(() => privateInventory(f.store.project, f.store.dataRoot, 'other', f.roots)).toThrow();
});
