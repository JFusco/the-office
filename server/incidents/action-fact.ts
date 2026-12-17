import { z } from 'zod';

/** Local evidence for one open subject. Binding to the exact record is checked against the ledger at read time. */
export const ActionFactSchema = z.strictObject({
    projectId: z.string().min(1),
    revision: z.int().positive(),
    subject: z.string().min(1),
    digest: z.string().regex(/^[a-f0-9]{64}$/),
    basis: z.enum(['history', 'recovery', 'readback', 'hours', 'proposal', 'investigate', 'current', 'unknown',
        'planningOwned', 'planningUnclear', 'planningEvidence', 'planningWorker', 'planningHarness', 'planningRestart']),
    harper: z.boolean(),
});
export type ActionFact = z.infer<typeof ActionFactSchema>;
