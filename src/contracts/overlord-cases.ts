import { z } from 'zod';

const text = z.string().max(520);
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const event = z.strictObject({
    at: text, actor: text, action: text, detail: text, receipt: text,
});
const lesson = z.strictObject({
    id: text, statement: text, check: text, status: text, delivered: z.boolean(),
    application: z.enum(['confirmed', 'contradicted', 'unknown']).optional(),
});

/** Public, redacted case ledger. Private journal entries never leave the service. */
export const overlordCase = z.strictObject({
    id: digest, project: text, projectName: text, kind: text, workId: text,
    outboxIds: z.array(text), key: text, stage: text, at: text, nextAt: text.nullable(),
    state: z.enum(['active', 'waiting', 'needs-you', 'verified', 'paused']),
    owner: text, action: text, finding: text, next: text, revision: digest,
    events: z.array(event), lessons: z.array(lesson), retrospective: text,
});
export const changeOverlordPause = z.strictObject({ project: text, id: digest, revision: digest, paused: z.boolean() });

export type OverlordCase = z.infer<typeof overlordCase>;
export type OverlordEvent = z.infer<typeof event>;
export type OverlordLesson = z.infer<typeof lesson>;
