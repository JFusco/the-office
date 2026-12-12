import type { LearningSubject, Lesson, LessonReference, LessonStage } from '../../../src/contracts/knowledge';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { retainLesson } from '../lesson-history';
import { lessonPurpose } from '../lesson-selection';
import { lessonCitation } from './citation';

export interface CheckedMethod {
    stage: string;
    purpose: LessonStage;
    when: string;
    statement: string;
    check: string;
}
export type CheckResult = Pick<ObservedAction, 'result' | 'reason'>;
type Observation = Pick<ObservedAction, 'subject' | 'eventId' | 'assignmentId' | 'resultSha256' | 'inputSha256' | 'source'> & CheckResult;

const same = (a: LearningSubject | undefined, b: LearningSubject) => a?.kind === b.kind && a.id === b.id;

/** Only deterministic checkers provide these words. Never approve a model's free-form detail or install a rule.
 * Proof identity excludes timing, claim, lesson revision and check outcome so replay cannot create new support. */
export function recordObservedAction(store: Store, method: CheckedMethod, fact: Observation): void {
    const knowledge = store.state.knowledge;
    if (!knowledge?.enabled || store.project.provider !== 'github') return;
    const project = 'github:' + store.project.repository.trim().toLowerCase().replace(/\.git$/, '');
    const { stage, purpose, when, statement, check } = method;
    const methodId = digest([stage, purpose, when, statement, check]);
    const id = digest([project, fact.subject, fact.assignmentId, fact.inputSha256, methodId]);
    if (knowledge.observedActions?.some(row => row.id === id)) return;
    const lessonId = 'checked-' + methodId;
    const at = store.clock.now().toISOString();
    const exact = (item: Lesson) => item.scope === 'project' && (!item.checkedStage || item.checkedStage === stage) &&
        item.statement === statement && item.when === when && item.check === check && !item.detail && !item.paths.length &&
        item.stages.length === 1 && item.stages[0] === purpose && !item.repositoryInstruction && !item.validUntil &&
        !item.implementationRef && ['hypothesis', 'guidance'].includes(item.tier);
    const ordinaryStageMatches = lessonPurpose(stage, store.project.provider) === purpose;
    const candidates = knowledge.lessons.filter(item => item.id === lessonId ||
        exact(item) && (item.checkedStage === stage || item.tier === 'hypothesis' || ordinaryStageMatches));
    const checked = candidates.filter(item => item.checkedStage === stage);
    const targets = checked.length ? checked : candidates;
    if (targets.length > 1 || candidates.some(item => !exact(item))) return;
    let [lesson] = targets;
    if (!lesson) {
        lesson = { id: lessonId, revision: 1, scope: 'project', kind: 'process', tier: 'hypothesis', status: 'active',
            checkedStage: stage, when, statement, check, stages: [purpose], detail: '', paths: [], evidence: [],
            sourceSubject: fact.subject, sourceRetrospectiveId: '', createdAt: at, updatedAt: at };
        knowledge.lessons.push(lesson);
    }
    const exposure = knowledge.exposures?.find(row => row.id === fact.assignmentId && row.dispatchedAt &&
        row.stage === stage && same(row.subject, fact.subject));
    const supplied = exposure?.selected.find(item => item.scope === 'project' && item.id === lesson.id);
    const exactRevision = (ref: LessonReference) => ref.revision === lesson.revision || knowledge.lessonHistory?.some(row =>
        row.id === ref.id && row.revision === ref.revision && exact(row));
    const citations = knowledge.outcomes?.find(row => row.assignmentId === fact.assignmentId && same(row.subject, fact.subject)
        && row.resultSha256 === fact.resultSha256 && row.eventId === fact.eventId)?.lessons ?? [];
    const citedRevisions = citations.filter(ref => ref.scope === 'project' && ref.id === lesson.id && exactRevision(ref));
    const served = exposure && knowledge.lookups?.find(row => row.id === exposure.id &&
        row.stage === stage && same(row.subject, fact.subject));
    const matchesLookup = (served?.records ?? []).filter(row => row.outcome === 'served' &&
        row.assignment === fact.assignmentId).flatMap(row => row.selected).flatMap(({ reference }) =>
        reference.kind === 'lesson' && reference.lesson?.scope === 'project' && reference.lesson.id === lesson.id
            ? [reference.lesson] : []);
    const resolved = citedRevisions.length === 1 ? citedRevisions[0] : supplied;
    if (!resolved && new Set(matchesLookup.map(ref => ref.revision)).size > 1) return;
    const reference: LessonReference = resolved ?? matchesLookup[0] ??
        { scope: 'project', id: lesson.id, revision: lesson.revision };
    if (!exactRevision(reference)) return;
    const matches = (ref: LessonReference) => lessonCitation(ref) === lessonCitation(reference);
    const offered = !!exposure && (exposure.selected.some(matches) || !!exposure.evidence?.some(item =>
        item.reference.kind === 'lesson' && item.reference.lesson && matches(item.reference.lesson)));
    const cited = citedRevisions.some(matches);
    const observations = knowledge.observedActions ??= [];
    observations.push({ ...fact, id, project, stage, at, lesson: reference, method: methodId, conditions: when,
        action: statement, check, offered, cited });
    if (reference.revision !== lesson.revision || lesson.status !== 'active' || fact.result === 'unknown') return;

    if (fact.result === 'contradicted' && ordinaryStageMatches) {
        for (const item of candidates) {
            if (item.checkedStage || item.tier !== 'guidance' || item.status !== 'active') continue;
            const exclusions = knowledge.stageExceptions ??= [];
            if (!exclusions.some(row => row.id === item.id && row.revision === item.revision && row.stage === stage))
                exclusions.push({ id: item.id, revision: item.revision, stage });
        }
        if (!lesson.checkedStage && lesson.tier === 'guidance') return;
    }

    // A contradiction suspends just this project method. Recovery needs a corrected method or operator review.
    const tier = fact.result === 'confirmed' ? 'guidance' : 'hypothesis';
    if (lesson.tier === tier || (tier === 'guidance' && observations.some(row => row.project === project &&
        row.method === methodId && row.result === 'contradicted'))) return;
    retainLesson(knowledge, lesson);
    lesson.checkedStage = stage;
    lesson.tier = tier;
    lesson.revision++;
    lesson.updatedAt = at;
}
