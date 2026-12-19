import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { z } from 'zod';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';

/** Historical database identity and v1 checkpoint layout retained for backup and restore only. */
export const project = { id: 'office-overlord', name: 'Office observer', provider: 'github',
    repo: '/nonexistent/office-overlord', repository: OFFICE_REPOSITORY, target: 'main' } as const;
export const database = (dir: string) => join(dir, 'checkpoint.sqlite');

const label = z.string().min(1);
const row = z.object({
    id: label, cause: label, candidate: z.boolean(), reason: label, owner: label,
    digests: z.string().regex(/^[a-f0-9]{64}$/).array().min(1),
});
const decision = z.object({
    version: z.literal(1), observedAt: z.iso.datetime(), nextAt: z.iso.datetime(), failures: z.int().nonnegative(),
    outageEscalatedAt: z.iso.datetime().optional(),
    observation: z.object({
        reason: label, instance: label.nullable(), commit: label.nullable(), selected: label.nullable(), rows: row.array(),
    }),
});

export type Checkpoint = z.infer<typeof decision>;

const pending = (db: DatabaseSync) => !!db.prepare(
    "SELECT 1 FROM work_claims WHERE status IN ('running','stopping') UNION ALL SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') LIMIT 1"
).get();

/** Validate without opening a writable Store. Keep unknown fields in the digest of the original decision. */
export function readCheckpoint(db: DatabaseSync) {
    const table = db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_checkpoint'").get();
    const row = table && db.prepare('SELECT body FROM overlord_checkpoint WHERE id=1').get();
    if (!row) throw Error('Invalid Overlord checkpoint');
    const last: Checkpoint = JSON.parse(String(row.body));
    if (!last || last.version !== 1 || !last.observation || !Number.isFinite(Date.parse(last.nextAt)))
        throw Error('Unrecognized checkpoint');
    if (!decision.safeParse(last).success || Date.parse(last.nextAt) <= Date.parse(last.observedAt)
        || last.observation.selected !== (last.observation.rows.find(row => row.candidate)?.id ?? null))
        throw Error('Invalid Overlord checkpoint');
    return { last, pending: pending(db) };
}
