import { observeChecks } from './validation-checks';
import type { LessonReference, LearningSubject } from '../../../src/contracts/knowledge';
import type { KnowledgeReference } from '../../../src/contracts/knowledge-retrieval';
import type { KnowledgeCitation } from '../../../src/contracts/knowledge-outcomes';
import type { Store } from '../../store/store';
import { digest } from '../digest';
import { knowledgeCitation, lessonCitation } from './citation';
import type { WorkerKnowledgeResult } from './worker-result';
import { observeComparisonInputs } from './comparison-inputs';
import { rememberWikiRepair } from '../sharing/wiki-observation';

const sameSubject = (left: LearningSubject | undefined, right: LearningSubject) => left?.kind === right.kind && left.id === right.id;

/** Called only after domain acceptance. One accepted result per assignment, including on replay. */
export function recordAcceptedKnowledge(store: Store, subject: LearningSubject, stage: string, eventId: string,
    value: unknown, native?: WorkerKnowledgeResult): void {
    recordCitations(store, subject, stage, eventId, value, native);
    if (stage === 'validate') observeChecks(store, subject, eventId, value);
    if (stage === 'implement') observeComparisonInputs(store, subject, eventId, value);
    if (stage === 'update-base' && subject.kind === 'job') rememberWikiRepair(store, subject.id, eventId, value);
}

function recordCitations(store: Store, subject: LearningSubject, stage: string, eventId: string,
    value: unknown, native?: WorkerKnowledgeResult): void {
    const knowledge = store.state.knowledge;
    if (!knowledge || !native || native.stage !== stage || !sameSubject(native.subject, subject)
        || !value || typeof value !== 'object' || !('outcome' in value) || value.outcome !== 'passed') return;
    if (knowledge.outcomes?.some(row => row.assignmentId === native.assignmentId)) return;

    const workerStage = subject.kind === 'job' ? `github-${stage}` : stage;
    const exposure = knowledge.exposures?.find(row => row.id === native.assignmentId);
    if (!exposure?.dispatchedAt || exposure.stage !== workerStage || !sameSubject(exposure.subject, subject)) return;
    const lookup = knowledge.lookups?.find(row => row.id === exposure.id && row.stage === workerStage && sameSubject(row.subject, subject));
    const retrieved = (lookup?.records || []).filter(row => row.assignment === exposure.id && row.outcome === 'served');
    const excerpts = [...(exposure.evidence || []), ...retrieved.flatMap(row => row.selected)];

    const lessonsById = new Map(exposure.selected.map(ref => [lessonCitation(ref), ref]));
    const evidenceById = new Map<string, KnowledgeReference>();
    for (const { reference } of excerpts) {
        const id = knowledgeCitation(reference);
        if (reference.kind === 'lesson' && reference.lesson) lessonsById.set(id, reference.lesson);
        if (reference.kind === 'brain') evidenceById.set(id, reference);
    }

    const citations = new Map<string, KnowledgeCitation>();
    const lessons: LessonReference[] = [], evidence: KnowledgeReference[] = [];
    for (const { reference, reason } of native.citations) {
        if (citations.has(reference) || !reason.trim()) continue;
        const lesson = lessonsById.get(reference), note = evidenceById.get(reference);
        if (!lesson && !note) continue;
        if (lesson) lessons.push(lesson);
        if (note) evidence.push(note);
        citations.set(reference, { reference, reason: reason.trim() });
    }
    if (!citations.size) return;
    (knowledge.outcomes ??= []).push({
        id: `knowledge-outcome:${digest(exposure.id)}`, eventId, assignmentId: exposure.id, subject, stage,
        at: store.clock.now().toISOString(), resultSha256: native.resultSha256, lessons, evidence, citations: [...citations.values()],
    });
}
