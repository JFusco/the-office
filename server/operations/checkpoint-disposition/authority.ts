import { z } from 'zod';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import type { CheckpointDispositionBinding, CheckpointDispositionIntent } from '../../../src/contracts/checkpoint-disposition';
import type { DailyCheckpoint } from '../../../src/shared';
import { identity, instant, sha256 } from './receipt';
import { historyEvidence, verifyDispositionHistory } from './history-evidence';

const caseIdentity = {
    project: identity, repository: identity, checkpointSha256: sha256, actionId: identity, alertSha256: sha256,
};
const authorityIdentity = identity.refine(value => /\S/u.test(value), 'Authority versions and evidence references must contain a non-whitespace character');
const approvalIdentity = {
    ...caseIdentity, version: authorityIdentity, evidenceRef: authorityIdentity, verifiedAt: instant, expiresAt: instant, revokedAt: instant.optional(),
};
const approvalSchema = z.strictObject({ ...approvalIdentity, decision: z.literal('approved'), allowRepeat: z.boolean() });
const custodySchema = z.strictObject({ ...approvalIdentity, owner: z.literal('Morgan'), hold: z.literal('allows-disposition') });
const evidenceSchema = historyEvidence.extend(caseIdentity);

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
    verifyDispositionHistory(store, evidence, checkpoint);
    const binding: CheckpointDispositionBinding = {
        intent, repository: approval.repository, alertSha256, alertUpdatedAt,
        approvalVersion: approval.version, custodyVersion: custody.version,
        evidenceSha256: canonicalDigest({ approval, custody, evidence }),
    };
    return { binding, allowRepeat: approval.allowRepeat };
}
