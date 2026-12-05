import { legacyItAnswer } from '../../src/conversations/it-handoff';
import type { TeamMessage } from '../../src/shared';
import type { Store } from '../store/store';
import { supersedingDelivery } from './slack/supersession-proof';

/** A queued Slack read-back must never turn into a generic retry of Morgan's saved answer. */
export function finishLegacyItReadback(store: Store, message: TeamMessage, originalId: string, record: (reply: TeamMessage) => void): boolean {
    if (!originalId) return false;
    const original = store.state.messages.find(row => row.id === originalId);
    if (!original || !legacyItAnswer(store.state, original)) return false;
    const deliveries = (store.state.slackDeliveries ?? []).filter(delivery => delivery.requestId === originalId);
    if (message.from !== 'human' || message.to !== 'pm' || !deliveries.length ||
        deliveries.some(delivery => delivery.status !== 'confirmed' && !supersedingDelivery(store.state, delivery)))
        throw new Error('Morgan’s saved answer requires the exact-message Ellis recovery command');

    store.transaction(() => {
        message.status = 'answered';
        record({ ...message, id: crypto.randomUUID(), from: 'pm', body: 'The Slack delivery was already read back. Ellis’s handoff has its own status in the original conversation.',
            createdAt: store.clock.now().toISOString(), recheck: false, error: '' });
        store.emit('message-answered', 'The Slack delivery was already read back.', 'pm', message.ticket);
    });
    return true;
}
