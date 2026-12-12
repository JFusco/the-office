import { mkdirSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { readInventory } from '../../../../server/release/retention/read-inventory';
import { fixture } from './fixture';

test('database layout order does not depend on host collation', () => {
    const { root, add } = fixture(), { dir, operation, file, data } = add(1);
    const entries = ['a-b', 'aa'].map(name => ({ ...data.databases[0], name, file: name + '.sqlite' }));
    for (const entry of entries) writeFileSync(join(dir, entry.file), 'db2');
    writeFileSync(file, JSON.stringify({ ...data, databases: [...data.databases, ...entries] }));
    const layout = readInventory(root, dir, operation).layout;
    const spy = vi.spyOn(String.prototype, 'localeCompare').mockImplementation(() => 1);
    try { expect(readInventory(root, dir, operation).layout).toBe(layout); }
    finally { spy.mockRestore(); }
});

test('metadata carries declared digests and binds success to this operation', () => {
    const { root, add, hash } = fixture(), { dir, operation, outcome, data, file } = add(1);
    const read = () => readInventory(root, dir, operation);
    const initial = read();
    expect(initial).toMatchObject({ deployed: true, bytes: 3, databases: [{ name: 'control', sha256: hash }], gaps: null });
    writeFileSync(outcome, JSON.stringify({ operation: 'other', status: 'deployed', reason: 'test', step: null }));
    expect(read().deployed).toBe(false);
    data.databases[0].userVersion++;
    writeFileSync(file, JSON.stringify(data));
    expect(read().layout).not.toBe(initial.layout);
    writeFileSync(file, JSON.stringify({ ...data, absent: [{ name: 'control', source: '/duplicate' }] }));
    expect(read).toThrow();
});

test('v2 accepts only declared recovery files, reports missing proof and includes local copy lengths', () => {
    const { root, add, hash } = fixture(), { dir, operation, data, file } = add(1);
    const read = () => readInventory(root, dir, operation);
    const dependencies = [{ kind: 'journal', path: 'log', owner: 'deploy', copy: 'recovery/log', bytes: 1, sha256: hash }];
    writeFileSync(file, JSON.stringify({ ...data, version: 2, sourceRoot: '/root', dependencies, gaps: ['missing evidence'] }));
    expect(read).toThrow();
    mkdirSync(join(dir, 'recovery'));
    writeFileSync(join(dir, 'recovery/log'), '1');
    expect(read()).toMatchObject({ version: 2, gaps: 1, bytes: 4, dependencies: [{ copied: true }] });
    writeFileSync(join(dir, 'recovery/other'), '2');
    expect(read).toThrow();
});

test.each(['size', 'link', 'path', 'extra', 'future version', 'operation'])('rejects an untrusted inventory or layout (%s)', variant => {
    const { root, add } = fixture(), { dir, operation, db, data, file } = add(1);
    if (variant === 'link') { unlinkSync(db); symlinkSync(file, db); }
    if (variant === 'size') writeFileSync(db, 'short');
    if (variant === 'extra') writeFileSync(db + '-wal', '');
    if (variant === 'path') data.databases[0].file = '../control.sqlite';
    if (variant === 'future version') data.version = 3;
    if (variant === 'operation') data.operation = operation.replace('99', '88');
    writeFileSync(file, JSON.stringify(data));
    expect(() => readInventory(root, dir, operation)).toThrow();
});

test('private checkpoint and controller schema changes count as layout boundaries', () => {
    const { root, add, hash } = fixture(), { dir, operation, file, data } = add(1);
    const read = (kind: string, version: number, sourceRoot = root) => {
        const dep = { kind, owner: 'private', path: 'private.sqlite', bytes: 1, sha256: hash,
            schema: { userVersion: version, schemaDigest: hash } };
        writeFileSync(file, JSON.stringify({ ...data, version: 2, sourceRoot, dependencies: [dep], gaps: [] }));
        return readInventory(root, dir, operation);
    };
    const first = read('overlord', 0);
    expect(first.local).toBe(true);
    expect(first.layout).not.toBe(read('overlord', 1).layout);
    expect(first.layout).not.toBe(read('controller', 0).layout);
    expect(read('overlord', 0, '/elsewhere').local).toBe(false);
});
