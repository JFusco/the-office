import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { Observation } from './read-office';

export const project = { id: 'office-overlord', name: 'Office observer', provider: 'github',
    repo: '/nonexistent/office-overlord', repository: OFFICE_REPOSITORY, target: 'main' } as const;
export const database = (dir: string) => join(dir, 'checkpoint.sqlite');
export type Checkpoint = {
    version: 1; observedAt: string; nextAt: string; failures: number; observation: Observation;
    outageEscalatedAt?: string;
};
export const pending = (db: DatabaseSync) => !!db.prepare(
    "SELECT 1 FROM work_claims WHERE status IN ('running','stopping') UNION ALL SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') LIMIT 1"
).get();

// The backup and status read use the same schema without loading the service or opening a Store.
export function readCheckpoint(db: DatabaseSync) {
    const table = db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_checkpoint'").get();
    const row = table && db.prepare('SELECT body FROM overlord_checkpoint WHERE id=1').get();
    const last: Checkpoint | null = row ? JSON.parse(String(row.body)) : null;
    if (last && (last.version !== 1 || !last.observation || !Number.isFinite(Date.parse(last.nextAt))))
        throw Error('Unrecognized checkpoint');
    return { last, pending: pending(db) };
}
