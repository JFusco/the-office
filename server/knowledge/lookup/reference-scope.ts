import { checkedProjectKey } from '../lesson-for-project';
import { appliesAtStage } from '../lesson-selection';
import { visibleHeldLesson } from '../knowledge-snapshot';
import type { KnowledgeReference } from '../../../src/contracts/knowledge-retrieval';
import type { KnowledgeContext } from '../context';

/** A retained copy is delivered only for a pinned Brain revision or a lesson the project still holds. */
export function referenceVisible(context: KnowledgeContext, project: string, reference: KnowledgeReference, stage?: string): boolean {
    if (reference.kind === 'brain') return !!reference.snapshot && /^[a-f0-9]{40}$/.test(reference.snapshot);
    const store = context.stores.get(project), knowledge = store?.state.knowledge, identity = reference.lesson;
    return !!identity && !!store && !!knowledge && [...knowledge.lessons, ...(knowledge.officeLessons || [])].some(lesson =>
        lesson.id === identity.id && lesson.scope === identity.scope && (stage === undefined
            ? visibleHeldLesson(knowledge, lesson, checkedProjectKey(store.project)) :
            (lesson.revision === identity.revision && lesson.status === 'active' && lesson.tier !== 'hypothesis' &&
                appliesAtStage(knowledge, lesson, stage, checkedProjectKey(store.project)))));
}
