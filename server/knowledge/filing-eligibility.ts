import { filingGap } from '../../src/contracts/lesson-coverage';
import type { Lesson, KnowledgeState } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { learningDigest } from './digest';
import { instructionConflict } from './instruction-coverage';
import { appliesToProject } from './lesson-selection';
import { checkedProjectKey } from './lesson-for-project';
import { installedLesson } from './lesson-procedures';
import { methodSuspensions, suspendedApprovalAtStage } from './sharing/eligible';
import { methods } from './sharing/methods';

/** Use the same applicable guidance for the model and for invalidating its saved assessment. */
export function coverageGuidance(state: KnowledgeState, lesson: Lesson, recipient?: string) {
    const restrictions = (row: Lesson) => [...new Set([
        ...(state.stageExceptions ?? []).filter(item =>
            row.scope === 'project' && item.project === recipient && item.id === row.id && item.revision === row.revision).map(item => item.stage),
        ...methods.filter(method => (row.stages.includes('any') || row.stages.includes(method.purpose)) &&
            suspendedApprovalAtStage(state, row, method.stage, recipient)).map(method => method.stage),
    ])].sort();
    const guidance = [...state.lessons, ...(state.officeLessons ?? [])]
        .filter(row => row !== lesson && row.status === 'active' && row.tier !== 'hypothesis' && installedLesson(row) &&
            appliesToProject(state, row, recipient))
        .map(row => ({ scope: row.scope, revision: row.revision, statement: row.statement, when: row.when, check: row.check,
            stages: row.stages, paths: row.paths, only: row.checkedStage, excluded: restrictions(row), implementation: row.implementationRef }));
    return { guidance, excluded: restrictions(lesson), suspended: methodSuspensions(state) };
}

export function coverageInputs(state: KnowledgeState, lesson: Lesson, recipient?: string) {
    const { repositoryInstruction, assessment: _assessment, ...source } = lesson;
    return learningDigest([source, repositoryInstruction?.related, coverageGuidance(state, lesson, recipient)]);
}

export function approvedGap(store: Store, lesson: Lesson, id: unknown) {
    const review = filingGap(lesson, store.project, store.clock.now().getTime());
    if (!review || review.id !== id || review.inputs !== coverageInputs(store.state.knowledge!, lesson, checkedProjectKey(store.project)) ||
        !appliesToProject(store.state.knowledge, lesson, checkedProjectKey(store.project)) || instructionConflict(store, lesson))
        throw Error('Harper needs fresh evidence of an uncovered gap. Check coverage again before filing.');
    return review;
}

export function invalidateGap(store: Store, id: string, revision: number, reviewId: string | undefined) {
    const lesson = store.state.knowledge?.lessons.find(row => row.id === id);
    const review = lesson?.repositoryInstruction?.coverage;
    if (!reviewId || lesson?.revision !== revision || lesson.repositoryInstruction?.status !== 'proposed' ||
        review?.id !== reviewId || review.verdict !== 'gap') return;
    store.transition('lesson-coverage-stale', 'Existing work or repository evidence changed.', () => {
        lesson.repositoryInstruction!.coverage = { ...review, verdict: 'unknown', conclusion: 'Repository evidence changed. Check coverage again.' };
    }, 'knowledge');
}
