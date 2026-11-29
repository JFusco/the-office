import { createHash } from 'node:crypto';
import type { ConversationRecords } from '../../../src/contracts/stale-state';
import type { TeamMessage } from '../../../src/shared';
import { conversationResolved, projectOutbox } from '../../conversations/outbox';
import { supersedingDelivery } from '../../conversations/slack/supersession-proof';
import { reconcileConversation } from '../../conversations/reconcile-conversation';
import { holdReason } from '../../office/project-holds';
import { touchesUnsettled } from '../../operations/stale-records';
import { unsettledEffects } from '../../operations/unsettled-effects';
import type { Store } from '../../store/store';
import { canonical } from '../canonical-json';
import type { Mapping } from './mapping';
import { sameActor } from './request';

/** A message's own fields, without any resolution recorded on it, as a canonical SHA-256. */
export function messageDigest(message: TeamMessage): string {
    const { resolvedBy: _active, resolutionHistory: _history, ...source } = message;
    return createHash('sha256').update(canonical(source)).digest('hex');
}

const STOPPED = ['failed', 'interrupted'];
const one = (store: Store | undefined, id: string) => { const rows = store?.state.messages.filter(message => message.id === id) ?? []; return rows.length === 1 ? rows[0] : undefined; };
const certain = (reply: TeamMessage) => reply.receipts.every(receipt => receipt.verified && !receipt.uncertain);
/** A later answered human request to the same recipient, about the same ticket or none, that carries the original's words. */
const retries = (original: TeamMessage, candidate: TeamMessage) => candidate.id !== original.id && candidate.from === 'human' && candidate.status === 'answered'
    && candidate.to === original.to && (candidate.ticket || '') === (original.ticket || '') && candidate.createdAt > original.createdAt && candidate.body.includes(original.body);

/** Why reconciling this original now would hide something still owed, or null. */
function owed(store: Store, original: TeamMessage, now: Date): string | null {
    const hold = original.ticket ? holdReason(store.project, original.ticket) : undefined;
    if (hold) return `${original.ticket} is held: ${hold}`;
    const conversation = new Set(store.state.messages.filter(message => message.requestId === original.requestId).map(message => message.id));
    if (projectOutbox(store.state, now).some(item => item.status === 'open' && item.id.startsWith('question:') && conversation.has(item.id.slice('question:'.length)))) return 'the conversation has an unanswered question';
    const jobs = (store.state.coordination?.jobs ?? []).filter(job => !!original.ticket && job.key === original.ticket).map(job => ({ projectId: store.project.id, kind: 'delivery' as const, id: job.id }));
    const refs = [{ projectId: store.project.id, kind: 'conversation' as const, id: original.id }, ...jobs];
    if (touchesUnsettled(unsettledEffects(store), refs)) return 'a write linked to this conversation is still dispatching or uncertain';
    if (store.activeClaims().some(claim => refs.some(ref => claim.work.kind === ref.kind && claim.work.id === ref.id))) return 'work linked to this conversation is in progress';
    if ((store.state.slackDeliveries ?? []).some(delivery => delivery.requestId === original.id && delivery.status === 'uncertain' && !supersedingDelivery(store.state, delivery))) return 'a Slack delivery of this conversation is still uncertain';
    // An IT read-back of the original is history once the original resolves; one still stopped would be hidden.
    if (store.state.messages.some(message => message.from === 'it' && message.actionId === `message:${original.id}` && STOPPED.includes(message.status))) return 'an IT read-back of this conversation is still stopped';
    return null;
}

/**
 * `reconcile-conversation`, for a `conversation` subject: a still-stopped failed or interrupted
 * human message with words, exactly one later answered human retry in the whole readable inventory
 * (same recipient, same ticket or none, carrying those words), that retry belonging to no other
 * failure and resolving nothing else, and exactly one answered reply from the retry's recipient for
 * its request, every receipt verified and certain. An empty receipt list proves an answer only;
 * anything owed besides (a hold, a question, an unsettled write or claim, an uncertain delivery, a
 * stopped IT read-back) refuses. Both messages are kept, with the retry's identity; no retry is made
 * or sent.
 */
export const conversationMapping: Mapping<ConversationRecords> = {
    mapping: 'reconcile-conversation',
    kinds: ['conversation'],
    find({ store, stores, subject, now }) {
        const original = one(store, subject.id);
        if (!original) return { unsupported: 'the conversation is not one message in this project' };
        if (original.from !== 'human' || !STOPPED.includes(original.status)) return { unsupported: 'only a still-stopped failed human conversation can be reconciled' };
        if (original.resolvedBy) return { unsupported: 'the conversation already records a resolution' };
        if (!original.body.trim()) return { unsupported: 'a conversation without words matches no retry' };
        const debt = owed(store, original, now);
        if (debt) return { unsupported: debt };
        const found = [...stores].flatMap(([project, other]) => other.state.messages.filter(message => retries(original, message)).map(retry => ({ project, other, retry })));
        if (found.length !== 1) return { unsupported: found.length ? 'more than one answered retry carries these words' : 'no later answered retry carries these words' };
        const [{ project, other, retry }] = found;
        if (!one(other, retry.id)) return { unsupported: 'the retry is not one message in its project' };
        // In reverse: the retry stands for this failure alone and resolves nothing else.
        const rivals = [...stores.values()].flatMap(each => each.state.messages.filter(message => message.from === 'human' && STOPPED.includes(message.status) && message !== original && retries(message, retry)));
        if (rivals.length) return { unsupported: 'the retry also matches another failed conversation' };
        if ([...stores.values()].some(each => each.state.messages.some(message => message.resolvedBy?.messageId === retry.id && message.resolvedBy.project === project))) return { unsupported: 'the retry already resolves another conversation' };
        const replies = other.state.messages.filter(message => message.requestId === retry.requestId && message.from === retry.to && message.status === 'answered');
        if (replies.length !== 1) return { unsupported: replies.length ? 'the retry has more than one answered reply' : 'the retry has no answered reply' };
        const [reply] = replies;
        if (!certain(reply)) return { unsupported: 'the reply has an uncertain or unverified receipt' };
        return { records: { original: { project: store.project.id, id: original.id, digest: messageDigest(original) }, retry: { project, id: retry.id, digest: messageDigest(retry) }, reply: { project, id: reply.id, digest: messageDigest(reply) } } };
    },
    applied({ store }, records, actor) {
        const original = one(store, records.original.id);
        return sameActor(original?.resolvedBy?.actor, actor) || !!original?.resolutionHistory?.some(earlier => sameActor(earlier.actor, actor));
    },
    apply({ store, stores, now }, records, actor) {
        reconcileConversation(store, stores.get(records.retry.project)!, { id: records.original.id, replacementProject: records.retry.project, replacementId: records.retry.id }, now, { actor, proof: records });
    },
    settled({ store, stores }, records, actor) {
        const original = one(store, records.original.id), target = stores.get(records.retry.project);
        const retry = one(target, records.retry.id), reply = one(stores.get(records.reply.project), records.reply.id);
        return !!original && !!retry && !!reply && STOPPED.includes(original.status) && messageDigest(original) === records.original.digest
            && messageDigest(retry) === records.retry.digest && messageDigest(reply) === records.reply.digest && reply.status === 'answered' && certain(reply)
            && original.resolvedBy?.messageId === retry.id && original.resolvedBy.project === records.retry.project && sameActor(original.resolvedBy.actor, actor)
            && canonical(original.resolvedBy.proof) === canonical(records) && conversationResolved(store.state, original);
    },
};
