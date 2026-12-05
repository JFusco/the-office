import { expect, test } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { copyIdentity, isCopyOperation } from '../../../../server/jira-azure/implementation-continuation/copy-identity';
import type { OfficeProject } from '../../../../src/shared';

test('a second project reuses an old uncertain intent and uses a neutral identity for fresh requests', () => {
    const db = new DatabaseSync(':memory:');
    try {
        db.exec('CREATE TABLE effects(id TEXT PRIMARY KEY, body TEXT)');
        const original = 'cec-implementation-copy:pending';
        const existing = db.prepare('INSERT INTO effects VALUES (?, ?)');
        existing.run(original, JSON.stringify({ status: 'uncertain' }));
        const project: OfficeProject = { id: 'support', name: 'Support', provider: 'azure', repo: '/tmp/support', repository: 'support', target: 'main' };
        const store = { project, getEffect: (id: string) => {
            const row = db.prepare('SELECT body FROM effects WHERE id=?').get(id);
            return row && JSON.parse(String(row.body));
        } };
        expect(copyIdentity(store, 'pending')).toEqual({ id: original, operation: 'cec-copy-preserved-implementation' });
        expect(copyIdentity(store, 'fresh')).toEqual({ id: 'jira-implementation-copy:fresh', operation: 'jira-copy-preserved-implementation' });
        expect(isCopyOperation(copyIdentity(store, 'pending').operation)).toBe(true);
        expect(isCopyOperation(copyIdentity(store, 'fresh').operation)).toBe(true);
        expect(isCopyOperation('another-operation')).toBe(false);
        existing.run('jira-implementation-copy:pending', '{}');
        expect(() => copyIdentity(store, 'pending')).toThrow('Two copy intents');
    } finally { db.close(); }
});
