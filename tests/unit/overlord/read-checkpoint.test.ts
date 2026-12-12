import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import { readCheckpoint } from '../../../server/overlord/read-checkpoint';

vi.mock('../../../server/office/config', () => { throw Error('The checkpoint reader must not load Office configuration'); });

test('status sees pending work in the supplied snapshot without initializing an observer', () => {
    const db = new DatabaseSync(':memory:');
    try {
        db.exec("CREATE TABLE work_claims(status TEXT); CREATE TABLE effects(status TEXT); INSERT INTO effects VALUES ('uncertain')");
        db.exec('PRAGMA query_only=ON');
        expect(readCheckpoint(db)).toEqual({ last: null, pending: true });
        expect(db.prepare("SELECT 1 FROM sqlite_schema WHERE name='overlord_checkpoint'").get()).toBeUndefined();
    } finally { db.close(); }
});
