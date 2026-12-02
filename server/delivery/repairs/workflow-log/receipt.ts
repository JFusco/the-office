import { z } from 'zod';
import { supportedGh } from '../../recovery/workflow-audit/transport';

const hash = z.string().regex(/^[0-9a-f]{64}$/);
const number = z.number().int().nonnegative();
export const ownerSchema = z.object({
    project: z.string().regex(/^[\w.-]{1,120}$/), repository: z.string().regex(/^[\w.-]+\/[\w.-]+$/),
    job: z.string().regex(/^[\w-]{1,80}$/), merge: z.string().regex(/^[a-f0-9]{40}$/),
    run: number.positive(), attempt: number.positive(), invocation: z.uuid(),
}).strict();
const file = z.object({ dev: number, ino: number, size: number }).strict();
const written = z.object({
    invocation: z.uuid(), officePid: number.positive(), childPid: number.positive().optional(),
    initial: file, final: file.optional(), accepted: number, sha256: hash,
    named: z.object({ identity: file, sha256: hash.optional() }).strict().optional(),
    result: z.enum(['matched', 'conflicting-identity', 'conflicting-bytes', 'incomplete', 'close-failed', 'partial-write', 'command-failed']),
}).strict();
export const reasonSchema = z.enum(['observed', 'destination-pre-existed', 'destination-create-collision', 'executable-uncertain', 'version-unsupported',
    'configuration-unavailable', 'profile-changed', 'command-failed', 'provider-refused', 'observation-incomplete',
    'conflicting-identity', 'conflicting-bytes', 'close-failed', 'partial-write', 'unsafe-destination']);
export type ReceiptReason = z.infer<typeof reasonSchema>;
export const receiptSchema = z.object({
    version: z.literal(1), owner: ownerSchema, profile: z.literal('github.com-raw-attempt-logs-v1'),
    destination: z.literal('attempt-logs.zip'), disposition: z.enum(['office-write', 'unknown']), reason: reasonSchema,
    implicitGhCache: z.literal('unobserved'), soleWriter: z.literal('undetermined'),
    executable: z.object({ name: z.literal('gh'), sha256: hash, version: z.literal(supportedGh).optional() }).strict().optional(),
    before: z.enum(['absent', 'present', 'unobserved']), writer: written.optional(),
}).strict().superRefine((r, ctx) => {
    const w = r.writer;
    if (w && w.invocation !== r.owner.invocation || (r.reason === 'observed') !== (r.disposition === 'office-write') ||
        r.disposition === 'office-write' && (r.before !== 'absent' || !r.executable?.version || w?.result !== 'matched' ||
        !w.childPid || !w.final || w.initial.size !== 0 || w.initial.dev !== w.final.dev || w.initial.ino !== w.final.ino ||
        w.final.size !== w.accepted || !w.named || w.named.identity.dev !== w.final.dev ||
        w.named.identity.ino !== w.final.ino || w.named.identity.size !== w.final.size || w.named.sha256 !== w.sha256))
        ctx.addIssue({ code: 'custom', message: 'Inconsistent writer or read evidence' });
});
export type LogReceipt = z.infer<typeof receiptSchema>;
