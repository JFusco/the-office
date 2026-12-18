import { groupRecords, lessonKey, summarize, type Group } from './lesson-groups';
import type { KnowledgeState, Lesson, OfficeKnowledge, OfficeProposal, PendingRetrospective, RetrospectiveRecord, WeeklyRollup } from '../shared';

export interface LessonsView {
    enabled: boolean;
    active: Group<Lesson>[];
    /** Active but report-only: lesson selection never supplies hypotheses to prompts. */
    hypotheses: Group<Lesson>[];
    retired: Lesson[];
    agentsSuggestions: Lesson[];
    declinedFilings: Lesson[];
    projectSuggestionsToReview: number;
    reviewCount: number;
    officeProposals: OfficeProposal[];
    officeLessons: Group<Lesson>[];
    rollups: WeeklyRollup[];
    rollupError: string;
    recent: Group<RetrospectiveRecord>[];
    pending: PendingRetrospective[];
}
const newest = <T extends { id: string }>(at: (item: T) => string) => (a: T, b: T) => at(b).localeCompare(at(a)) || a.id.localeCompare(b.id);

// A report can describe several actions. Fold it only with an equivalent set, or identical text for the same subject.
function recentReports(records: RetrospectiveRecord[], lessons: Lesson[]) {
    const actions = new Map<string, Set<string>>();
    for (const lesson of lessons) {
        if (!lesson.sourceRetrospectiveId) continue;
        const keys = actions.get(lesson.sourceRetrospectiveId) ?? new Set<string>();
        // An edited lesson's current wording cannot stand in for the report's original revision.
        keys.add(lesson.revision === 1 ? lessonKey(lesson) : JSON.stringify(['revised', lesson.id]));
        actions.set(lesson.sourceRetrospectiveId, keys);
    }
    const ordered = records.slice().sort(newest(record => record.at));
    return summarize(groupRecords(ordered, record => {
        const subject = record.source?.kind || record.subject;
        const keys = actions.get(record.id);
        if (record.key && keys?.size && record.lessonIds.every(id =>
            lessons.some(lesson => lesson.id === id && lesson.sourceRetrospectiveId === record.id))) {
            return JSON.stringify(['actions', record.key, subject, record.trigger, [...keys].sort()]);
        }
        const source = record.source?.id || record.jobId;
        if (keys || !source || !record.summary || record.lessonIds.length) return JSON.stringify(['unresolved', record.id]);
        return JSON.stringify(['summary', record.key, subject, source, record.trigger, record.summary]);
    }).slice(0, 10));
}

/** Display grouping for the Lessons panel. Pure; ordering matches the prompt's newest-first selection. */
export function lessonsView(knowledge: KnowledgeState | undefined, office?: OfficeKnowledge): LessonsView {
    const lessons = knowledge?.lessons || [];
    const shared = office?.lessons || knowledge?.officeLessons || [];
    const byCreated = newest<Lesson>(lesson => lesson.createdAt);
    const agentsSuggestions = lessons
        .filter(lesson => lesson.status !== 'retired' && lesson.repositoryInstruction && lesson.repositoryInstruction.status !== 'declined')
        .sort((a, b) => {
            const pendingFirst = Number(b.repositoryInstruction?.status === 'proposed') - Number(a.repositoryInstruction?.status === 'proposed');
            return pendingFirst || byCreated(a, b);
        });
    const projectSuggestionsToReview = agentsSuggestions.filter(lesson => lesson.repositoryInstruction?.status === 'proposed').length;
    const officeProposals = (office?.proposals || []).filter(proposal => proposal.status === 'proposed').sort(newest(proposal => proposal.createdAt));
    return {
        enabled: knowledge?.enabled ?? false,
        active: summarize(groupRecords(lessons.filter(lesson => lesson.status === 'active' && lesson.tier !== 'hypothesis').sort(byCreated), lessonKey)),
        hypotheses: summarize(groupRecords(lessons.filter(lesson => lesson.status === 'active' && lesson.tier === 'hypothesis').sort(newest(lesson => lesson.updatedAt)), lessonKey)),
        retired: lessons.filter(lesson => lesson.status === 'retired').sort(newest(lesson => lesson.retiredAt || lesson.updatedAt)),
        agentsSuggestions,
        declinedFilings: lessons.filter(l => l.status === 'active' && l.scope === 'project' && !l.supersededBy &&
            l.repositoryInstruction?.status === 'declined').sort(byCreated),
        projectSuggestionsToReview,
        reviewCount: projectSuggestionsToReview + officeProposals.length,
        officeProposals,
        officeLessons: summarize(groupRecords(shared.filter(lesson => lesson.status === 'active').sort(byCreated), lessonKey)),
        rollups: (knowledge?.rollups || []).slice().sort(newest(rollup => rollup.weekEnding)).slice(0, 4),
        rollupError: knowledge?.rollupRetry?.lastError || '',
        recent: recentReports(knowledge?.retrospectives || [], [...lessons, ...shared]),
        pending: (knowledge?.pending || []).slice().sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id)),
    };
}

export const TRIGGER_LABEL: Record<RetrospectiveRecord['trigger'], string> = { learning: 'Accepted work', completed: 'Completed', parked: 'Parked in Block', retired: 'Retired', 'repair-budget': 'Repair budget used up', blocked: 'Blocked' };

/** The roll-up table's rows: label and a formatter per metric. */
export const ROLLUP_ROWS: [string, (rollup: WeeklyRollup) => string][] = [
    ['Completed', rollup => String(rollup.metrics.completed)],
    ['Parked', rollup => String(rollup.metrics.parked)],
    ['Repair rounds', rollup => String(rollup.metrics.repairAttempts)],
    ['Reroutes', rollup => String(rollup.metrics.reroutes)],
    ['CI repairs', rollup => String(rollup.metrics.ciRepairs)],
    ['Park to next claim hours (median)', rollup => rollup.metrics.medianBlockHours === null ? '—' : String(rollup.metrics.medianBlockHours)],
    ['Lessons added', rollup => String(rollup.metrics.lessonsAdded)],
];
