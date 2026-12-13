import type { KnowledgeState, LearningSubject, Lesson, LessonReference, LessonStage } from '../../../src/contracts/knowledge';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';
import type { KnowledgeReference } from '../../../src/contracts/knowledge-retrieval';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { checkedProjectKey, lessonInProject } from '../lesson-for-project';
import { retainLesson } from '../lesson-history';
import { lessonPurpose } from '../lesson-selection';
import { deliveryMethods, matchesInstruction, ordinaryApproval } from '../sharing/methods';
import { lessonCitation } from './citation';

export interface CheckedMethod {
    registered?: { family: string; version: string };
    stage: string;
    purpose: LessonStage;
    when: string;
    statement: string;
    check: string;
}
export type CheckResult = Pick<ObservedAction, 'result' | 'reason'>;
type Assignment = Pick<ObservedAction, 'subject' | 'eventId' | 'assignmentId' | 'resultSha256'>;
type Corroboration = NonNullable<ObservedAction['corroboration']>;
type CheckedInput = Pick<ObservedAction, 'inputSha256'> & CheckResult &
    ({ source: string; corroboration?: never; delivery?: ObservedAction['delivery'] } | { source?: never; corroboration: Corroboration });

export const methodKey = ({ stage, purpose, when, statement, check, registered }: CheckedMethod) =>
    digest([stage, purpose, when, statement, check, ...(registered ? [registered.family, registered.version] : [])]);

/** Resolve the local revision first. Replaying the same inputs cannot bind them to a revised decision. */
export const corroborationSource = (inputSha256: string, proof: Corroboration, resultSha256: string, lesson: LessonReference) =>
    'workflow:' + digest([inputSha256, proof.family, proof.version, proof.repository,
        proof.workflowId, proof.workflow, proof.attempt, proof.head, proof.change, proof.failure,
        resultSha256, lesson.scope, lesson.id, lesson.revision]);

// A new worker or job does not make the same immutable inputs or provider run independent evidence.
const proofKeys = (input: Pick<ObservedAction, 'inputSha256' | 'corroboration'>) => input.corroboration ?
    ['input:' + input.inputSha256, 'head:' + input.corroboration.head, 'run:' + input.corroboration.workflow] : [];

const same = (a: LearningSubject | undefined, b: LearningSubject) => a?.kind === b.kind && a.id === b.id;
const distinctRefs = (refs: LessonReference[]) => [...new Map(refs.map(ref => [lessonCitation(ref), ref])).values()];

export function recordObservedAction(store: Store, method: CheckedMethod, fact: Assignment & CheckedInput): void {
    const { subject, eventId, assignmentId, resultSha256, ...input } = fact;
    recordObservedActions(store, method, { subject, eventId, assignmentId, resultSha256 }, [input]);
}

