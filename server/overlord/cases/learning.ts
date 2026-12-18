import type { LearningSubject, LessonReference } from '../../../src/contracts/knowledge';
import type { OverlordLesson } from '../../../src/contracts/overlord-cases';
import { visibleHeldLesson } from '../../knowledge/knowledge-snapshot';
import { checkedProjectKey } from '../../knowledge/lesson-for-project';
import { sameSubject } from '../../knowledge/review-queue';
import type { Store } from '../../store/store';
import type { Entry } from '../investigation/journal';
import { publicText } from './replay';

/** The original work, never the most recent assignment sharing a ticket key. */
export function caseSubject(entry: Entry, store?: Store): LearningSubject | undefined {
    const { kind, id } = entry.work;
    if (kind === 'delivery') {
        if (id.startsWith('ticket:')) return entry.ticketRunId ? { kind: 'ticket', id: entry.ticketRunId } : undefined;
        return { kind: 'job', id };
    }
    if (kind === 'outbox' && store) {
        const message = store.state.messages.find(m => (!m.contextProject || m.contextProject === store.project.id) &&
            (id === 'message:' + m.id || id === 'question:' + m.id));
        if (message) return { kind: 'message', id: message.id };
        const job = store.state.coordination?.jobs?.find(j => id === 'candidate-cleanup:' + j.id);
        if (job) return { kind: 'job', id: job.id };
    }
    if (kind === 'conversation') return { kind: 'message', id };
    if (kind === 'maintenance' || kind === 'feature' || kind === 'investigation' || kind === 'recovery') return { kind, id };
    if (kind === 'improvement') return { kind: 'orchestration', id };
}

/** A dispatched assignment establishes exposure only. It cannot establish that a lesson helped. */
export function caseLearning(store: Store, entry: Entry) {
    const knowledge = store.state.knowledge, subject = caseSubject(entry, store);
    const lessons: OverlordLesson[] = [];
    if (!knowledge || !subject) return { retrospective: '', lessons };
    const reviews = knowledge.retrospectives.filter(r => sameSubject(r, subject));
    const recipient = checkedProjectKey(store.project);
    for (const lesson of knowledge.lessons) {
        if (lesson.scope !== 'project' || !visibleHeldLesson(knowledge, lesson, recipient) ||
            !reviews.some(r => r.lessonIds.includes(lesson.id) && r.id === lesson.sourceRetrospectiveId)) continue;
        const exact = (ref: LessonReference) => ref.scope === lesson.scope && ref.id === lesson.id && ref.revision === lesson.revision;
        const exposures = knowledge.exposures?.filter(row => row.dispatchedAt && row.project === recipient && row.selected.some(exact)) ?? [];
        const later = knowledge.observedActions?.slice().reverse().find(row => row.project === recipient && row.offered && exact(row.lesson) &&
            (row.subject.kind !== subject.kind || row.subject.id !== subject.id) &&
            exposures.some(x => x.id === row.assignmentId && x.dispatchedAt! > entry.at && x.dispatchedAt! <= row.at));
        lessons.push({ id: lesson.id, statement: publicText(lesson.statement), check: publicText(lesson.check), status: lesson.status,
            delivered: exposures.length > 0, application: later?.result ?? 'unknown' });
    }
    return { retrospective: publicText(reviews.at(-1)?.summary), lessons };
}
