import type { CheckSummary, KnowledgeState, Lesson, LessonReference } from '../../src/contracts/knowledge';
import { eligibleMethod, suspendedApprovalAtStage, versionKey } from './sharing/eligible';
import { methods } from './sharing/methods';

/** Only current-repository check facts about visible lessons may cross the project boundary. */
export function assessments(state: KnowledgeState, project: string | undefined, held: (ref: LessonReference) => boolean) {
    const rows: CheckSummary[] = [];
    const dispatches = new Map(state.exposures?.map(e => [e.id,e]));
    const byLesson = new Map<string, CheckSummary[]>();
    for (const action of state.observedActions ?? []) {
        if (!project || action.project !== project || !held(action.lesson)) continue;
        const { at, stage, lesson, result, offered, cited } = action;
        const row = { at, stage, lesson: { scope: lesson.scope, id: lesson.id, revision: lesson.revision }, result, offered, cited };
        const e = dispatches.get(action.assignmentId);
        const linked = e?.dispatchedAt && e.stage === stage && e.subject && action.subject &&
            e.subject.kind === action.subject.kind && e.subject.id === action.subject.id &&
            (!e.project || e.project === project) && e.selected.every(held) &&
            (e.evidence ?? []).every(({ reference }) => reference.kind !== 'lesson' || reference.lesson && held(reference.lesson));
        rows.push(linked ? { ...row, assignmentId: e.id } : row);
        const group = byLesson.get(lesson.id) ?? [];
        group.push(row);
        byLesson.set(lesson.id, group);
    }
    function forLesson(item: Lesson): NonNullable<Lesson['assessment']> {
        const matches = (byLesson.get(item.id) ?? []).filter(r => r.lesson.scope === item.scope);
        const exclusions = state.stageExceptions?.filter(e => item.scope === 'project' && e.project === project &&
            e.id === item.id && e.revision === item.revision).map(e => e.stage) ?? [];
        const excludedStages = [...new Set([...exclusions, ...methods.filter(m =>
            suspendedApprovalAtStage(state, item, m.stage, project)).map(m => m.stage)])];
        const contradictions = matches.filter(r => r.result === 'contradicted').length;
        const lastConfirmed = matches.filter(r => r.result === 'confirmed' && (r.lesson.revision === item.revision ||
            r.lesson.revision + 1 === item.revision && state.lessonHistory?.some(h => h.id === item.id &&
                h.revision === r.lesson.revision && h.status === 'active' && h.tier === 'hypothesis' &&
                h.statement === item.statement && h.check === item.check && h.when === item.when))).map(r => r.at).sort().at(-1);
        const suspended = !!item.automatic?.suspended || !!item.checkedMethod && !eligibleMethod(state, item, project);
        const status = item.automatic?.suspended ? 'Suspended' : item.status === 'retired' ? 'Retired' : suspended ? 'Suspended' :
            item.tier === 'hypothesis' ? (contradictions ? 'Contradicted' : 'Awaiting confirmation') :
            item.automatic || item.checkedStage && lastConfirmed ? 'Independently confirmed' :
            item.scope === 'office' || item.id.startsWith('seed:') ? 'Approved' : 'Project guidance';
        const sharing = item.scope === 'office' ? 'Office-wide' : !item.checkedMethod ? 'Project only' :
            item.status !== 'active' || suspended || item.tier !== 'guidance' ? 'Withheld' :
            state.sharedMethods?.includes(versionKey(item.checkedMethod)) ? 'Also confirmed across repositories' :
            'Requires independent repository proof';
        return { status, lastConfirmed, contradictions, excludedStages, sharing };
    }
    return { rows, forLesson };
}
