import type { KnowledgeState, Lesson } from '../../src/contracts/knowledge';
import { groupRecords, lessonKey } from '../../src/knowledge/lesson-groups';
import { appliesAtStage, appliesToProject, lessonPurpose } from './lesson-selection';
import { visibleLesson } from './reviewed-groups';

/** Put the highest priority items last because both packet size checks trim from the beginning. */
export function retrospectiveLessons(knowledge: KnowledgeState | undefined, provider: string, stages: string[], limit: number, project?: string) {
    const requested = [...new Set(stages)].map(stage => {
        const purpose = lessonPurpose(stage, provider);
        const exact = provider === 'github' && !stage.startsWith('github-') && purpose &&
            lessonPurpose('github-' + stage, provider) === purpose ? 'github-' + stage : stage;
        return { exact, purpose };
    });
    const active = [...(knowledge?.lessons ?? []), ...(knowledge?.officeLessons ?? [])].flatMap(lesson => {
        if (lesson.status !== 'active' || !appliesToProject(knowledge, lesson, project)) return [];
        const matching = requested.filter(({ exact, purpose }) => lesson.stages.includes('any') ||
            lesson.stages.some(stage => stage === purpose) ||
            (exact === 'source-review' && lesson.checkedStage === exact && lesson.stages.includes('maintenance')));
        // Pair purpose and exceptions on the same stage. Unrelated local lessons can still fill spare space.
        const allowed = ({ exact }: { exact: string }) => appliesAtStage(knowledge, lesson, exact, project);
        const relevant = requested.length ? matching.some(allowed) : !lesson.checkedStage && lesson.stages.includes('any');
        const fallback = !lesson.checkedStage && !matching.length && (!requested.length || requested.some(allowed));
        return relevant || fallback ? [{ lesson: visibleLesson(lesson), relevant }] : [];
    }).sort((a, b) => Number(b.relevant) - Number(a.relevant) ||
        b.lesson.updatedAt.localeCompare(a.lesson.updatedAt) || a.lesson.id.localeCompare(b.lesson.id));
    const distinct = groupRecords(active, row => lessonKey(row.lesson)).map(group => group[0]);
    const local = distinct.filter(({ lesson }) => lesson.scope === 'project');
    const shared = distinct.filter(({ lesson, relevant }) => lesson.scope === 'office' && relevant).map(({ lesson }) => lesson);
    // Keep a place for each kind of advice before filling the remaining slots by relevance.
    const applicable = local.filter(row => row.relevant).map(({ lesson }) => lesson);
    const first = [applicable.find(lesson => lesson.tier === 'hypothesis'), applicable.find(lesson => lesson.tier !== 'hypothesis'), shared[0]];
    const ordered = [...new Set([...first, ...applicable, ...shared, ...local.map(({ lesson }) => lesson)])].filter((item): item is Lesson => !!item);
    const activeLessons = ordered.slice(0, limit).reverse().map(({ scope, tier, revision, id, when, statement, check, stages, checkedStage }) =>
        ({ scope, tier, revision, id, when, statement, check, stages, ...(checkedStage ? { checkedStage } : {}) }));
    return { activeLessons, omitted: active.length - activeLessons.length, reserved: first.filter(Boolean).length };
}
