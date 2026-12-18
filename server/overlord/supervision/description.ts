import { z } from 'zod';

/** An untrusted draft and references to the supplied checks. No title, provider target or merge decision. */
export const descriptionSuggestion = z.strictObject({
    body: z.string().min(1).max(24000),
    evidence: z.array(z.string().min(1).max(100)).min(1).max(16),
});
export type DescriptionSuggestion = z.infer<typeof descriptionSuggestion>;
