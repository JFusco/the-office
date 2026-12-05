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

export function itHandoffStanding(state: ConversationState, answer: TeamMessage): { status: TeamMessage['status'] | 'requested'; error?: string } | undefined {
    if (answer.from !== 'pm' || answer.to !== 'pm' || !answer.recipients.includes('it')) return;
    const children = state.messages.filter(message => message.id === itHandoffId(answer.requestId));
    if (children.length === 1 && itHandoffSource(state, children[0])?.answer.id === answer.id)
        return { status: children[0].status, ...(children[0].error ? { error: children[0].error } : {}) };
    const delivered = state.messages.some(message => message.requestId === answer.requestId && message.from === 'it' &&
        message.to === 'pm' && message.status === 'answered');
    return { status: delivered ? 'answered' : 'requested' };
}

/** A certain reply from the bound child settles only the original conversation's historical lane failure. */
export function itHandoffRecovered(state: ConversationState, original: TeamMessage): boolean {
    if (!legacyItAnswer(state, original)) return false;
    const matches = state.messages.filter(message => message.id === itHandoffId(original.id));
    if (matches.length !== 1) return false;
    const [child] = matches;
    if (child.status !== 'answered' || child.error || !itHandoffSource(state, child)) return false;
    const answers = state.messages.filter(message => isItHandoffReply(child, message));
    const binding = child.itHandoff!, received = answers[0]?.itHandoff;
    if (received?.projectId !== binding.projectId || received.originalId !== binding.originalId || received.answerId !== binding.answerId) return false;
    return answers.length === 1 && answers[0].id === itHandoffReplyId(child.id) && answers[0].requestId === original.id && answers[0].from === 'it' && answers[0].to === 'pm' &&
        answers[0].ticket === original.ticket && answers[0].actionId === original.actionId && answers[0].status === 'answered' &&
        !answers[0].error && !!answers[0].body.trim() && certainReceipts(answers[0]) &&
        answers[0].receipts.some(receipt => receipt.action === 'conversation-readback' && receipt.target === original.id);
}
