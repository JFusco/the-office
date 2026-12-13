import type { KnowledgeState, Lesson } from '../../src/contracts/knowledge';

/** Preserve the exact wording and evidence cited by past assignments before revising a local lesson. */
export function retainLesson(knowledge: KnowledgeState, lesson: Lesson): void {
    const history = knowledge.lessonHistory ??= [];
    if (!history.some(row => row.scope === lesson.scope && row.id === lesson.id && row.revision === lesson.revision))
        history.push(structuredClone(lesson));
}
