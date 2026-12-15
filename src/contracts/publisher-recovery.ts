import { z } from 'zod';

const positive = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
export const publisherRecoveryRequest = z.strictObject({
    failedRun: positive,
    failedAttempt: positive,
    successorRun: positive,
    successorAttempt: positive,
    version: z.string().regex(/^\d{1,9}\.\d{1,9}\.\d{1,9}$/),
    auditWorker: z.string().uuid(),
});
export type PublisherRecoveryRequest = z.infer<typeof publisherRecoveryRequest>;
export type PublisherRecovery = {
    request: PublisherRecoveryRequest;
    head: string;
    merge: string;
    proof?: { integrity: string; package: string; release: string; source: string; observedAt: string };
};
