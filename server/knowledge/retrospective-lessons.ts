import type { KnowledgeState, Lesson } from '../../src/contracts/knowledge';
import { groupRecords, lessonKey } from '../../src/knowledge/lesson-groups';
import { appliesAtStage, lessonPurpose } from './lesson-selection';
import { visibleLesson } from './reviewed-groups';

/** Put the highest priority items last because both packet size checks trim from the beginning. */
export function retrospectiveLessons(knowledge: KnowledgeState | undefined, provider: string, stages: string[], limit: number) {
    const purposes = new Set(stages.map(stage => lessonPurpose(stage, provider)));
    const exact = stages.map(stage => provider === 'github' && !stage.startsWith('github-') &&
        lessonPurpose('github-' + stage, provider) ? 'github-' + stage : stage);
    const relevant = (lesson: Lesson) => lesson.stages.some(stage => stage === 'any' || purposes.has(stage));
    const active = [...(knowledge?.lessons ?? []), ...(knowledge?.officeLessons ?? [])]
        .filter(lesson => lesson.status === 'active' && (exact.length ?
            exact.some(stage => appliesAtStage(knowledge, lesson, stage)) : !lesson.checkedStage))
        .map(lesson => visibleLesson(lesson))
        .sort((a, b) => Number(relevant(b)) - Number(relevant(a)) || b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
    const distinct = groupRecords(active, lessonKey).map(group => group[0]);
    const local = distinct.filter(lesson => lesson.scope === 'project');
    const shared = distinct.filter(lesson => lesson.scope === 'office' && relevant(lesson));
    // Keep a place for each kind of advice before filling the remaining slots by relevance.
    const applicable = local.filter(relevant);
    const first = [applicable.find(lesson => lesson.tier === 'hypothesis'), applicable.find(lesson => lesson.tier !== 'hypothesis'), shared[0]];
    const ordered = [...new Set([...first, ...applicable, ...shared, ...local])].filter((item): item is Lesson => !!item);
    const activeLessons = ordered.slice(0, limit).reverse().map(({ scope, tier, revision, id, when, statement, check, stages, checkedStage }) =>
        ({ scope, tier, revision, id, when, statement, check, stages, ...(checkedStage ? { checkedStage } : {}) }));
    return { activeLessons, omitted: active.length - activeLessons.length, reserved: first.filter(Boolean).length };
}
