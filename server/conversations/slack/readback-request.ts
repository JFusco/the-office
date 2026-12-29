import type { TeamMessage } from '../../../src/shared';
import { originalSlackDelivery } from '../../../src/conversations/recheck';
import type { Conversations } from '../conversations';
import { finishLegacyItReadback } from '../finish-legacy-it-readback';
import type { SlackMessages } from '../slack';
import { finishSupersededReadback } from './finish-superseded-readback';
import { settledSlackReadback } from './settled-readback';

/** A reply about an uncertain send can only read its original delivery. Never send again
 * or ask Morgan to repeat the saved answer, even if another reader finished first. */
export async function readbackRequest(chat: Conversations, message: TeamMessage, slack: SlackMessages, authorized: boolean) {
    if (!message.actionId.startsWith('message:')) return false;
    const { store } = chat, { state } = store;
    const originalId = message.actionId.slice(8);
    const delivery = originalSlackDelivery(state, originalId);
    if (delivery ? delivery.status !== 'confirmed' && delivery.status !== 'uncertain'
        : state.slackDeliveries?.some(row => row.requestId === originalId))
        throw new Error('The original Slack delivery is ambiguous or still in progress. No message was sent.');
    if (finishSupersededReadback(store, message, reply => chat.record(reply))) return true;
    if (delivery?.status !== 'uncertain') {
        if (finishLegacyItReadback(store, message, originalId, reply => chat.record(reply))) return true;
        // Older PM readers had no binding. A saved read-back can identify the subject even
        // when the original failure only recorded a generic session interruption.
        if (message.from !== 'human' || message.to !== 'pm' || delivery?.status !== 'confirmed') return false;
        const original = state.messages.find(row => row.id === originalId);
        if (!authorized && !(original && settledSlackReadback(state, original)) &&
            !state.coordination?.notices?.entries.some(row => row.id === originalId) &&
            !(delivery.permalink && state.messages.some(row => row.from === 'pm' && row.status === 'answered' &&
                row.actionId === message.actionId && row.ticket === message.ticket &&
                row.receipts.some(r => r.action === 'conversation-readback' && r.target === originalId && r.verified && !r.uncertain) &&
                row.receipts.some(r => r.action === 'slack-send' && r.id === delivery.id && r.target === delivery.permalink &&
                    r.verified && !r.uncertain)))) return false;
    } else {
        if (message.from === 'human' && !authorized)
            throw new Error('The original Slack delivery changed. No message was sent.');
        await slack.verify(delivery);
    }
    message.sessionId = state.agents.find(a => a.id === 'pm')?.sessionId || '';
    store.transaction(() => {
        message.status = 'answered';
        chat.record({ ...message, id: crypto.randomUUID(), from: 'pm', createdAt: store.clock.now().toISOString(),
            body: 'I checked the original Slack delivery. It is confirmed. No additional message was sent.', recheck: false,
            receipts: [
                { id: crypto.randomUUID(), action: 'conversation-readback', target: originalId, verified: true, uncertain: false, detail: 'Original Slack message confirmed.' },
                { id: delivery.id, action: 'slack-send', target: delivery.permalink, verified: true, uncertain: false, detail: `Verified Slack delivery to ${delivery.targetName}` },
            ] });
        store.emit('message-answered', 'Morgan confirmed the original Slack delivery.', 'pm', message.ticket);
    });
    return true;
}
