import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { checkRestore } from '../../../server/release/check-restore';
import { recoverySet } from './restore-fixture';

test('a checksum alone cannot prove a database with a dangling foreign key', async () => {
    const set = await recoverySet('parts', store => {
        store.db.exec('PRAGMA foreign_keys=OFF; CREATE TABLE parent(id INTEGER PRIMARY KEY); CREATE TABLE child(ref INTEGER REFERENCES parent(id)); INSERT INTO child VALUES(1)');
    });
    expect(checkRestore(set).gaps.join()).toContain('foreign key');
});

test('a newer schema version is refused before migration', async () => {
    const set = await recoverySet('parts', store => { store.db.exec('PRAGMA user_version=99'); });
    expect(checkRestore(set).gaps.join()).toContain('user version');
});
test.each(['effects', 'work_claims', 'admissions'])('a captured store without %s cannot verify after schema initialization', async table => {
    const set = await recoverySet('parts', store => store.db.exec('DROP TABLE ' + table), ({ controller }) => {
        const db = new DatabaseSync(controller);
        try { db.exec('DROP TABLE ' + table); } finally { db.close(); }
    });
    expect(checkRestore(set)).toMatchObject({ status: 'failed', gaps: expect.arrayContaining([
        'sample: Missing required ledger tables: ' + table,
        'office-deploy: Missing required ledger tables: ' + table,
    ]) });
});
