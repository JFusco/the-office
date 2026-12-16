import type { Finding, MaintenanceRun, TeamMessage, Ticket, TicketJob } from '../../../src/shared';
import { conversationResolved } from '../../conversations/outbox';
import { settledSlackReadback } from '../../conversations/slack/settled-readback';
import { supersedingDelivery } from '../../conversations/slack/supersession-proof';
import { outstandingBoardUpdates } from '../../github/chat-delivery';
import { historicalQAInterruptions } from '../../jira-azure/prompts/ticket-history';
import { findingsOwedToRetest } from '../../jira-azure/qa/retest-dispositions';
import { settledReceiptNote, supersededReceipt } from '../../jira-azure/superseded-receipts';
import type { Store } from '../../store/store';

function conversationHistory(store: Store, message: TeamMessage) {
    const local = (m: TeamMessage) => !m.contextProject || m.contextProject === store.project.id;
    if (!local(message)) return;
    // A replacement may explicitly cite a ticketless original from a different thread.
    // Prove settlement against this project, but expose only this conversation.
    const projectState = { ...store.state, project: store.project, messages: store.state.messages.filter(local) };
    const messages = projectState.messages.filter(m => m.ticket === message.ticket);
    const scoped = { ...store.state, project: store.project, messages };
    const requestId = message.requestId || message.id;
    const original = message.actionId?.startsWith('message:') ? message.actionId.slice(8) : '';
    const foreignOriginal = !!original && store.state.messages.some(m => m.id === original && !local(m));
    const targets = new Set([message.id, requestId]);
    if (original && !foreignOriginal) targets.add(original);
    const slack = (projectState.slackDeliveries || []).filter(d =>
        targets.has(d.requestId) && d.status !== 'confirmed' && !supersedingDelivery(projectState, d)
    ).map(({ id, requestId, status, targetType, targetId, workspaceId, channelId, messageTs, permalink, sessionId, createdAt, rereadRevision, error }) =>
        ({ id, requestId, status, targetType, targetId, workspaceId, channelId, messageTs, permalink, sessionId, createdAt, rereadRevision, error }));
    const settled = conversationResolved(scoped, message) || !foreignOriginal && settledSlackReadback(projectState, message);
    const replies = message.to === 'pm' ? messages.filter(m => m.id !== message.id &&
        m.requestId === requestId && m.from === 'pm' && m.to === 'pm' && m.status === 'answered') : [];
    const receipts = settled ? [] : [message, ...replies].flatMap(m => (m.receipts || []).filter(r => !r.verified || r.uncertain));
    return { receipts, slackDeliveries: slack.length ? slack : undefined };
}

/** Only the original thread or explicitly named ticket can supply human instructions.
 * A maintenance run and its checkpoint share evidence only via the run's own steps. */
export function sourceHistory(store: Store, job?: TicketJob, run?: MaintenanceRun, ticket?: Ticket, message?: TeamMessage) {
    const key = job?.key || ticket?.key;
    const corrections = store.state.messages.filter(m => m.from === 'human' &&
        (!m.contextProject || m.contextProject === store.project.id) &&
        (key && m.ticket === key || message?.requestId && m.requestId === message.requestId))
        .map(({ id, body, createdAt }) => ({ id, body, createdAt }));
    const historical = ticket ? historicalQAInterruptions(store, ticket) : [];
    const qaHistory = (ticket?.qaHistory || []).map(({ stage, result }) => ({ stage, result: {
        ...result, receipts: (result.receipts || []).filter(r => !historical.some(h => h.stage === stage && h.attemptId === r.id)),
    } }));
    const stages = [
        ...(job?.steps || []), ...(run?.steps || []),
        ...(ticket?.implementationContinuation ? [{ stage: 'implement', result: ticket.implementationContinuation.originalResult }] : []),
        ...(ticket?.progressUpdates || []), ...qaHistory,
        ...Object.entries(ticket?.results || {}).flatMap(([stage, result]) => result ? [{ stage, result }] : []),
    ];
    const receipts = stages.flatMap(({ stage, result }) =>
        (result.receipts || []).filter(r => (!r.verified || r.uncertain) &&
            !(ticket?.results && supersededReceipt(ticket, r))).map(receipt => ({ stage, receipt })));
    const conversation = message && conversationHistory(store, message);
    for (const receipt of conversation?.receipts || []) receipts.push({ stage: 'conversation', receipt });
    const evidence = new Set(ticket?.evidence?.map(e => e.id));
    const findings = new Map<string, Finding>();
    for (const { result } of stages) {
        if ('evidence' in result) for (const e of result.evidence || []) evidence.add(e.id);
        if ('findings' in result) for (const finding of result.findings || []) findings.set(finding.id, finding);
    }
    for (const finding of ticket?.findings || []) findings.set(finding.id, finding);
    const retestFindingIds = ticket?.stage === 'retest' ? findingsOwedToRetest(ticket) : [];
    return {
        corrections, settlement: ticket?.results && settledReceiptNote(ticket) || undefined,
        decisions: job?.decisions || run?.decisions || ticket?.decisions,
        resolvedDecision: ticket?.resolvedDecision, mergeApprovalRequired: job?.mergeApprovalRequired,
        mergeAuthorization: job?.mergeAuthorization, receipts, evidenceIds: [...evidence],
        findings: [...findings.values()].filter(f => f.status !== 'verified'),
        historicalQAInterruptions: historical.length ? historical : undefined,
        boardUpdates: job && outstandingBoardUpdates(job),
        slackDeliveries: conversation?.slackDeliveries,
        pendingFindingIds: job?.repairCycle?.pendingFindingIds.length ? job.repairCycle.pendingFindingIds : undefined,
        retestFindingIds: retestFindingIds.length ? retestFindingIds : undefined,
    };
}
