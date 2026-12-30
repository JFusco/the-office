import { conversationRecheck } from './recheck';
import { matchesDeliveryVisit } from '../contracts/ticket-progress';
import { actionMatchesProject, type HumanAction, type OfficeSnapshot } from '../shared';

export function handlingActions(snapshot: OfficeSnapshot) {
    const handling = new Set<string>();
    for (const message of snapshot.messages) {
        if (message.from !== 'human' || !message.actionId || !message.recheckTarget ||
            !['queued', 'working'].includes(message.status)) continue;
        const check = conversationRecheck(snapshot, { role: message.to, ticket: message.ticket, actionId: message.actionId }, message);
        const { kind, requestedRevision } = message.recheckTarget;
        if (check?.kind === kind && (!requestedRevision || requestedRevision === check.revision))
            handling.add(message.actionId);
    }
    return handling;
}

export function actionableCount(snapshot: OfficeSnapshot) {
    const handling = handlingActions(snapshot);
    return snapshot.outbox.filter(a => a.status === 'open' && actionMatchesProject(a, snapshot.project) && !handling.has(a.id) &&
        (!a.delivery || a.delivery.decision || a.adoptionDecision) && (!a.observation || a.observation.needsYou)).length;
}

/** The dock and the desk count the same open decisions for the selected project. */
export function outboxSummary(snapshot: OfficeSnapshot | null) {
    const count = (snapshot?.employeeDecisions || 0) + (snapshot ? actionableCount(snapshot) : 0)
        + (snapshot?.featureQuestions?.filter(round => round.projectId === snapshot.project?.id).length || 0);
    return { count, label: count + ' needs you' };
}

/** A reply is evidence only about the matching question. Its state never changes the delivery group. */
export function deliveryQuestion(snapshot: OfficeSnapshot, action: HumanAction) {
    if (!action.delivery) return '';
    const question = snapshot.messages.filter(m => m.actionId === action.id &&
        m.from === 'human' && m.to === action.role && matchesDeliveryVisit(m.deliveryVisit, action.delivery!.visit)).at(-1);
    if (!question) return '';
    return { queued: 'Question queued', working: 'Question being read', answered: 'Reply received',
        interrupted: 'Question interrupted', failed: 'Question failed' }[question.status];
}
