import { lstatSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { Store } from '../store/store';
import { database, pending, project, readCheckpoint, type Checkpoint } from './read-checkpoint';
export { project, type Checkpoint } from './read-checkpoint';

/** A status read must not create, migrate or restart a Store. */
export function checkpoint(dir: string) {
    const path = database(dir), file = lstatSync(path, { throwIfNoEntry: false });
    if (!file) return { last: null, pending: false };
    if (!file.isFile() || file.nlink !== 1) throw Error('Invalid checkpoint path');
    const db = new DatabaseSync(path, { readOnly: true });
    try {
        return readCheckpoint(db);
    } finally { db.close(); }
}

/** One private Store. An interrupted transaction leaves neither an admission nor a partial decision. */
export function remember(dir: string, next: Checkpoint) {
    const store = new Store(database(dir), project, dir);
    try {
        store.transaction(() => {
            if (pending(store.db)) throw Error('Prior claim or write needs reconciliation');
            const claim = next.observation.selected ? store.claimWork(
                { projectId: project.id, kind: 'reconciliation', id: 'one-repair' }, 'overlord', 'observe', 'operations'
            ) : null;
            if (next.observation.selected && !claim) throw Error('Concurrent claim');
            store.db.exec('CREATE TABLE IF NOT EXISTS overlord_checkpoint (id INTEGER PRIMARY KEY CHECK(id=1),body TEXT NOT NULL)');
            store.db.prepare('INSERT OR REPLACE INTO overlord_checkpoint VALUES(1,?)').run(JSON.stringify(next));
            if (claim) store.finishClaim(claim.id, 'completed');
        });
    } finally { store.db.close(); }
}
