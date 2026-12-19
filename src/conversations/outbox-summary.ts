import type { OfficeSnapshot } from '../shared';

/** The dock and the desk count the same open decisions for the selected project. */
export function outboxSummary(snapshot: OfficeSnapshot | null) {
    const count = (snapshot?.employeeDecisions || 0) + (snapshot?.outbox.filter(a => a.status === 'open').length || 0)
        + (snapshot?.featureQuestions?.filter(round => round.projectId === snapshot.project?.id).length || 0);
    return { count, label: count + ' needs you' };
}
