import { createPublicKey } from 'node:crypto';
import { z } from 'zod';

const authority = z
    .object({
        project: z.string().regex(/^[\w-]{1,100}$/),
        repository: z.string().regex(/^[\w.-]+\/[\w.-]+$/),
        assessor: z.string().regex(/^[\w.@-]{1,100}$/),
        publicKey: z.string().max(256)
    })
    .strict();
export type AlertAssessor = z.infer<typeof authority>;

/** Only a project operator's pinned public key identifies a reconciliation assessor. */
export function assertAlertAssessors(input: unknown, projects?: readonly { id: string; repository: string; provider: string }[]) {
    if (input === undefined) return;
    const rows = z.array(authority).max(100).parse(input);
    if (new Set(rows.map((r) => r.project)).size !== rows.length) throw new Error('Conflicting alert reconciliation assessors.');
    for (const row of rows) {
        if (
            !projects?.some((p) => p.id === row.project && p.repository === row.repository && p.provider === 'github') ||
            !row.publicKey.startsWith('-----BEGIN PUBLIC KEY-----\n')
        )
            throw new Error('Invalid project alert assessor binding.');
        const key = createPublicKey(row.publicKey);
        if (key.asymmetricKeyType !== 'ed25519' || key.export({ type: 'spki', format: 'pem' }).toString() !== row.publicKey)
            throw new Error('Expected a canonical Ed25519 public key for alert reconciliation.');
    }
}
