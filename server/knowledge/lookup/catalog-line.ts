import { lessonRank } from '../lesson-rank';
import { groupRecords, lessonKey } from '../../../src/knowledge/lesson-groups';
import { visibleLesson } from '../reviewed-groups';
import { installedLesson } from '../lesson-procedures';
import type { KnowledgeState } from '../../../src/shared';
import { appliesAtStage, lessonPurpose, type LessonSelection } from '../lesson-selection';

const SHOWN = 4, LENGTH = 90;
/** One line naming knowledge that exists but was not supplied, so a worker knows what a lookup can return. */
export function catalogLine(knowledge: KnowledgeState | undefined, supplied: Pick<LessonSelection, 'selected'>, stage?: string, project?: string, hints: import('../brain/assignment-query').AssignmentHints = {}, provider = 'github'): string {
    const bucket = lessonPurpose(stage,provider);
    const given = new Set(supplied.selected.map(ref => `${ref.scope}:${ref.id}`));
    const available = [...(knowledge?.lessons || []), ...(knowledge?.officeLessons || [])]
        .filter(lesson => lesson.status === 'active' && lesson.tier !== 'hypothesis' && installedLesson(lesson) &&
            appliesAtStage(knowledge, lesson, stage, project));
    if (hints.paths?.length || hints.topic?.trim())
        available.sort(lessonRank(hints, l => bucket && bucket !== 'general' && l.stages.includes(bucket) ? 1 : 0).compare);
    const others = groupRecords(available, lesson => lessonKey(visibleLesson(lesson)))
        .filter(group => !group.some(lesson => given.has(`${lesson.scope}:${lesson.id}`)))
        .map(group => group[0]);
    const topics = others.slice(0,SHOWN).map(lesson => (lesson.when || lesson.statement).slice(0, LENGTH));
    return `ALSO AVAILABLE BY LOOKUP: Brain technology notes (frameworks and CMS platforms)${others.length ? `, and ${others.length} more ${others.length === 1 ? 'lesson' : 'lessons'}, for example: ${topics.join(' | ')}` : ''}.`;
}
