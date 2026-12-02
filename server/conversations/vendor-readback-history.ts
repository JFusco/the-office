import type { OfficeSnapshot, TeamMessage } from '../../src/shared';
import { touchesUnsettled, type UnsettledEffects } from '../operations/stale-records';
import { vendorReadbackAction } from '../maintenance/vendor-readback-action';

export function vendorReadbackConversationHistory(state: OfficeSnapshot, message: TeamMessage, effects: UnsettledEffects) {
    if (!state.project || message.from !== 'human' || message.to !== 'pm' || !message.recheck ||
        !['failed', 'interrupted'].includes(message.status) || message.slackReplacement) return false;
    const run = vendorReadbackAction(state, message.actionId, message.id);
    if (!run || message.actionId !== `maintenance:${run.id}`) return false;
    const family = state.messages.filter(row => row.id === message.id || row.requestId === message.id);
    const ids = new Set(family.map(row => row.id));
    return !family.some(row => (row.receipts ?? []).some(receipt => !receipt.verified || receipt.uncertain)) &&
        !state.slackDeliveries?.some(row => ids.has(row.requestId) && ['queued', 'sending', 'uncertain'].includes(row.status)) &&
        !touchesUnsettled(effects, [...ids].map(id => ({ projectId: state.project!.id, kind: 'conversation', id }))) &&
        !state.workLog?.some(worker => ids.has(worker.requestId) && (['running', 'stopping'].includes(worker.status) || effects.attempts.has(worker.id)));
}
