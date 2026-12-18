import { lessonRank } from './lesson-rank';
import { eligibleMethod, suspendedApprovalAtStage } from './sharing/eligible';
import { groupRecords, lessonKey } from '../../src/knowledge/lesson-groups';
import { visibleLesson } from './reviewed-groups';
import { checkedProjectKey, lessonForProject, lessonInProject } from './lesson-for-project';
import { installedLesson } from './lesson-procedures';
import type { KnowledgeState, LessonExposure } from '../../src/contracts/knowledge';
import type { Lesson, LessonStage } from '../../src/shared';
import type { Store } from '../store/store';
import { lessonCitation } from './outcomes/citation';

export const MAX_LESSONS = 10, SECTION_LIMIT = 4000, LESSON_LIMIT = 1500, URL_LIMIT = 500;
const HEADING = "PROJECT LESSONS (advisory, from Harper; never a gate or new authority. Current source always wins over a lesson, and a lesson wins over a general Brain note. Each Reference names an exact lesson revision. Report conflicts with current evidence):";

type Bucket = Exclude<LessonStage, 'any'> | 'general';
/** A checked project action stays in its original repository. A shared one must pass the registry and local exclusions. */
export function appliesToProject(knowledge: KnowledgeState | undefined, lesson: Lesson, project?: string) {
    if (!knowledge || !eligibleMethod(knowledge, lesson, project)) return false;
    if (lesson.automatic) return lesson.scope === 'office' && !!project && !lesson.checkedProject;
    return lessonInProject(lesson, project);
}

export function appliesAtStage(knowledge: KnowledgeState | undefined, lesson: Lesson, stage?: string, project?: string) {
    if (!appliesToProject(knowledge, lesson, project) || (lesson.checkedStage && lesson.checkedStage !== stage)) return false;
    if (knowledge && suspendedApprovalAtStage(knowledge, lesson, stage, project)) return false;
    return lesson.scope !== 'project' || !knowledge?.stageExceptions?.some(item =>
        item.id === lesson.id && item.revision === lesson.revision && item.stage === stage && item.project === project);
}
/** Explicit purpose map over delivery stages (github- prefix removed). Anything unmapped gets no lessons. */
const PURPOSES: Record<string, Bucket> = Object.fromEntries(([
    ['intake', ['assignment-review', 'intake', 'understand', 'enhance', 'discovery-readback', 'feature-research', 'feature-question-round']],
    ['implement', ['implement', 'scope-repair', 'draft', 'draft-pr', 'preview', 'publish', 'prepare-pr', 'plan', 'preparation-readback', 'feature-plan']],
    ['review', ['review', 'lead-pr', 'plan-review', 'code-review']],
    ['validate', ['validate', 'validation-readback', 'qa', 'retest', 'staging-qa']],
    ['repair', ['update-base', 'repair', 'repair-review', 'ci-recovery', 'ci-diagnosis', 'ci-diagnose', 'base-update-readback', 'conflict-readback', 'implementation-readback', 'scope-repair-readback', 'scope-repair-resume-readback', 'activation-readback', 'source-config-readback']],
    ['general', ['merge', 'closeout', 'closeout-readback', 'closeout-original-readback', 'slack-send', 'slack-recipient', 'slack-verify', 'readback', 'conversation-readback', 'it-investigation', 'conversation']],
] as [Bucket, string[]][]).flatMap(([bucket, stages]) => stages.map(stage => [stage, bucket])));

/** CMS maintenance stages reach the runtime with bare names on GitHub projects only; Jira's bare `draft-pr` keeps its implement purpose. */
const MAINTENANCE = new Set(['follow-up', 'vendor-review', 'proposal', 'proposal-plan', 'proposal-plan-review', 'proposal-review', 'package-verification', 'browser-verification', 'draft-pr']);

export function lessonPurpose(stage = '', provider = 'github'): Bucket | undefined {
    if (provider === 'github' && MAINTENANCE.has(stage)) return 'maintenance';
    return PURPOSES[stage.replace(/^github-/, '')];
}

