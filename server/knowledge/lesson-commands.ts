import { baselineLearning, currentTerminalCandidates } from './learning-maintenance';
import { visibleMaintenanceTriggerIds } from './maintenance-triggers';
import { closesPendingReview } from './record-trigger';
import { harperSource } from './review-material';
import { pendingTriggerIds } from './review-queue';
import { retainLesson } from './lesson-history';
import type { Store } from '../store/store';
import { visibleTicketTriggerIds, visibleTriggerIds } from './retrospective-triggers';

/** Retiring removes a lesson from future prompts. Idempotent; retired lessons are kept for history. */
export function retireLesson(store: Store, lessonId: unknown): void {
    if (typeof lessonId !== 'string' || !lessonId) throw new Error('Lesson ID is required');
    const lesson = store.state.knowledge?.lessons.find(item => item.id === lessonId);
    if (!lesson) throw new Error('Lesson not found in this project');
    if (lesson.status === 'retired') return;
    store.transition('lesson-retired', `Lesson retired: ${lesson.statement}`, () => {
        const now = store.clock.now().toISOString();
        retainLesson(store.state.knowledge!, lesson);
        Object.assign(lesson, { revision: lesson.revision + 1, status: 'retired', retiredAt: now, retiredBy: 'human', updatedAt: now });
    }, 'knowledge');
}

/** Pausing stops dispatch. Re-enabling skips work finished while off except terminals that close queued evidence. */
export function configureKnowledge(store: Store, input: unknown): void {
    const improvementsEnabled = (input as { improvementsEnabled?: unknown } | null)?.improvementsEnabled;
    if (improvementsEnabled !== undefined && typeof improvementsEnabled !== 'boolean') throw new Error('Invalid improvement setting');
    const enabled = (input as { enabled?: unknown } | null)?.enabled;
    if (typeof enabled !== 'boolean') throw new Error('Invalid knowledge setting');
    const knowledge = store.state.knowledge;
    if (!knowledge) throw new Error('Knowledge is unavailable for this project');
    if (knowledge.enabled === enabled && (improvementsEnabled === undefined || improvementsEnabled === knowledge.improvementGrant?.enabled)) return;
    store.transition('knowledge-configured', enabled ? 'Harper retrospectives turned on.' : 'Harper retrospectives turned off; queued retrospectives wait.', () => {
        if (enabled) {
            const pending = pendingTriggerIds(knowledge);
            for (const candidate of currentTerminalCandidates(store)) {
                const subject = { kind: candidate.subject, id: candidate.subjectId };
                if (closesPendingReview(store, subject, candidate.trigger) && !harperSource(store, subject, candidate.key)) pending.add(candidate.id);
            }
            const visible = [...visibleTriggerIds(store.state.coordination?.jobs || []), ...visibleTicketTriggerIds(store.state.tickets)];
            if (!knowledge.enabled) visible.push(...visibleMaintenanceTriggerIds(store.state.maintenance?.runs || []));
            knowledge.consumed = [...new Set([...knowledge.consumed, ...visible.filter(id => !pending.has(id))])];
        }
        baselineLearning(store);
        knowledge.enabled = enabled;
        if (typeof improvementsEnabled === 'boolean' && knowledge.improvementGrant) knowledge.improvementGrant.enabled = improvementsEnabled;
    }, 'knowledge');
}

/** Returns a retired lesson to prompts. A superseded lesson stays retired: its replacement is the current version,
 * and two versions are never both active. */
export function reactivateLesson(store: Store, lessonId: unknown): void {
    if (typeof lessonId !== 'string' || !lessonId) throw new Error('Lesson ID is required');
    const lesson = store.state.knowledge?.lessons.find(item => item.id === lessonId);
    if (!lesson) throw new Error('Lesson not found in this project');
    if (lesson.status === 'active') return;
    if (lesson.supersededBy) throw new Error('A superseded lesson cannot be reactivated; retire or edit its replacement instead');
    store.transition('lesson-reactivated', `Lesson reactivated: ${lesson.statement}`, () => {
        const now = store.clock.now().toISOString();
        retainLesson(store.state.knowledge!, lesson);
        Object.assign(lesson, { revision: lesson.revision + 1, status: 'active', reactivatedAt: now, updatedAt: now, retiredAt: undefined, retiredBy: undefined });
    }, 'knowledge');
}

/** Joe declines Harper's AGENTS.md suggestion; the lesson itself stays active. */
export function declineLessonIssue(store: Store, lessonId: unknown): void {
    if (typeof lessonId !== 'string' || !lessonId) throw new Error('Lesson ID is required');
    const lesson = store.state.knowledge?.lessons.find(item => item.id === lessonId);
    if (!lesson?.repositoryInstruction) throw new Error('No AGENTS.md suggestion for this lesson');
    if (lesson.repositoryInstruction.status !== 'proposed') return;
    store.transition('lesson-issue-declined', `AGENTS.md suggestion declined: ${lesson.statement}`, () => {
        lesson.repositoryInstruction!.status = 'declined';
    }, 'knowledge');
}
