import { z } from 'zod';

export const decision = z.strictObject({
    revision: z.string().regex(/^[a-f0-9]{64}$/), action: z.enum(['brief','reconcile','reassess','refresh','wait']),
    finding: z.string().trim().min(1).max(480), next: z.string().trim().min(1).max(480),
});
export type Decision = z.infer<typeof decision>;
