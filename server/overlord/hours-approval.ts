import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const entry = {
    projectId: z.string().regex(/^[a-zA-Z0-9._-]{1,100}$/),
    entryId: z.string().regex(/^GH-[1-9]\d{0,14}:\d{4}-\d{2}-\d{2}$/),
};
const binding = { ...entry, publicationId: z.string().regex(/^[a-zA-Z0-9-]{1,100}$/), fingerprint: hash };
const commit = z.string().regex(/^[a-f0-9]{40}$/);
const approval = z.strictObject({
    version: z.literal(1), commit, ...binding, issuedAt: z.iso.datetime(), expiresAt: z.iso.datetime(),
});
export const hoursReports = z.array(z.discriminatedUnion('state', [
    z.strictObject({
        state: z.literal('proposed'), ...binding, commit, previousValue: z.number(), attemptedValue: z.number(),
        intendedValue: z.number(), seconds: z.int().positive(), fieldUpdatedAt: z.iso.datetime(),
    }),
    z.strictObject({ ...entry, state: z.enum(['ledger-conflict', 'board-identity-or-permission', 'field-changed',
        'unavailable', 'held', 'uncertain', 'verified', 'approval-mismatch']) }),
])).max(100);
export type HoursReport = z.infer<typeof hoursReports>[number];

/** Authority lives outside the request, proposal and checkpoint. Pin the same private file across awaits. */
export function hoursApproval(dir: string, release: string, now: Date) {
    try {
        const path = join(dir, 'hours-approval.json');
        const file = readBoundedBytesNoFollowSync(path, 2048, process.getuid?.());
        if (!('bytes' in file)) return;
        const stat = lstatSync(path);
        if (!stat.isFile() || stat.uid !== process.getuid?.() || (stat.mode & 0o7777) !== 0o600 ||
            stat.nlink !== 1 || stat.ino !== file.identity.ino || stat.dev !== file.identity.dev ||
            stat.ctimeMs !== file.identity.ctimeMs) return;
        const value = approval.parse(JSON.parse(file.bytes.toString('utf8')));
        const start = Date.parse(value.issuedAt), end = Date.parse(value.expiresAt);
        if (value.commit === release && start <= now.getTime() && now.getTime() < end && end - start <= 900_000)
            return { value, token: file.sha256 + ':' + stat.ino + ':' + stat.ctimeMs };
    } catch { /* A missing or malformed grant gives no write authority. */ }
}
