import { reviewWindow } from '../../../src/contracts/lesson-coverage';
import { LESSON_DIGEST } from '../../../src/conversations/lesson-digest';
import { attemptedFiling } from '../../knowledge/attempted-filing';
import { recheckLessonCoverage } from '../../knowledge/scheduled-lesson-coverage';
import type { Store } from '../../store/store';
import { actionContext } from './outbox-evidence';
import type { Lead } from './sources';

/** Only the current digest may request another local review. Leave every filing decision to its owner. */
export function lessonRecheck(store: Store, lead: Lead) {
    const { state, project } = store;
    if (lead.work.kind !== 'outbox' || lead.work.id !== LESSON_DIGEST || lead.key || lead.owner === 'owned' ||
        project.provider !== 'github' || !state.knowledge?.enabled || !lead.actionBinding?.decisions?.length ||
        actionContext(store, LESSON_DIGEST, lead.actionBinding)?.status !== 'open') return;
    const due = new Set(lead.actionBinding.decisions);
    const targets = state.knowledge.lessons.flatMap(lesson => {
        const { id, revision, repositoryInstruction: instruction } = lesson, review = instruction?.coverage;
        if (!due.has('lesson-issue:' + id) || lesson.scope !== 'project' || lesson.status !== 'active' ||
            instruction?.status !== 'proposed' || !review?.id || review.revision !== revision ||
            review.project !== project.id || review.repository !== project.repository || review.target !== project.target ||
            !(review.verdict === 'unknown' || review.verdict === 'gap' &&
                store.clock.now().getTime() - Date.parse(review.checkedAt) >= reviewWindow) ||
            attemptedFiling(store, id) || state.coordination?.requests?.some(r => r.action === 'file-lesson-issue' &&
                r.head === id && ['queued','working'].includes(r.status))) return [];
        return [{ id, revision, review }];
    });
    if (targets.length) return targets;
}

export function requestLessonRecheck(store: Store, targets: NonNullable<ReturnType<typeof lessonRecheck>>) {
    store.transaction(() => {
        for (const target of targets) recheckLessonCoverage(store, target.id, target.revision, target.review.id);
    });
}
