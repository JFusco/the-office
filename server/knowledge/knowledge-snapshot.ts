import { coverageInputs } from './filing-eligibility';
import { assessments } from './assessments';
import { eligibleMethod, methodSuspensions } from './sharing/eligible';
import { visibleLesson } from './reviewed-groups';
import type { KnowledgeState, Lesson, OfficeKnowledge } from '../../src/contracts/knowledge';
import type { KnowledgeReference } from '../../src/contracts/knowledge-retrieval';
import type { Store } from '../store/store';
import { checkedProjectKey, lessonForProject } from './lesson-for-project';

/** A project's configured ID owns its evidence. The current repository determines method eligibility. */
export function storeKnowledgeSnapshot(project: string, store?: Store) {
    if (store) return knowledgeSnapshot(project, store.state.knowledge, checkedProjectKey(store.project));
}

/** The project's view of its knowledge. Other projects' office lessons arrive as approved text, and history that names a lesson the project no longer holds is left out. */
export function knowledgeSnapshot(project: string, knowledge: KnowledgeState | undefined, recipient?: string): KnowledgeState | undefined {
    if (!knowledge) return;
    const { observedActions: _observed, lessonHistory: _history, wikiCandidates: _candidates, supersededProofs: _superseded, ...visible } = knowledge;
    const lessons = knowledge.lessons.filter(lesson => visibleHeldLesson(knowledge, lesson, recipient));
    const officeLessons = knowledge.officeLessons?.filter(lesson => visibleHeldLesson(knowledge, lesson, recipient));
    const heldIds = new Set([...lessons, ...(officeLessons ?? [])].map(l => l.scope + ':' + l.id));
    const held = (ref: Pick<Lesson, 'id' | 'scope'>) =>
        heldIds.has(ref.scope + ':' + ref.id);
    const heldReference = (ref: KnowledgeReference) => ref.kind !== 'lesson' || !!ref.lesson && held(ref.lesson);
    const checks = assessments(knowledge, recipient, held);
    const projectView = (lesson: Lesson) => {
        const visible = visibleLesson({...lessonForProject(project, lesson), assessment: checks.forLesson(lesson)});
        const review = visible.repositoryInstruction?.coverage;
        if (review?.verdict === 'gap' && review.inputs !== coverageInputs(knowledge, lesson, recipient))
            visible.repositoryInstruction = { ...visible.repositoryInstruction!, coverage: { ...review, verdict: 'unknown', conclusion: 'The guidance changed. Check coverage again.' } };
        return visible;
    };
    return {
        ...visible,
        checkSummaries: checks.rows,
        suspendedMethods: methodSuspensions(knowledge),
        lessons: lessons.map(projectView),
        officeLessons: officeLessons?.map(projectView),
        lookups: knowledge.lookups?.filter(summary => summary.records.every(row => row.selected.every(({ reference }) => heldReference(reference)))),
        outcomes: knowledge.outcomes?.filter(row => row.lessons.every(held) && row.evidence.every(heldReference)),
        exposures: knowledge.exposures
            ?.filter(row => row.selected.every(held) && (row.evidence ?? []).every(({ reference }) => heldReference(reference)))
            .map(row => ({ ...row, selectionReasons: row.selectionReasons?.filter(r => held(r.lesson)), eligible: row.eligible.filter(held), omitted: row.omitted.filter(held) })),
        officeProposals: knowledge.officeProposals?.filter(proposal => proposal.projectId === project),
    };
}
export function visibleHeldLesson(knowledge: KnowledgeState, lesson: Lesson, recipient?: string) {
    if (lesson.employeeProposal && recipient !== 'github:'+lesson.employeeProposal.repository.toLowerCase().replace(/\.git$/, '')) return false;
    if (lesson.scope === 'office') return eligibleMethod(knowledge, lesson, recipient);
    return lesson.status !== 'active' || !lesson.checkedMethod || (!!recipient && lesson.checkedProject === recipient);
}

export function officeKnowledgeSnapshot(project:string,knowledge:OfficeKnowledge|undefined,local?:KnowledgeState,recipient?:string):OfficeKnowledge|undefined {
    if(!knowledge)return;
    const view = local && { ...local, officeLessons: knowledge.lessons,
        suspendedMethods: [...(methodSuspensions(local) ?? []), ...(knowledge.suspendedMethods ?? [])] };
    const lessons = knowledge.lessons.filter(lesson => !lesson.automatic || lesson.status !== 'active' ||
        (!!view && !!recipient && eligibleMethod(view, lesson, recipient)));
    const checks = view && assessments(view, recipient, () => false);
    return { ...knowledge, proposals: knowledge.proposals.filter(p => p.projectId === project),
        lessons: lessons.map(l => visibleLesson({ ...lessonForProject(project, l), assessment: checks?.forLesson(l) })) };
}
