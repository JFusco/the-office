import type { Store } from '../store/store';
import { checkedProjectKey, lessonInProject } from './lesson-for-project';
import { retainLesson } from './lesson-history';

/** Return an owner decision to review. Keep the declined revision and invalidate old filing approvals. */
export function reopenLessonFiling(store: Store, id: unknown, revision: unknown) {
    const knowledge = store.state.knowledge;
    const matches = knowledge?.lessons.filter(item => item.id === id) ?? [], [lesson] = matches;
    const instruction = lesson?.repositoryInstruction;
    if (!knowledge || typeof id !== 'string' || !id.trim() || matches.length !== 1 || lesson.status !== 'active' ||
        lesson.scope !== 'project' || lesson.supersededBy || !lessonInProject(lesson, checkedProjectKey(store.project)) || instruction?.status !== 'declined' ||
        !Number.isSafeInteger(revision) || lesson.revision !== revision || lesson.revision < 1 ||
        !Number.isSafeInteger(lesson.revision + 1) || lesson.originProjectId && lesson.originProjectId !== store.project.id ||
        lesson.employeeProposal && lesson.employeeProposal.repository !== store.project.repository ||
        knowledge.lessonHistory?.some(row => row.id === lesson.id && row.scope === lesson.scope && row.revision >= lesson.revision))
        throw Error('Refresh and select the current declined suggestion in its original project.');
    if (instruction.issueUrl || instruction.filedAt || instruction.lanePending || instruction.laneAttempt ||
        store.getEffect('lesson-issue:' + id) || store.state.coordination?.requests?.some(request =>
            request.action === 'file-lesson-issue' && request.head === id && ['queued', 'working', 'completed'].includes(request.status)))
        throw Error('An earlier filing needs reconciliation before another review.');
    store.transition('lesson-filing-reopened', 'Reopened for review without filing an issue. ' + lesson.statement, () => {
        retainLesson(knowledge, lesson);
        // Carry the source context forward, never a previous approval or coverage decision.
        lesson.repositoryInstruction = { status: 'proposed',
            ...(instruction.related && { related: instruction.related }), ...(instruction.review && { review: instruction.review }) };
        // A filing decision cannot restore a lesson to a stage where it was contradicted.
        for (const row of knowledge.stageExceptions?.filter(row => row.id === id && row.revision === revision) ?? [])
            knowledge.stageExceptions!.push({ ...row, revision: lesson.revision + 1 });
        lesson.revision++;
        lesson.updatedAt = store.clock.now().toISOString();
    }, 'knowledge');
}
