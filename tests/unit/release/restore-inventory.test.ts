import { copyFileSync, cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { checkRestore } from '../../../server/release/check-restore';
import { expect, test } from 'vitest';
import { restoreInventory } from '../../../server/release/restore-inventory';
import { recoverySet } from './restore-fixture';

test('a manifest cannot alias another store, escape its root or drop the control database', async () => {
    const { inventory, directory } = await recoverySet();
    const parse = () => restoreInventory(Buffer.from(JSON.stringify(inventory)), directory, []);
    expect(parse().version).toBe(2);
    const first = inventory.databases[0];
    inventory.databases.push(first);
    expect(parse).toThrow();
    inventory.databases.pop();
    first.file = '../sample.sqlite';
    expect(parse).toThrow();
    first.file = 'sample.sqlite';
    inventory.databases.pop();
    expect(parse).toThrow();
});

test('a changed inventory cannot use the previous successful receipt', async () => {
    const set = await recoverySet();
    set.inventory.at = new Date(0).toISOString();
    writeFileSync(set.inventoryFile, JSON.stringify(set.inventory));
    expect(checkRestore(set)).toMatchObject({ status: 'unverified', gaps: [expect.stringContaining('receipt')] });
});

test('external paths must match the owning project and its declared archive files', async () => {
    const set = await recoverySet('parts', store => {
        const evidence = resolve(store.dataRoot, 'evidence', 'bound.json');
        mkdirSync(dirname(evidence));
        writeFileSync(evidence, '{}');
        Object.assign(store.state, { fixture: { evidencePath: evidence } });
    });
    const { inventory, directory } = set;
    const archive = inventory.dependencies.find(dep => dep.kind === 'archive')!;
    const evidence = inventory.dependencies.find(dep => dep.kind === 'evidence')!;
    const parse = () => restoreInventory(Buffer.from(JSON.stringify(inventory)), directory, []);
    expect(parse().version).toBe(2);
    for (const [dep, invalid] of [
        [evidence, 'projects/other/evidence/bound.json'],
        [evidence, 'projects/sample/settings/bound.json'],
        [archive, 'projects/other/archive/it-reports-2026-11.jsonl'],
        [archive, 'projects/sample/archive/undeclared.jsonl'],
    ] as const) {
        const original = dep.path;
        dep.path = invalid;
        expect(parse).toThrow('External dependency outside owner storage');
        dep.path = original;
    }
    evidence.owner = 'office-control';
    expect(parse).toThrow('Unexpected external dependency path');
});

test('a relocated backup resolves historical project evidence and archives from its new data root', async () => {
    const set = await recoverySet('row', store => {
        const evidence = resolve(store.dataRoot, 'evidence', 'bound.json');
        mkdirSync(dirname(evidence));
        writeFileSync(evidence, '{}');
        Object.assign(store.state, { fixture: { evidencePath: evidence } });
    });
    const root = resolve(set.dataRoot, '../relocated'), directory = resolve(root, 'backups', set.inventory.operation);
    for (const name of ['archive', 'evidence', 'backups']) cpSync(resolve(set.dataRoot, name), resolve(root, name), { recursive: true });
    const journal = resolve(root, 'deployments', set.inventory.operation + '.jsonl');
    mkdirSync(dirname(journal));
    copyFileSync(set.journal, journal);
    rmSync(set.history);
    rmSync(resolve(set.dataRoot, 'evidence', 'bound.json'));
    expect(checkRestore({ directory })).toMatchObject({ status: 'verified', gaps: [] });
});
