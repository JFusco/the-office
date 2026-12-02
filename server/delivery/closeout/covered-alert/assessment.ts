import { createPublicKey, verify } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { lstatSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';
import { digest, ownedPath, sha } from '../../../store/readback-evidence';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import type { Store } from '../../../store/store';
import type { TicketJob, DependabotAlertIssue } from '../../../../src/shared';
import type { originalWriter } from './original-writer';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const row = z
    .object({
        id: z.string().min(1).max(200),
        kind: z.string().min(1).max(100),
        input: hash,
        output: hash,
        disposition: z.enum(['read', 'accounted-local']),
        action: z.string().trim().min(1).max(1000),
        outcome: z.string().trim().min(1).max(1000),
        evidence: z.array(hash).min(1).max(50)
    })
    .strict();
const payload = z
    .object({
        version: z.literal(1),
        assessor: z.string().min(1).max(100),
        assessedAt: z.iso.datetime(),
        subject: z.record(z.string(), z.string()),
        actions: z.array(row).min(1).max(1500),
        obligations: z.array(z.string()).max(0)
    })
    .strict();

import type { AlertAssessor } from '../../../office/alert-assessors';
export const assessmentDomain = 'office.covered-alert.native-assessment.v1\n';

export function assessmentSubject(
    store: Pick<Store, 'project'>,
    job: TicketJob,
    record: DependabotAlertIssue,
    original: ReturnType<typeof originalWriter>
) {
    return {
        project: store.project.id,
        repository: store.project.repository,
        record: record.id,
        issue: job.key,
        alert: String(record.alert),
        job: job.id,
        stage: job.stage,
        stop: job.stop!.at,
        stopDigest: digest(job.stop),
        head: job.head || job.candidateBase!,
        worker: original.worker,
        claim: original.claim,
        session: original.session,
        worktree: job.worktree,
        branch: job.branch,
        base: job.candidateBase!,
        native: original.native,
        result: original.resultDigest,
        artifacts: original.evidence,
        pr: String(original.pr)
    };
}

export function assessOriginal(
    store: Store,
    job: TicketJob,
    record: DependabotAlertIssue,
    original: ReturnType<typeof originalWriter>,
    configured: readonly AlertAssessor[]
) {
    const authorities = configured.filter((a) => a.project === store.project.id && a.repository === store.project.repository);
    if (authorities.length !== 1) throw new Error('Missing independent reconciliation assessor for this project.');
    const authority = authorities[0],
        key = createPublicKey(authority.publicKey);
    if (key.asymmetricKeyType !== 'ed25519') throw new Error('Invalid reconciliation assessor key.');
    const path = resolve(store.dataRoot, 'reconciliation', 'covered-alerts', job.id, original.worker + '.json');
    const identity = privatePath();
    function privatePath() {
        try {
            return ownedPath(store, path);
        } catch {
            throw new Error('Missing or substituted private reconciliation assessment.');
        }
    }
    const read = readBoundedBytesNoFollowSync(path, 4 * 1024 * 1024);
    const leaf = identity.at(-1)!;
    if (!('bytes' in read) || read.identity.dev !== leaf.dev || read.identity.ino !== leaf.ino ||
        !isDeepStrictEqual(privatePath(), identity) || (lstatSync(path).mode & 0o077) !== 0)
        throw new Error('Missing private reconciliation assessment.');
    const envelope = z
        .object({ payload: z.string(), signature: z.string().regex(/^[A-Za-z0-9+/]{86}==$/) })
        .strict()
        .parse(JSON.parse(read.bytes.toString('utf8')));
    if (!verify(null, Buffer.from(assessmentDomain + envelope.payload), key, Buffer.from(envelope.signature, 'base64')))
        throw new Error('Reconciliation assessment signature is invalid.');
    const assessment = payload.parse(JSON.parse(envelope.payload)),
        subject = assessmentSubject(store, job, record, original);
    if (
        assessment.assessor !== authority.assessor ||
        [original.worker, original.session].includes(assessment.assessor) ||
        Date.parse(assessment.assessedAt) < Date.parse(job.stop!.at) ||
        Date.parse(assessment.assessedAt) > store.clock.now().getTime() ||
        !isDeepStrictEqual(subject, assessment.subject) ||
        assessment.actions.length !== original.actions.length
    )
        throw new Error('Assessment belongs to another origin or has incomplete coverage.');
    const expected = new Map(original.actions.map((a) => [a.id, a]));
    for (const { action, outcome, evidence, disposition, ...identity } of assessment.actions) {
        if (
            !isDeepStrictEqual(expected.get(identity.id), identity) ||
            !evidence.includes(identity.output) ||
            evidence.some((h) => h !== identity.output && !original.retained.includes(h))
        )
            throw new Error('Unaccounted native action or unsupported outcome evidence.');
        expected.delete(identity.id);
    }
    return {
        assessment: read.sha256,
        assessor: authority.assessor,
        key: sha(key.export({ type: 'spki', format: 'pem' }).toString()),
        inventory: digest(original.actions)
    };
}
