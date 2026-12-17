import type { OfficeSnapshot, TeamMessage } from '../shared';

// Historical records retain the exception text written by the old inline route.
const LEGACY_LANE_REFUSAL = 'Error: Worker role does not belong to the claimed execution lane';
type ConversationState = Pick<OfficeSnapshot, 'messages' | 'project'>;

export const itHandoffId = (originalId: string) => `it-handoff:${originalId}`;
export const itHandoffReplyId = (childId: string) => `${childId}:reply`;
export const certainReceipts = (message: TeamMessage) => message.receipts.every(receipt => receipt.verified && !receipt.uncertain);

export function isEllisReplyInThread(originalId: string, reply: TeamMessage): boolean {
    return reply.requestId === originalId && reply.from === 'it' && reply.to === 'pm';
}

export function isItHandoffReply(child: TeamMessage, reply: TeamMessage): boolean {
    return reply.id === itHandoffReplyId(child.id) || !!child.itHandoff && isEllisReplyInThread(child.itHandoff.originalId, reply);
}

function morganAnswer(original: TeamMessage, answer: TeamMessage): boolean {
    return answer.requestId === original.id && answer.id !== original.id && answer.from === 'pm' && answer.to === 'pm' &&
        answer.ticket === original.ticket && answer.actionId === original.actionId && answer.status === 'answered' &&
        !answer.error && !!answer.body.trim() && answer.recipients.includes('it') && certainReceipts(answer);
}

export function legacyItAnswer(state: Pick<OfficeSnapshot, 'messages'>, original: TeamMessage): TeamMessage | undefined {
    if (original.from !== 'human' || original.to !== 'pm' || original.id !== original.requestId || original.status !== 'failed' ||
        original.error !== LEGACY_LANE_REFUSAL || original.actionId || original.recheck || original.slackReplacement || !certainReceipts(original)) return;
    const answers = state.messages.filter(message => message.id !== original.id && message.requestId === original.id && message.from === 'pm');
    if (answers.length === 1 && answers[0].recipients.length === 1 && answers[0].receipts.length && morganAnswer(original, answers[0])) return answers[0];
}

export function itHandoffSource(state: ConversationState, child: TeamMessage) {
    const binding = child.itHandoff;
    if (!binding || binding.projectId !== state.project?.id || child.id !== itHandoffId(binding.originalId) || child.requestId !== child.id || child.from !== 'pm' ||
        child.to !== 'it' || child.actionId || child.recheck || child.slackReplacement) return;
    const originals = state.messages.filter(message => message.id === binding.originalId);
    const answers = state.messages.filter(message => message.id === binding.answerId);
    if (originals.length !== 1 || answers.length !== 1) return;
    const [original] = originals, [answer] = answers;
    if (original.from !== 'human' || original.to !== 'pm' || original.id !== original.requestId ||
        original.body !== child.body || original.ticket !== child.ticket || !morganAnswer(original, answer)) return;
    if (original.status === 'answered' && !original.error || legacyItAnswer(state, original) === answer) return { original, answer };
}

export type ItDisposition = 'acknowledged' | 'unverified' | 'answered';

/** Worker completion alone says nothing about the operational question. */
export function itDisposition(reply: TeamMessage, target: string): ItDisposition {
    if (!reply.receipts.length) return 'acknowledged';
    return reply.status === 'answered' && !reply.error && !!reply.body.trim() && !reply.question?.trim() && certainReceipts(reply) &&
        reply.receipts.some(receipt => receipt.action === 'conversation-readback' && receipt.target === target && !!receipt.detail.trim())
        ? 'answered' : 'unverified';
}

export function itHandoffStanding(state: ConversationState, answer: TeamMessage): { status: TeamMessage['status'] | ItDisposition | 'requested'; error?: string } | undefined {
    if (answer.from !== 'pm' || answer.to !== 'pm' || !answer.recipients.includes('it')) return;
    const children = state.messages.filter(message => message.id === itHandoffId(answer.requestId));
    const child = children[0], source = children.length === 1 && itHandoffSource(state, child);
    if (!source || source.answer.id !== answer.id) return { status: children.length ? 'unverified' : 'requested' };
    if (child.status !== 'answered') return { status: child.status, ...(child.error ? { error: child.error } : {}) };
    const reply = itHandoffResponse(state, child, source.original);
    return { status: reply ? itDisposition(reply, source.original.id) : 'unverified' };
}

/** Read the reply only after the caller has resolved the bound handoff source. */
export function itHandoffResponse(state: ConversationState, child: TeamMessage, original: TeamMessage) {
    if (child.status !== 'answered' || child.error || !child.itHandoff) return;
    const answers = state.messages.filter(message => isItHandoffReply(child, message));
    const reply = answers[0], binding = child.itHandoff, received = reply?.itHandoff;
    if (answers.length === 1 && received?.projectId === binding.projectId && received.originalId === binding.originalId &&
        received.answerId === binding.answerId && reply.id === itHandoffReplyId(child.id) && isEllisReplyInThread(original.id, reply) &&
        reply.ticket === original.ticket && reply.actionId === original.actionId) return reply;
}

/** A certain reply from the bound child settles only the original conversation's historical lane failure. */
export function itHandoffRecovered(state: ConversationState, original: TeamMessage): boolean {
    const answer = legacyItAnswer(state, original);
    return !!answer && itHandoffStanding(state, answer)?.status === 'answered';
}
