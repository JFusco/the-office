import type { OfficeSnapshot, TeamMessage } from '../shared';
import { itDisposition, itHandoffId, itHandoffReplyId, itHandoffResponse, itHandoffSource } from './it-handoff';

type State = Pick<OfficeSnapshot, 'messages' | 'project'> & Partial<Pick<OfficeSnapshot, 'outbox'>>;
type Request = { status: ReturnType<typeof itDisposition>; actionId?: string; question?: string; questionMessageId?: string };
export const itReplyId = (requestId: string) => `it-reply:${requestId}`;
const questionId = (reply: TeamMessage) => `question:${reply.id}`;
const single = (rows: TeamMessage[]) => rows.length === 1 ? rows[0] : undefined;
const savedMessage = (state: State, id: string) => single(state.messages.filter(m => m.id === id));
const inProject = (state: State, message: TeamMessage) => !message.contextProject || message.contextProject === state.project?.id;

function ellisQuestionRows(state: State, action: string) {
    return action?.startsWith('question:') ? state.messages.filter(m => m.id === action.slice(9) && m.from === 'it') : [];
}

function directReply(state: State, request: TeamMessage) {
    const canonicalId = itReplyId(request.id);
    const reply = single(state.messages.filter(m => m.id === canonicalId || m.requestId === request.id && m.from === 'it'));
    if (!reply || request.id !== request.requestId || request.error || request.status !== 'answered' || !inProject(state, request) ||
        savedMessage(state, request.id) !== request || savedMessage(state, reply.id) !== reply || reply.requestId !== request.id ||
        reply.from !== 'it' || reply.to !== 'it' || reply.itHandoff || reply.ticket !== request.ticket || reply.actionId !== request.actionId ||
        !inProject(state, reply)) return;
    return reply;
}

function itThread(state: State, original: TeamMessage) {
    if (original.from !== 'human' || original.status !== 'answered' || original.id !== original.requestId ||
        ellisQuestionRows(state, original.actionId).length) return;
    let reply: TeamMessage | undefined, replyId: string, historical = false;
    if (original.to === 'it') {
        reply = directReply(state, original);
        replyId = itReplyId(original.id);
        historical = !state.messages.some(m => m.id === replyId);
        if (!historical && original.actionId) return;
        if (historical) {
            // Older chats only carry a proof obligation when Ellis actually left a question.
            if (!reply?.question?.trim() || reply.status !== 'answered' || reply.error) return;
            replyId = reply.id;
        }
    } else if (original.to === 'pm') {
        const child = savedMessage(state, itHandoffId(original.id));
        if (child?.status !== 'answered') return;
        replyId = itHandoffReplyId(child.id);
        if (itHandoffSource(state, child)?.original === original) reply = itHandoffResponse(state, child, original);
    } else return;

    let status = reply && !historical ? itDisposition(reply, original.id) : 'unverified' as const;
    const rootAction = `question:${replyId}`;
    const replies = new Set<TeamMessage>();
    const messages = new Set<TeamMessage>(state.messages.filter(m => m.requestId === original.id));
    let clarification = reply;
    let latestAction = rootAction;
    if (reply) {
        replies.add(reply);
        // Two human replies can arrive on the same clarification before Ellis answers either.
        // Admit each against the question open at that point. Apply answers only in saved order.
        const admitted = new Set<TeamMessage>();
        for (const row of state.messages.slice(state.messages.indexOf(reply) + 1)) {
            if (row.from === 'human' && row.to === 'it' && row.ticket === original.ticket && inProject(state, row) &&
                (row.actionId === rootAction || row.actionId === latestAction)) {
                messages.add(row);
                const answer = directReply(state, row);
                if (answer) admitted.add(answer);
                continue;
            }
            if (!admitted.has(row)) continue;
            messages.add(row);
            if (row.status !== 'answered' || row.error || status === 'answered') continue;
            status = itDisposition(row, original.id);
            if (row.question?.trim()) {
                clarification = row;
                latestAction = questionId(row);
                replies.add(row);
            }
        }
    }

    const savedOpen = (id: string) => state.outbox?.some(action => action.id === id && action.status === 'open' && action.role === 'it' && action.ticket === original.ticket);
    const actionId = !savedOpen(rootAction) && (savedOpen(latestAction) || historical) ? latestAction : rootAction;
    return { request: { status, actionId, question: clarification?.question, questionMessageId: clarification?.id }, replies, messages };
}

/** Resolve a saved clarification to the original request and its tracked history. */
export function itQuestionThread(state: State, action: string) {
    if (!action?.startsWith('question:')) return;
    const reply = savedMessage(state, action.slice(9));
    if (reply?.from !== 'it') return;
    const visited = new Set<TeamMessage>();
    let parent = reply;
    while (!visited.has(parent)) {
        visited.add(parent);
        const original = savedMessage(state, parent.requestId);
        if (original?.from !== 'human' || original.status !== 'answered' || original.ticket !== reply.ticket) return;
        const previous = ellisQuestionRows(state, original.actionId);
        if (!previous.length) {
            const thread = itThread(state, original);
            if (thread?.replies.has(reply)) return { original, reply, request: thread.request, messages: thread.messages };
            return;
        }
        if (previous.length !== 1 || directReply(state, original) !== parent) return;
        parent = previous[0];
    }
}

export function itQuestionSource(state: State, action: string) {
    const thread = itQuestionThread(state, action);
    if (thread) return { original: thread.original, reply: thread.reply };
    // The enqueue role guard also covers standalone Ellis questions and unbound saved threads.
    if (!action?.startsWith('question:')) return;
    const reply = savedMessage(state, action.slice(9));
    if (reply?.from !== 'it') return;
    const request = savedMessage(state, reply.requestId);
    if (request?.from === 'human' && request.status === 'answered' && request.ticket === reply.ticket &&
        (request.to === 'it' || request.to === 'pm' && reply.id === itHandoffReplyId(itHandoffId(request.id)))) return { reply };
}

export function itFollowupSource(state: State, message: TeamMessage) {
    const source = itQuestionThread(state, message.actionId);
    if (source?.original.ticket === message.ticket && inProject(state, message)) return source;
}

export function itRequest(state: State, original: TeamMessage): Request | undefined {
    const thread = itThread(state, original);
    if (thread) return thread.request;
    if (original.from === 'human' && original.to === 'it' && original.status === 'answered' && original.id === original.requestId && !original.actionId)
        return { status: 'unverified' };
}

export function trackedItRequest(state: State, message: TeamMessage) {
    return message.from === 'it' ? itQuestionThread(state, questionId(message))?.request : undefined;
}

export function trackedItQuestion(state: State, message: TeamMessage) {
    return !!trackedItRequest(state, message);
}
