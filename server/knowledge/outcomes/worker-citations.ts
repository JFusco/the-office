import { z } from 'zod';

export const KnowledgeCitationsSchema = z.array(z.object({
    reference: z.string().min(1).max(1024),
    reason: z.string().min(1).max(500),
}).strict()).max(10);

export const knowledgeCitationGuidance = `KNOWLEDGE CITATIONS: For knowledge you actually relied on in this assignment, return knowledgeCitations as a list of objects with "reference" and "reason". Copy the exact token after "Reference:" in PROJECT LESSONS or the identifier after the scope in a SOURCE EVIDENCE heading (the value in [scope · reference]), including for a recorded lookup. Preserve the lesson revision suffix. In "reason", briefly name the concrete decision, check, or change the reference informed. Use [] if you relied on none. A citation in ordinary evidence or prose does not fill this field. The Office records citations in Activity only for accepted passing results.`;
