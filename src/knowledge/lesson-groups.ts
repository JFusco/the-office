import type { Lesson, LessonReference } from '../contracts/knowledge';

/** An exact instruction, including the conditions under which it applies. Keep case and punctuation in commands. */
export function lessonIdentity(lesson: Lesson): string {
    return JSON.stringify([
        lesson.scope, lesson.originProjectId, lesson.tier, lesson.kind, lesson.implementationRef,
        [...lesson.paths].sort(), [...lesson.stages].sort(), lesson.validUntil,
        lesson.when, lesson.statement, lesson.check, lesson.detail,
        // Keep existing reviewed digests stable when there is no additional stage restriction.
        ...(lesson.checkedStage ? [lesson.checkedStage] : []),
        ...(lesson.checkedProject ? [lesson.checkedProject] : []),
        ...(lesson.checkedMethod ? [lesson.checkedMethod.family, lesson.checkedMethod.version] : []),
    ]);
}

/** The server can add a reviewed grouping to a read-only projection. Original records remain individually addressable. */
export type VisibleLesson = Lesson & { reviewedGroup?: string };
export const lessonKey = (lesson: VisibleLesson) => lesson.reviewedGroup
    ? JSON.stringify([lesson.scope, lesson.originProjectId, lesson.tier, lesson.kind, lesson.validUntil, [...lesson.paths].sort(), lesson.reviewedGroup, lesson.checkedStage, ...(lesson.checkedProject ? [lesson.checkedProject] : [])])
    : lessonIdentity(lesson);

/** Expand only from the current project's filtered snapshot, and only while the hit still identifies the same revision. */
export function matchingSources(lessons: Lesson[], reference: LessonReference) {
    const active = lessons.filter(item => item.scope === reference.scope && item.status === 'active' && item.tier !== 'hypothesis');
    const hit = active.find(item => item.id === reference.id && item.revision === reference.revision);
    if (!hit) return [];
    const key = lessonKey(hit);
    const peers = active.filter(item => item.id !== hit.id && lessonKey(item) === key);
    return peers.length ? [hit, ...peers] : [];
}

/** Preserve the caller's ranking and every source record. */
export function groupRecords<T>(records: readonly T[], key: (record: T) => string): T[][] {
    const groups = new Map<string, T[]>();
    for (const record of records) {
        const id = key(record), group = groups.get(id);
        if (group) group.push(record);
        else groups.set(id, [record]);
    }
    return [...groups.values()];
}

export type Group<T> = T & { related: T[] };

export function summarize<T>(groups: T[][]): Group<T>[] {
    return groups.map(([first, ...related]) => ({ ...first, related }));
}
