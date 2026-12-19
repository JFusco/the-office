import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { database, project, readCheckpoint } from './legacy-checkpoint';
import { readSaved, savedText } from '../store/saved-state';

export const observerPath = database('overlord');

/** Read the observer contract and pin all claims and Effect receipts, including settled ones, across both restarts. */
export function observerProof(db: DatabaseSync) {
    const { last, pending } = readCheckpoint(db);
    const snapshot = JSON.parse(savedText(readSaved(db)) ?? 'null');
    if (!isDeepStrictEqual(snapshot?.project, project)) throw Error('Invalid Overlord store identity');
    const digest = createHash('sha256').update(JSON.stringify([last, pending]));
    for (const table of ['work_claims', 'effects', 'admissions'] as const) {
        const key = table === 'admissions' ? 'seq' : 'id';
        digest.update(table);
        for (const row of db.prepare('SELECT * FROM ' + table + ' ORDER BY ' + key).iterate()) {
            digest.update(JSON.stringify(row) + '\n');
        }
    }
    // A restored qualification must still point to the same live or revoked activation.
    if (db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='github_write_routes'").get())
        for (const row of db.prepare('SELECT * FROM github_write_routes ORDER BY project_id,operation').iterate())
            digest.update('github_write_routes:' + JSON.stringify(row) + '\n');
    if (db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_follow'").get())
        for (const row of db.prepare('SELECT * FROM overlord_follow ORDER BY id').iterate())
            digest.update('overlord_follow:' + JSON.stringify(row) + '\n');
    return digest.digest('hex');
}
