import type { ConversationRecords, SettlementActor } from '../../src/contracts/stale-state';
import type { TeamMessage, TeamMessageResolution } from '../../src/shared';
import type { Store } from '../store/store';

/** The failed human message, and the answered retry in a project that is to stand for it. */
export interface ConversationRetry { id: string; replacementProject: string; replacementId: string }

/**
 * The original, its retry and the retry's reply, when the retry is a completed human message that
 * carries the original's words and its reply from the retry's recipient is answered with no
 * uncertain or unverified receipt; otherwise undefined. Reads only. This is the operator's
 * reading: the first answered reply, and an empty receipt list counts as an answer.
 */
export function matchingRetry(source: Store, target: Store, input: ConversationRetry): { original: TeamMessage; retry: TeamMessage; reply: TeamMessage } | undefined {
    const original = source.state.messages.find(m => m.id === input.id && m.from === 'human' && ['failed', 'interrupted'].includes(m.status));
    const retry = target.state.messages.find(m => m.id === input.replacementId && m.from === 'human' && m.status === 'answered');
    const reply = retry && target.state.messages.find(m => m.requestId === retry.requestId && m.from === retry.to && m.status === 'answered');
    if (!original || !retry || !reply || !retry.body.includes(original.body) || reply.receipts.some(r => r.uncertain || !r.verified)) return undefined;
    return { original, retry, reply };
}

/**
 * Records that a failed human conversation has a verified completed retry. Both messages are
 * kept and nothing is sent or retried.
 *
 * Joe's command records the retry he names, as it always has. When the Overseer recorded this same
 * retry for an incident, its receipt is kept; when Joe names another retry, the Overseer's
 * resolution is kept in `resolutionHistory` and Joe's choice becomes the active one, in the same
 * transaction. The Overseer's own settlement (`binding`) names itself, the incident and the exact
 * records it was bound to, and never replaces a resolution already recorded.
 */
export function reconcileConversation(source: Store, target: Store, input: ConversationRetry, now: Date, binding?: { actor: SettlementActor; proof: ConversationRecords }): void {
    const found = matchingRetry(source, target, input);
    if (!found) throw new Error('A matching completed retry and certain reply are required');
    const { original, retry } = found, prior = original.resolvedBy;
    if (binding && prior) throw new Error('The original conversation is already resolved');
    source.transaction(() => {
        const next: TeamMessageResolution = { messageId: retry.id, project: input.replacementProject, verifiedAt: now.toISOString(), ...(binding ? { actor: binding.actor, proof: binding.proof } : {}) };
        if (prior?.actor) {
            if (prior.messageId === retry.id && prior.project === input.replacementProject) { next.actor = prior.actor; if (prior.proof) next.proof = prior.proof; }
            else (original.resolutionHistory ??= []).push(prior);
        }
        original.resolvedBy = next;
        source.emit('conversation-reconciled', binding
            ? `Earlier failed conversation has a verified completed retry; the Overseer recorded it for incident ${binding.actor.incident}. Original failure retained in history.`
            : 'Earlier failed conversation has a verified completed retry. Original failure retained in history.', 'pm', original.ticket);
    });
}
