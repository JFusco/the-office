import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { Store } from '../store/store';
import type { Observation } from './read-office';

export const project = { id: 'office-overlord', name: 'Office observer', provider: 'github',
    repo: '/nonexistent/office-overlord', repository: OFFICE_REPOSITORY, target: 'main' } as const;
const database = (dir: string) => join(dir, 'checkpoint.sqlite');
export type Checkpoint = {
    version: 1; observedAt: string; nextAt: string; failures: number; observation: Observation;
    outageEscalatedAt?: string;
};
const pending = (db: DatabaseSync) => !!db.prepare(
    "SELECT 1 FROM work_claims WHERE status IN ('running','stopping') UNION ALL SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') LIMIT 1"
).get();

/** A status read must not create, migrate or restart a Store. */
export function checkpoint(dir: string) {
    const path = database(dir), file = lstatSync(path, { throwIfNoEntry: false });
    if (!file) return { last: null, pending: false };
    if (!file.isFile() || file.nlink !== 1) throw Error('Invalid checkpoint path');
    const db = new DatabaseSync(path, { readOnly: true });
    try {
        const table = db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_checkpoint'").get();
        const row = table && db.prepare('SELECT body FROM overlord_checkpoint WHERE id=1').get();
        const last: Checkpoint | null = row ? JSON.parse(String(row.body)) : null;
        if (last && (last.version !== 1 || !last.observation || !Number.isFinite(Date.parse(last.nextAt))))
            throw Error('Unrecognized checkpoint');
        return { last, pending: pending(db) };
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
