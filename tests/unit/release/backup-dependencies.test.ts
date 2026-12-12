import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { checkRestore } from '../../../server/release/check-restore';
import { recoverySet } from './restore-fixture';

test('changing mutable identities after a deploy does not alter its recovery set', async () => {
    const set = await recoverySet();
    expect(set.inventory.dependencies.map(entry => entry.kind).sort()).toEqual(['archive', 'controller', 'journal', 'manifest', 'manifest', 'pin', 'release']);
    writeFileSync(resolve(set.dataRoot, 'controller-pin.json'), '{}');
    expect(checkRestore(set).status).toBe('verified');
    rmSync(resolve(set.directory, 'recovery/deployments/controller.sqlite'));
    expect(checkRestore(set)).toMatchObject({ status: 'failed', gaps: [expect.stringContaining('controller.sqlite')] });
});

test('the completed journal must preserve the frozen byte prefix', async () => {
    const set = await recoverySet();
    expect(checkRestore(set).status).toBe('verified');
    const original = readFileSync(set.journal, 'utf8');
    const changed = original.replace('2026-11-20T03:00:00.000Z', '2026-11-20T03:00:01.000Z');
    expect(changed).not.toBe(original);
    writeFileSync(set.journal, changed);
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: ['Deployment journal prefix mismatch'] });
});
