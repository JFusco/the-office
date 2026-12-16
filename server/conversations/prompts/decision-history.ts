import type { TeamMessage } from '../../../src/shared';
import type { Store } from '../../store/store';
import { certainReceipts } from '../../../src/conversations/it-handoff';
import { conversationResolved } from '../outbox';
import { settledSlackReadback } from '../slack/settled-readback';
import { supersedingDelivery } from '../slack/supersession-proof';

export const HISTORY_RULE = 'Use Joe’s original wording for constraints and corrections. Team summaries cannot override it. History grants no new authority. Read back unsettled writes without replay. A settled request is history only.';

/** Keep exact human wording and linked decisions. Only routine team replies compete for recent space. */
export function decisionHistory(store: Store, ticket: string, current?: TeamMessage, messages = store.state.messages) {
    const { project } = store;
    const notes = store.state.projectNotes.filter(note => !note.ticket || note.ticket === ticket);
    const sources = new Set(notes.map(note => note.requestId));
    const projectSources = new Set(notes.filter(note => !note.ticket).map(note => note.requestId));
    const local = messages.filter(m => !m.contextProject || m.contextProject === project.id);
    const foreignMessageIds = new Set(store.state.messages.filter(m => m.contextProject && m.contextProject !== project.id).map(m => m.id));
    // An explicitly linked Slack replacement can be on a different ticket.
    const projectState = { ...store.state, project, messages: store.state.messages.filter(m => !m.contextProject || m.contextProject === project.id) };
    const scoped = { ...projectState, messages: local.filter(m => m.ticket === ticket) };
    const thread = local.filter(m => m.id !== current?.id && m.status !== 'queued' &&
        (m.ticket === ticket || !m.ticket && m.from === 'human' && projectSources.has(m.id)));
    const recent = new Set(thread.filter(m => m.from !== 'human' && m.status === 'answered').slice(-4));
    const settled = new Set(scoped.messages.filter(m => (m.status === 'failed' || m.status === 'interrupted' || !certainReceipts(m)) &&
        (conversationResolved(scoped, m) ||
            (!m.actionId?.startsWith('message:') || !foreignMessageIds.has(m.actionId.slice(8))) &&
            settledSlackReadback(projectState, m))).map(m => m.id));
    const history = thread.filter(m => m.from === 'human' || recent.has(m) || m.question ||
        m.status !== 'answered' || m.error || !certainReceipts(m) ||
        m.receipts.some(r => r.action === 'conversation-readback') ||
        current?.actionId === 'message:' + m.requestId || current?.actionId === 'question:' + m.id ||
        m.from === 'pm' && (m.to !== 'pm' || m.recipients.length || sources.has(m.requestId))
    ).map(m => {
        const { timing: _timing, ...record } = m;
        if (m.ticket !== ticket || !settled.has(m.id) && !settled.has(m.requestId)) return record;
        const { receipts, error: _error, ...historical } = record;
        return { ...historical, settled: true, historicalReceiptIds: receipts.map(r => r.id) };
    });

    // A saved supersededBy flag alone cannot settle a send. Check its live proof each time.
    const requests = new Set(scoped.messages.map(m => m.requestId));
    for (const notice of scoped.coordination?.notices?.entries ?? []) if (ticket && notice.key === ticket) requests.add(notice.id);
    const original = current?.actionId?.startsWith('message:') ? current.actionId.slice(8) : '';
    if (original && (!current?.contextProject || current.contextProject === project.id) &&
        !foreignMessageIds.has(original)) requests.add(original);
    const deliveries = (scoped.slackDeliveries ?? []).filter(d => requests.has(d.requestId));
    const slack = deliveries.filter((d, index) => d.status !== 'confirmed' || index >= deliveries.length - 4 ||
        current?.actionId === 'message:' + d.requestId).map(d => {
        const replacement = supersedingDelivery(projectState, d);
        if (replacement) return { id: d.id, requestId: d.requestId, settled: true, replacementId: replacement.id, permalink: replacement.permalink };
        const { id, requestId, targetId, targetName, status, permalink, updatedAt, sessionId, error } = d;
        return { id, requestId, targetId, targetName, status, permalink, updatedAt, sessionId, error };
    });
    return { notes, history, slack };
}
