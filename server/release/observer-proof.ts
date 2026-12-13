import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { database, project, readCheckpoint } from '../overlord/read-checkpoint';
import { readSaved, savedText } from '../store/saved-state';

export const observerPath = database('overlord');
const label = z.string().min(1);
const row = z.object({
    id: label, cause: label, candidate: z.boolean(), reason: label, owner: label,
    digests: z.string().regex(/^[a-f0-9]{64}$/).array().min(1),
});
const decision = z.object({
    observedAt: z.iso.datetime(), nextAt: z.iso.datetime(), failures: z.int().nonnegative(),
    outageEscalatedAt: z.iso.datetime().optional(),
    observation: z.object({
        reason: label, instance: label.nullable(), commit: label.nullable(), selected: label.nullable(), rows: row.array(),
    }),
});

/** Read the observer contract and pin all claims and Effect receipts, including settled ones, across both restarts. */
export function observerProof(db: DatabaseSync) {
    const { last, pending } = readCheckpoint(db);
    if (!last || !decision.safeParse(last).success || Date.parse(last.nextAt) <= Date.parse(last.observedAt)
        || last.observation.selected !== (last.observation.rows.find(row => row.candidate)?.id ?? null))
        throw Error('Invalid Overlord checkpoint');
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
