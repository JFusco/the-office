import { mkdirSync } from 'node:fs';
import { Store } from '../../../server/store/store';
import { database, project, type Checkpoint } from '../../../server/release/legacy-checkpoint';

const selected: Checkpoint = {
    version: 1, failures: 0, observedAt: '2026-12-10T08:00:00Z', nextAt: '2026-12-10T08:05:00Z',
    observation: { reason: 'selected', instance: 'test', commit: 'a'.repeat(40), selected: 'incident',
        rows: [{ id: 'incident', candidate: true, owner: 'fixture', reason: 'stopped', cause: 'blocked', digests: ['a'.repeat(64)] }] },
};

/** Seed the on-disk format directly, without starting any runtime. */
export function seedCheckpoint(dir: string, decision = selected) {
    mkdirSync(dir, { recursive: true });
    const store = new Store(database(dir), project, dir);
    try {
        store.db.exec('CREATE TABLE overlord_checkpoint (id INTEGER PRIMARY KEY CHECK(id=1),body TEXT NOT NULL)');
        store.db.prepare('INSERT INTO overlord_checkpoint VALUES(1,?)').run(JSON.stringify(decision));
    } finally { store.close(); }
}
