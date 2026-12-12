import { supersedingDelivery } from '../../conversations/slack/supersession-proof';
import { investigationFollowUpRequest } from './follow-up-request';
import type { OfficeSnapshot } from '../../../src/shared';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';

/**
 * Saved source identities, never error prose or a model recommendation, authorize diagnosis. A diagnosis run and
 * Harper's follow-up about an investigation are never sources: either would open a new investigation per hop.
 */
export function investigationCandidates(projectId: string, state: OfficeSnapshot): ITInvestigation['source'][] {
    const deliveries = state.slackDeliveries || [], workers = state.workLog || [];
    const slack = deliveries.filter(delivery => delivery.status === 'uncertain' && !supersedingDelivery(state, delivery)).map(delivery => ({
        kind: 'slack' as const, id: delivery.id, requestId: delivery.requestId,
        ticket: state.coordination?.notices?.entries.find(notice => notice.id === delivery.requestId)?.key || state.messages.find(message => message.id === delivery.requestId)?.ticket || '',
        failureKind: 'unconfirmed-delivery', workerIds: workers.filter(work => work.requestId === delivery.requestId).map(work => work.id),
    }));
    const process = workers.filter(work => work.stage !== 'it-investigation' && ['failed', 'interrupted'].includes(work.status) && work.failure?.dispatched && (!work.failure.contractId || work.failure.category === 'uncertain-effect') && work.failure.category !== 'cancelled' && work.failure.category !== 'provider-limit' && (work.failure.code === 'surviving-subprocesses' || !deliveries.some(delivery => delivery.requestId === work.requestId)) && !investigationFollowUpRequest(state, work.requestId))
        .map(work => ({ kind: 'worker' as const, id: work.id, requestId: work.requestId, ticket: work.ticket, failureKind: work.failure!.code || work.failure!.category,
            workerIds: work.requestId ? workers.filter(other => other.requestId === work.requestId).map(other => other.id) : [work.id] }));
    return [...slack, ...process];
}
export const investigationId = (projectId: string, source: ITInvestigation['source']) => `investigation:${projectId}:${source.kind}:${source.id}:${source.failureKind}`;