/** Bind every input from this assignment to the method revision before curating it once. */
export function recordObservedActions(store: Store, method: CheckedMethod, assignment: Assignment, inputs: CheckedInput[]): void {
    const knowledge = store.state.knowledge, project = checkedProjectKey(store.project);
    if (!knowledge?.enabled || !project || !inputs.length) return;
    const { stage, purpose, when, statement, check } = method;
    const { subject, assignmentId, eventId, resultSha256 } = assignment;
    const methodId = methodKey(method);
    const issued = knowledge.exposures?.find(row => row.id === assignmentId);
    if (issued?.project && issued.project !== project) return;
    if (knowledge.observedActions?.some(row => row.assignmentId === assignmentId && same(row.subject, subject) &&
        row.project !== project)) return;

    // Timing, event ID, lesson revision and check outcome do not create a new observation on replay.
    const seen = new Set(knowledge.observedActions?.map(row => row.id));
    if (method.registered) for (const row of knowledge.observedActions ?? []) {
        if (row.project === project && row.method === methodId) for (const key of proofKeys(row)) seen.add(key);
    }
    const fresh = inputs.flatMap(input => {
        const id = digest([project, subject, assignmentId, input.inputSha256, methodId]);
        const keys = proofKeys(input);
        const deferred = 'delivery' in input && !!input.delivery && deliveryMethods.includes(method as typeof deliveryMethods[number]);
        if (deferred ? seen.has(id) : !!input.corroboration !== !!method.registered || seen.has(id) || keys.some(key => seen.has(key))) return [];
        for (const key of keys) seen.add(key);
        seen.add(id);
        return [{ ...input, id }];
    });
    if (!fresh.length) return;

    const ordinaryStageMatches = lessonPurpose(stage, store.project.provider) === purpose;
    const exact = (item: Lesson) => item.scope === 'project' && lessonInProject(item, project) &&
        (item.checkedStage === stage || !item.checkedStage && !method.registered) &&
        item.checkedMethod?.family === method.registered?.family && item.checkedMethod?.version === method.registered?.version &&
        matchesInstruction(item, method) && !item.detail && !item.paths.length &&
        !item.repositoryInstruction && !item.validUntil && !item.implementationRef &&
        (item.tier === 'hypothesis' || item.tier === 'guidance' && (!!item.checkedStage || ordinaryStageMatches));
    const lessonId = 'checked-' + digest([project, methodId]);
    const candidates = knowledge.lessons.filter(exact);
    if (knowledge.lessons.some(item => item.id === lessonId && !exact(item))) return;
    const exactRevision = (ref: LessonReference) => ref.scope === 'project' && (
        candidates.some(item => item.id === ref.id && item.revision === ref.revision) ||
        knowledge.lessonHistory?.some(item => item.id === ref.id && item.revision === ref.revision && exact(item)));
    const exposure = issued?.dispatchedAt && issued.stage === stage && same(issued.subject, subject) ? issued : undefined;
    const offeredRefs = [...(exposure?.selected ?? []), ...lessonRefs(exposure?.evidence ?? [])];
    const lookup = exposure && knowledge.lookups?.find(row => row.id === assignmentId && row.stage === stage && same(row.subject, subject));
    const servedRefs = lessonRefs((lookup?.records ?? []).filter(row => row.outcome === 'served' &&
        row.assignment === assignmentId).flatMap(row => row.selected));
    const citations = knowledge.outcomes?.find(row => row.assignmentId === assignmentId && same(row.subject, subject) &&
        row.resultSha256 === resultSha256 && row.eventId === eventId)?.lessons ?? [];
    const cited = distinctRefs(citations.filter(exactRevision));
    const supplied = distinctRefs(offeredRefs.filter(exactRevision));
    const served = distinctRefs(servedRefs.filter(exactRevision));
    const resolved = [cited, supplied, served].find(refs => refs.length === 1)?.[0];
    if (!resolved && (cited.length || supplied.length || served.length || [...offeredRefs, ...servedRefs].some(ref =>
        ref.scope === 'project' && candidates.some(item => item.id === ref.id)))) return;

    const at = store.clock.now().toISOString();
    const checked = candidates.filter(item => item.checkedStage === stage);
    const fallback = checked.length ? checked : candidates;
    if (!resolved && fallback.length > 1) return;
    let lesson = resolved ? candidates.find(item => item.id === resolved.id) : fallback[0];
    if (!resolved && !lesson) {
        lesson = { id: lessonId, revision: 1, scope: 'project', kind: 'process', tier: 'hypothesis', status: 'active',
            checkedStage: stage, checkedProject: project, when, statement, check, stages: [purpose], detail: '', paths: [],
            ...(method.registered ? { checkedMethod: { ...method.registered } } : {}),
            evidence: [], sourceSubject: subject, sourceRetrospectiveId: '', createdAt: at, updatedAt: at };
        knowledge.lessons.push(lesson);
    }
    const reference = resolved ?? (lesson && { scope: 'project' as const, id: lesson.id, revision: lesson.revision });
    if (!reference) return;
    const matches = (ref: LessonReference) => lessonCitation(ref) === lessonCitation(reference);
    const offered = offeredRefs.some(matches), wasCited = cited.some(matches);
    const observations = knowledge.observedActions ??= [];
    for (const input of fresh) {
        const source = input.corroboration
            ? corroborationSource(input.inputSha256, input.corroboration, resultSha256, reference) : input.source;
        observations.push({ ...assignment, ...input, source, project, stage, at, lesson: reference,
            method: methodId, conditions: when, action: statement, check, offered, cited: wasCited });
    }

    const current = lesson && reference.revision === lesson.revision && lesson.status === 'active' ? lesson : undefined;
    const contradicted = fresh.some(row => row.result === 'contradicted');
    if (!contradicted && !fresh.some(row => row.result === 'confirmed')) return;
    if (contradicted && ordinaryStageMatches && (method.registered || current)) {
        const approvals = method.registered ? knowledge.lessons.filter(item => ordinaryApproval(item, method)) :
            resolved && current ? [current] : candidates;
        for (const item of approvals) {
            if (item.checkedStage || item.tier !== 'guidance' || item.status !== 'active') continue;
            if (method.registered && [...offeredRefs, ...servedRefs, ...citations].some(ref =>
                ref.scope === item.scope && ref.id === item.id && ref.revision !== item.revision)) continue;
            const exclusions = knowledge.stageExceptions ??= [];
            if (!exclusions.some(row => row.id === item.id && row.revision === item.revision && row.stage === stage && row.project === project))
                exclusions.push({ id: item.id, revision: item.revision, stage, project });
        }
        if (current && !current.checkedStage && current.tier === 'guidance') return;
    }

    if (!current) return;
    const tier = contradicted ? 'hypothesis' : 'guidance';
    if (current.tier === tier || tier === 'guidance' && suspended(knowledge, current, project, methodId)) return;
    retainLesson(knowledge, current);
    Object.assign(current, { checkedStage: stage, checkedProject: project, tier, revision: current.revision + 1, updatedAt: at });
}

function lessonRefs(rows: { reference: KnowledgeReference }[]): LessonReference[] {
    return rows.flatMap(({ reference }) => reference.kind === 'lesson' && reference.lesson ? [reference.lesson] : []);
}

function suspended(knowledge: KnowledgeState, lesson: Lesson, project: string, method: string): boolean {
    // Reactivation advances past the retained retired revision, even within the same clock tick.
    const retired = knowledge.lessonHistory?.filter(row => row.id === lesson.id && row.scope === lesson.scope &&
        row.status === 'retired' && lessonInProject(row, project)).at(-1);
    return !!knowledge.observedActions?.some(row => row.project === project && row.method === method &&
        row.lesson.id === lesson.id && row.lesson.revision > (retired?.revision ?? 0) && row.result === 'contradicted');
}