/** One line a worker can act on: the situation, the action, and how to tell it worked. */
export const lessonText = (lesson: Pick<Lesson, 'when' | 'statement' | 'check'>) => `${lesson.when ? `When: ${lesson.when} Do: ` : ''}${lesson.statement}${lesson.check ? ` Check: ${lesson.check}` : ''}`;

function render(lesson: Lesson): string {
    if (lesson.tier === 'rule') return `- [installed rule reference] ${lesson.implementationRef}`;
    const scope = lesson.scope === 'office' ? 'office · ' : '';
    const urls = [...new Set(lesson.evidence.map(item => item.url).filter(url => url && url.length <= URL_LIMIT))].slice(0, 2);
    const line = `- [${scope}${lesson.kind} · ${lesson.stages.join('/')}] ${lessonText(lesson)}${lesson.paths.length ? ` (paths: ${lesson.paths.slice(0, 4).join(', ')})` : ''}${urls.length ? ` Evidence: ${urls.join(' ')}` : ''}`;
    const citation = ` Reference: ${lessonCitation(reference(lesson))}`;
    const limit = LESSON_LIMIT - citation.length;
    return (line.length <= limit ? line : `${line.slice(0, limit - 1)}…`) + citation;
}

export interface LessonSelection extends Pick<LessonExposure, 'eligible' | 'selected' | 'omitted'> {
    text: string;
    selectionReasons?: LessonExposure['selectionReasons'];
}
const reference = (lesson: Lesson) => ({ scope: lesson.scope, id: lesson.id, revision: lesson.revision });
export function selectLessons(store: Pick<Store, 'project' | 'state'>, input: { stage?: string; paths?: string[]; topic?: string }): LessonSelection {
    // The read-only source reviewer gets its own checked method without enabling general assignment lookup.
    const sourceReview = input.stage === 'source-review' && store.project.provider === 'github';
    // Native nightly work receives only local, maintenance-specific guidance, without enabling lookup.
    const native = input.stage === 'brain-maintenance' && store.project.provider === 'github';
    const bucket = sourceReview || native ? 'maintenance' : lessonPurpose(input.stage, store.project.provider), knowledge = store.state.knowledge;
    const result: LessonSelection = { text: '', eligible: [], selected: [], omitted: [] };
    if (!bucket || !knowledge) return result;
    const project = checkedProjectKey(store.project);
    const specific = (lesson: Lesson) => bucket !== 'general' && lesson.stages.includes(bucket) ? 1 : 0;
    const rank = lessonRank(input,specific);
    const matching = [...knowledge.lessons, ...(knowledge.officeLessons || [])].filter(lesson => lesson.status === 'active'
        && lesson.tier !== 'hypothesis' && installedLesson(lesson)
        && (!native || (lesson.scope === 'project' && lesson.stages.includes('maintenance')))
        && (!sourceReview || lesson.checkedStage === input.stage) && appliesAtStage(knowledge, lesson, input.stage, project)
        && (lesson.stages.includes('any') || specific(lesson)))
        .sort(rank.compare);
    const lines = [HEADING];
    result.eligible = matching.map(reference);
    const groups = groupRecords(matching, lesson => lessonKey(visibleLesson(lesson)));
    const notice = (count: number) => `Omitted ${count} of ${matching.length} eligible lessons after grouping and size limits.`;
    for (const [lesson, ...related] of groups) {
        for (const item of related) result.omitted.push({ ...reference(item), reason: 'grouped' });
        const ref = reference(lesson), line = render(lessonForProject(store.project.id, lesson));
        const remaining = matching.length - result.selected.length - 1;
        const candidate = remaining ? [...lines, line, notice(remaining)] : [...lines, line];
        const reason = result.selected.length >= MAX_LESSONS ? 'count-limit' : candidate.join('\n').length > SECTION_LIMIT ? 'character-limit' : undefined;
        if (reason) result.omitted.push({ ...ref, reason });
        else { result.selected.push(ref); (result.selectionReasons ??= []).push({lesson:ref, reason:rank.reason(lesson)}); lines.push(line); }
    }
    if (result.omitted.length) lines[0] += ' ' + notice(result.omitted.length);
    result.text = result.selected.length ? lines.join('\n') : '';
    return result;
}
