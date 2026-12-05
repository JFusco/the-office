import { isEllisReplyInThread, itHandoffId, legacyItAnswer } from '../../src/conversations/it-handoff';
import type { WorkClaim } from '../../src/shared';
import { executing } from '../knowledge/handoff-admission';
import { touchesUnsettled } from '../operations/stale-records';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { Store } from '../store/store';
import { processGroupAlive } from '../workers/process';
import { conversationReadbackReady, pendingReadback } from './conversation-recovery';
import { priorConversationResolution } from './outbox';
import { existingItHandoff, queueItHandoff } from './queue-it-handoff';
import { supersedingDelivery } from './slack/supersession-proof';

/** Operator admission for the old pre-worker lane refusal. Dispatch stays with the IT scheduler. */
export function recoverItHandoff(store: Store, messageId: unknown, groupAlive = processGroupAlive) {
    if (typeof messageId !== 'string' || !messageId || messageId.length > 200) throw new Error('An exact original message ID is required');
    return store.transaction(() => {
        const originals = store.state.messages.filter(message => message.id === messageId);
        const original = originals[0], answer = original && legacyItAnswer(store.state, original);
        if (originals.length !== 1 || !answer) throw new Error('The original lane refusal and one certain Morgan answer for Ellis are required');
        const existing = existingItHandoff(store, original, answer);
        if (existing) return { accepted: true, id: existing.id, status: existing.status };
        if (store.state.paused || store.state.draining) throw new Error('A pause or drain holds this recovery');

        const workers = store.state.workLog?.filter(work => work.requestId === original.id) ?? [];
        const worker = workers[0], childId = itHandoffId(original.id);
        const row = worker?.claimId ? store.db.prepare('SELECT body FROM work_claims WHERE id=? AND status=?').get(worker.claimId, 'completed') as { body: string } | undefined : undefined;
        const claim: WorkClaim | undefined = row ? JSON.parse(row.body) : undefined;
        if (workers.length !== 1 || worker.role !== 'pm' || worker.lane !== 'delivery' || worker.stage !== 'conversation' ||
            worker.status !== 'completed' || !worker.endedAt || !conversationReadbackReady(store, original, groupAlive) ||
            claim?.status !== 'completed' || !claim.endedAt || claim.lane !== 'delivery' || claim.stage !== 'conversation:pm' ||
            claim.work.projectId !== store.project.id || claim.work.kind !== 'conversation' || claim.work.id !== original.id)
            throw new Error('The original Morgan worker and its exact completed delivery claim are required');

        const claims = store.activeClaims(), workLog = store.state.workLog ?? [];
        const linked = store.state.messages.filter(message => message.actionId === `message:${original.id}`);
        const requests = new Set([original.id, childId, ...linked.flatMap(message => [message.id, message.requestId])]);
        const effectSources = [...requests, ...workLog.filter(work => requests.has(work.requestId)).map(work => work.id)];
        if (priorConversationResolution(store.state, original)) throw new Error('A prior verified read-back or settlement holds this Ellis recovery');
        if (pendingReadback(store, original) ||
            linked.some(message => executing(message, { projectId: store.project.id, claims, workLog })) ||
            claims.some(active => active.work.kind === 'conversation' && [original.id, childId].includes(active.work.id)) ||
            store.state.workLog?.some(work => work.requestId === childId) ||
            store.state.messages.some(message => message.requestId === childId || isEllisReplyInThread(original.id, message)) ||
            store.state.slackDeliveries?.some(delivery => delivery.requestId === original.id ||
                requests.has(delivery.requestId) && (delivery.status === 'sending' || delivery.status === 'verifying' ||
                    delivery.status === 'uncertain' && !supersedingDelivery(store.state, delivery))) ||
            touchesUnsettled(unsettledEffects(store), effectSources.map(id => ({ projectId: store.project.id, kind: 'conversation', id }))))
            throw new Error('Existing work, a reply or an unsettled effect holds this recovery');

        const child = queueItHandoff(store, original, answer);
        return { accepted: true, id: child.id, status: child.status };
    });
}
