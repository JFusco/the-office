import type { Store } from '../store/store';

/** The failed human message, and the answered retry in a project that is to stand for it. */
export interface ConversationRetry { id: string; replacementProject: string; replacementId: string }

/**
 * Records that a failed human conversation has a verified completed retry: a completed human
 * message that carries the original's words, whose reply from the retry's recipient is answered
 * with no uncertain or unverified receipt. The first answered reply counts, and so does an empty
 * receipt list. Both messages are kept and nothing is sent or retried.
 */
export function reconcileConversation(source: Store, target: Store, input: ConversationRetry, now: Date): void {
    const original = source.state.messages.find(m => m.id === input.id && m.from === 'human' && ['failed', 'interrupted'].includes(m.status));
    const retry = target.state.messages.find(m => m.id === input.replacementId && m.from === 'human' && m.status === 'answered');
    const reply = retry && target.state.messages.find(m => m.requestId === retry.requestId && m.from === retry.to && m.status === 'answered');
    if (!original || !retry || !reply || !retry.body.includes(original.body) || reply.receipts.some(r => r.uncertain || !r.verified))
        throw new Error('A matching completed retry and certain reply are required');
    source.transaction(() => {
        original.resolvedBy = { messageId: retry.id, project: input.replacementProject, verifiedAt: now.toISOString() };
        source.emit('conversation-reconciled', 'Earlier failed conversation has a verified completed retry. Original failure retained in history.', 'pm', original.ticket);
    });
}
