import type { OfficeSnapshot } from '../shared';

/** Resolve an outbox decision in the selected project. */
export function lessonDecisionState(snapshot: OfficeSnapshot, actionId: string) {
    if (actionId.startsWith('lesson-issue:')) {
        const id = actionId.slice('lesson-issue:'.length);
        const lesson = snapshot.knowledge?.lessons.find(item => item.id === id);
        return { kind: 'repository' as const, id, lesson,
            proposed: lesson?.status === 'active' && lesson.repositoryInstruction?.status === 'proposed',
            status: lesson?.repositoryInstruction?.status,
            approve: 'file-lesson-issue' as const, decline: 'decline-lesson-issue' as const };
    }
    if (actionId.startsWith('office-lesson:')) {
        const id = actionId.slice('office-lesson:'.length);
        const proposal = (snapshot.officeKnowledge?.proposals || snapshot.knowledge?.officeProposals || []).find(item => item.id === id);
        return { kind: 'office' as const, id, proposal, proposed: proposal?.status === 'proposed', status: proposal?.status,
            approve: 'accept-office-lesson' as const, decline: 'decline-office-lesson' as const };
    }
    return null;
}
