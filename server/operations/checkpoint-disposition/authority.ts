import { z } from 'zod';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import type { CheckpointDispositionBinding, CheckpointDispositionIntent } from '../../../src/contracts/checkpoint-disposition';
import type { DailyCheckpoint } from '../../../src/shared';
import { identity, instant, sha256 } from './receipt';

const caseIdentity = {
    project: identity, repository: identity, checkpointSha256: sha256, actionId: identity, alertSha256: sha256,
};
const approvalIdentity = {
    ...caseIdentity, version: identity, evidenceRef: identity, verifiedAt: instant, expiresAt: instant, revokedAt: instant.optional(),
};
const approvalSchema = z.strictObject({ ...approvalIdentity, decision: z.literal('approved'), allowRepeat: z.boolean() });
const custodySchema = z.strictObject({ ...approvalIdentity, owner: z.literal('Morgan'), hold: z.literal('allows-disposition') });
const anchor = z.strictObject({ id: z.number().int().positive(), sha256 });
const evidenceSchema = z.strictObject({
    ...caseIdentity,
    database: z.string().min(1),
    release: z.literal('4abdef268d0185bcfaa8774fc1e7c2a053730abc'),
    guard: z.literal('checkpoint-pump:maintenancePolicies'),
    requestedAt: instant, startedAt: instant, endedAt: instant,
    before: anchor, after: anchor,
    retention: z.strictObject({
        checkpoint: z.literal('complete'), maintenance: z.literal('complete'), continuations: z.literal('complete'),
        requests: z.literal('complete'), delivery: z.literal('complete'), messages: z.literal('complete'),
        workers: z.literal('complete'), claims: z.literal('complete'), timings: z.literal('complete'),
        effects: z.literal('complete'), events: z.literal('complete'), admissions: z.literal('complete'),
        evidenceRef: identity,
    }),
});

function verifyAnchors(store: Store, evidence: z.infer<typeof evidenceSchema>) {
    const statement = store.db.prepare('SELECT body FROM events WHERE id=?');
    const resolve = (ref: z.infer<typeof anchor>) => {
        const row = statement.get(ref.id) as { body: string } | undefined;
        if (!row || canonicalDigest(JSON.parse(row.body)) !== ref.sha256)
            throw Error('The retained history anchor changed or is missing');
        return instant.parse(JSON.parse(row.body).at);
    };
    const before = resolve(evidence.before), after = resolve(evidence.after);
    const history = store.db.prepare('SELECT MAX(id) AS last, COUNT(*) AS rows FROM events WHERE id >= ?').get(evidence.before.id) as { last: number; rows: number };
    if (evidence.after.id < evidence.before.id || before > evidence.requestedAt || after < evidence.endedAt ||
        history.rows !== history.last - evidence.before.id + 1)
        throw Error('The retained event history does not continuously cover this checkpoint');
}

export function readDispositionAuthority(store: Store, intent: CheckpointDispositionIntent, checkpoint: DailyCheckpoint,
    alertSha256: string, alertUpdatedAt: string) {
    const row = store.db.prepare('SELECT approval, custody, evidence FROM checkpoint_disposition_cases WHERE id=?').get(intent.caseId) as
        { approval: string; custody: string; evidence: string } | undefined;
    if (!row) throw Error('Current case approval, custody and retained evidence are required');
    const approval = approvalSchema.parse(JSON.parse(row.approval));
    const custody = custodySchema.parse(JSON.parse(row.custody));
    const evidence = evidenceSchema.parse(JSON.parse(row.evidence));
    const now = store.clock.now().toISOString();
    const expected = { project: store.project.id, repository: store.project.repository, checkpointSha256: intent.checkpointSha256,
        actionId: intent.actionId, alertSha256 };
    for (const record of [approval, custody, evidence])
        if (Object.entries(expected).some(([key, value]) => record[key as keyof typeof expected] !== value))
            throw Error('Case evidence belongs to a different checkpoint or alert');
    for (const record of [approval, custody])
        if (record.revokedAt || record.verifiedAt > now || record.expiresAt <= now || record.verifiedAt < checkpoint.endedAt)
            throw Error('Case approval or custody is stale or revoked');
    const database = (store.db.prepare('PRAGMA database_list').all() as { name: string; file: string }[]).find(row => row.name === 'main')?.file;
    if (!database || evidence.database !== database || evidence.requestedAt !== checkpoint.requestedAt ||
        evidence.startedAt !== checkpoint.startedAt || evidence.endedAt !== checkpoint.endedAt)
        throw Error('Case evidence does not bind this Store and checkpoint episode');
    verifyAnchors(store, evidence);
    const binding: CheckpointDispositionBinding = {
        intent, alertSha256, alertUpdatedAt,
        approvalVersion: approval.version, custodyVersion: custody.version,
        evidenceSha256: canonicalDigest({ approval, custody, evidence }),
    };
    return { binding, allowRepeat: approval.allowRepeat };
}
