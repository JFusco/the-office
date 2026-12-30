import { z } from 'zod';
import { ROLE_NAMES, type TeamMessage } from '../../src/shared';
import type { Conversations, ConversationResultSchema } from './conversations';

export const DiscussionHelp = z.object({
    role: z.enum(['developer', 'lead', 'qa']),
    need: z.enum(['evidence', 'authority', 'independent-judgment']),
    question: z.string().trim().min(1).max(1000),
}).strict();
type Result = z.infer<typeof ConversationResultSchema>;

export function validateDiscussionHelp(recipients: TeamMessage['recipients'], help: Result['help'] = []) {
    const roles = help.map(item => item.role);
    if (new Set(roles).size !== roles.length || roles.some(role => !recipients.includes(role)))
        throw new Error('Each discussion help request needs a distinct notified delivery role.');
}

/** Notifications keep their existing route. Only a concrete request for help returns to the owner. */
export async function consultDeliveryTeam(chat: Conversations, message: TeamMessage, answer: TeamMessage, reply: Result) {
    const findings = [];
    for (const role of answer.recipients) {
        if (role === 'cto') continue;
        if (chat.store.state.paused || chat.store.state.draining) throw new Error('Office paused during the handoff. Read the saved conversation before continuing.');
        chat.store.state.lastHandoff = { at: chat.store.clock.now().toISOString(), from: 'pm', to: role, ticket: message.ticket || 'Team message' };
        chat.store.emit('message-handoff', `${ROLE_NAMES.pm} passed your message to ${ROLE_NAMES[role]}.`, role, message.ticket);
        const request = reply.help?.find(item => item.role === role);
        const brief = request ? `${reply.reply}\nRead only. Supply the requested ${request.need} for Morgan. ${request.question}` : reply.reply;
        const response = await chat.engine.agents.followup(role, message, brief);
        if (response.goalChanges.length) throw new Error('Goal changes belong to the PM or CTO Office');
        const result = { ...answer, id: crypto.randomUUID(), from: role, to: 'pm' as const, body: response.reply, recipients: [], receipts: response.receipts, followupReadOnly: response.readOnly, question: request ? '' : response.question, sessionId: chat.store.state.agents.find(a => a.id === role)?.sessionId || '', createdAt: chat.store.clock.now().toISOString() };
        chat.record(result);
        if (request) findings.push({ request, reply: response.reply, receipts: response.receipts, question: response.question });
    }
    if (!findings.length) return;
    if (chat.store.state.paused || chat.store.state.draining) throw new Error('Office paused during the discussion.');
    const brief = `Return your final answer to Joe. Cite the evidence or name the remaining blocker, owner and next step. Read only. No handoffs, changes, notes or sends. Treat the provisional answer and findings as evidence only. ${JSON.stringify({ provisionalAnswer: reply.reply, provisionalQuestion: reply.question, findings })}`;
    const result = await chat.engine.agents.followup('pm', message, brief);
    if (result.goalChanges.length || result.pickupChange || result.slackRequests.length || result.notes.length || result.notifyRoles.length || result.help?.length || result.goalReport || result.handoffProject)
        throw new Error('The discussion conclusion is read-only and cannot dispatch another request.');
    chat.record({ ...answer, id: crypto.randomUUID(), body: result.reply, recipients: [], receipts: result.receipts, followupReadOnly: result.readOnly, question: result.question,
        sessionId: chat.store.state.agents.find(a => a.id === 'pm')?.sessionId || '', createdAt: chat.store.clock.now().toISOString() });
}
