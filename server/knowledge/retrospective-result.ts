import { z } from 'zod';
import type { RetrospectivePacket } from './retrospective-facts';
import { LESSON_KINDS, LESSON_STAGES, type LessonKind, type LessonStage } from '../../src/contracts/knowledge';

const Kind = z.enum(LESSON_KINDS as [LessonKind, ...LessonKind[]]);
const Stage = z.enum(LESSON_STAGES as [LessonStage, ...LessonStage[]]);

/** Strict structured output for Harper. The model proposes; ids, status and URLs belong to the harness. */
export const RetrospectiveResultSchema = z.object({
    summary: z.string().trim().min(1).max(1500),
    lessons: z.array(z.object({
        tier: z.enum(['hypothesis', 'guidance']).default('guidance'),
        when: z.string().trim().min(1).max(300),
        statement: z.string().trim().min(1).max(300),
        check: z.string().trim().min(1).max(300),
        detail: z.string().max(1500),
        kind: Kind,
        stages: z.array(Stage).max(6),
        paths: z.array(z.string().max(300)).max(12),
        evidenceIds: z.array(z.string().max(300)).max(5),
        repositoryInstruction: z.boolean(),
        /** Only for a lesson tied to a ticket, version or temporary condition: its last valid day. */
        validUntil: z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/).default(''),
        /** Harper's curation decision; the harness applies it. `targetId` names the existing lesson for every action but `add`. */
        action: z.enum(['add', 'update', 'supersede', 'share']).default('add'),
        targetId: z.string().max(100).default(''),
    }).strict()).max(5),
    /** Only when the work is parked or blocked: what a teammate needs to get it moving again. */
    unblock: z.object({ known: z.string().trim().min(1).max(600), decision: z.string().trim().min(1).max(400), next: z.string().trim().min(1).max(400) }).strict().nullable().default(null),
    improvements: z.array(z.object({ destination: z.enum(['project', 'office']).default('project'), cause: z.string().min(1).max(300), change: z.string().min(1).max(1500), regression: z.string().min(1).max(1500), acceptance: z.array(z.string().max(500)).min(1).max(8), evidenceIds: z.array(z.string().max(300)).min(1).max(5) }).strict()).max(3).default([]),
}).strict();
export type RetrospectiveResult = z.infer<typeof RetrospectiveResultSchema>;

/** Validate the full response before either subject can be accepted. */
export function pairedResultSchema(first: RetrospectivePacket, second: RetrospectivePacket) {
    const packets = [first, second];
    return z.object({ reviews: z.array(z.object({
        id: z.enum([first.trigger.id, second.trigger.id]), result: RetrospectiveResultSchema,
    }).strict()).length(2) }).strict().refine(({ reviews }) => {
        const updated = reviews.flatMap(row => row.result.lessons
            .filter(lesson => lesson.action === 'update' || lesson.action === 'supersede').map(lesson => lesson.targetId));
        return new Set(updated).size === updated.length;
    }, 'Conflicting lesson edits require separate reviews').refine(({ reviews }) => packets.every(packet => {
        const result = reviews.find(row => row.id === packet.trigger.id)?.result;
        return result && !result.unblock && [...result.lessons, ...result.improvements].every(proposal =>
            proposal.evidenceIds.every(id => Object.hasOwn(packet.catalog, id)));
    }), 'Expected one result per completion with only its own evidence').refine(({ reviews }) => packets.every(packet => {
        const result = reviews.find(row => row.id === packet.trigger.id)?.result;
        return result && result.lessons.every(lesson => {
            if (lesson.action === 'add') return true;
            if (lesson.action === 'share') return packet.elsewhere?.some(target => target.id === lesson.targetId);
            return packet.activeLessons.some(target => target.id === lesson.targetId && target.scope === 'project');
        });
    }), 'Lesson curation targets must appear in the corresponding packet');
}

/** Friday roll-up: a short narrative plus at most three office-wide proposals for Joe. */
export const RollupResultSchema = z.object({
    summary: z.string().trim().min(1).max(2000),
    officeProposals: z.array(z.object({
        when: z.string().trim().min(1).max(300),
        statement: z.string().trim().min(1).max(300),
        check: z.string().trim().min(1).max(300),
        detail: z.string().max(1500),
        kind: Kind,
        stages: z.array(Stage).max(6),
        evidenceIds: z.array(z.string().max(300)).max(10).default([]),
    }).strict()).max(3),
}).strict();
export type RollupResult = z.infer<typeof RollupResultSchema>;
