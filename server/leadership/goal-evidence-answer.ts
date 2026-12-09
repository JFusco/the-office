import { acceptedGoalReport, isCompletedPMAnswerTo, permitsGoalEvidenceReturn } from './goal-reporting';
import type { Store } from '../store/store';
import type { TeamMessage } from '../../src/shared';

/**
 * Whether a saved message is Morgan's answer to a code-owned goal-evidence request in this project that completed. An
 * answer inherits `goalEvidenceRequest` and is saved before its request can still fail, so the request itself is read.
 */
export function answersGoalEvidenceRequest(store: Store, answer: TeamMessage): boolean {
    if (!isCompletedPMAnswerTo(answer, answer.requestId)) return false;
    const requests = store.state.messages.filter(item => item.id === answer.requestId);
    if (requests.length !== 1) return false;
    const request = requests[0], asked = request.goalEvidenceRequest;
    if (!asked || asked.projectId !== store.project.id || request.status !== 'answered' || request.error || !permitsGoalEvidenceReturn(store, request)) return false;
    const answers = store.state.messages.filter(item => isCompletedPMAnswerTo(item, request.id));
    if (answers.length !== 1 || answers[0] !== answer) return false;
    const report = acceptedGoalReport(store, answer.goalReport);
    return !!report && report.goalIds.length === asked.goalIds.length && report.goalIds.every(id => asked.goalIds.includes(id));
}
