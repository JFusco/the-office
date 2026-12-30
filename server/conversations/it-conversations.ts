import { dispatchRecheck } from './recheck';
import { sanitize } from '../office/security';
import type { OfficeSnapshot, TeamMessage } from '../../src/shared';
import { itFollowupSource, itReplyId } from '../../src/conversations/it-request';
import { itDisposition, isItHandoffReply, itHandoffReplyId, itHandoffSource } from '../../src/conversations/it-handoff';
import { currentAssignment } from '../workers/assignment-context';
import type { Conversations } from './conversations';

export function queuedITMessage(state: OfficeSnapshot, message: TeamMessage) {
    if (message.to !== 'it' || message.status !== 'queued') return false;
    if (message.itHandoff) {
        return state.messages.filter(row => row.id === message.id).length === 1 &&
            !!itHandoffSource(state, message) && !state.messages.some(row => isItHandoffReply(message, row));
    }
    return message.from === 'human' || message.from === 'pm' &&
        [...(state.coordination?.jobs || []), ...state.tickets].some(job => job.repairCycle?.diagnosisRequestId === message.id);
}

export async function pumpIT(this: Conversations, id?: string) {
    const agents = this.engine.itAgents;
    if (this.runningIT || agents.active.size || this.store.state.paused || this.store.state.draining)
        return;
    const assignment = currentAssignment();
    const message = this.store.state.messages.find(m => (!id || m.id === id) && this.queuedITMessage(m) && (!m.itHandoff ||
        assignment?.lane === 'it' && assignment.claim.lane === 'it' && assignment.claim.status === 'running' && assignment.claim.stage === 'conversation:it' &&
        assignment.claim.work.projectId === this.store.project.id && assignment.claim.work.kind === 'conversation' && assignment.claim.work.id === m.id));
    if (!message || !this.store.claim(this.itOwner, Date.now(), 'it-chat'))
        return;
    const handoff = message.itHandoff && itHandoffSource(this.store.state, message);
    this.runningIT = true;
    const heartbeat = setInterval(() => this.store.claim(this.itOwner, Date.now(), 'it-chat'), 20000);
    message.status = 'working';
    this.store.emit('message-started', 'Ellis is checking your operational question.', 'it', message.ticket);
    try {
        if (this.finishScopedVendorAlias(message)) return;
        if (message.recheck) {
            const prior = this.store.state.it?.checkedAt;
            let latest: string | undefined;
            if (dispatchRecheck(this, message) === 'it' && this.checkIT) {
                await this.checkIT();
                latest = this.store.state.it?.checkedAt;
            }
            if (!latest || !Number.isFinite(Date.parse(latest)) || prior && !(Date.parse(latest) > Date.parse(prior)))
                message.recheckNote = 'Ellis answered from the saved report. No new IT check finished.';
        }
        const reply = handoff ? await agents.followup('it', message, handoff.answer.body) : await agents.followup('it', message);
        if (reply.notifyRoles.some(r => r !== 'pm') || reply.goalChanges.length || reply.slackRequests.length || reply.notes.length || reply.pickupChange ||
            reply.receipts.some(r => !r.verified) || handoff && (reply.handoffProject || reply.goalReport))
            throw new Error('IT chat may report verified operational findings to Morgan, but cannot change delivery, goals, logins or external services');
        if (handoff) {
            const { original } = handoff, replyId = itHandoffReplyId(message.id);
            this.store.transaction(() => {
                if (itHandoffSource(this.store.state, message)?.answer !== handoff.answer) throw new Error('Ellis handoff no longer matches the saved answer');
                if (this.store.state.messages.some(row => isItHandoffReply(message, row))) throw new Error('Ellis handoff already has a reply');
                message.status = 'answered';
                message.sessionId = this.store.state.agents.find(a => a.id === 'it')?.sessionId || '';
                this.record({ id: replyId, itHandoff: message.itHandoff, requestId: original.id, from: 'it', to: 'pm', ticket: original.ticket, actionId: original.actionId,
                    body: reply.reply, status: 'answered', createdAt: this.store.clock.now().toISOString(), sessionId: message.sessionId,
                    recipients: [], receipts: reply.receipts, followupReadOnly: reply.readOnly, recheck: false, error: '', question: reply.question });
                this.store.emit('message-handoff-answered', 'Ellis replied to Morgan in the original conversation.', 'it', message.ticket);
            });
            return;
        }
        const answer: TeamMessage = { ...message, id: message.from === 'human' ? itReplyId(message.id) : crypto.randomUUID(), from: 'it', body: reply.reply, status: 'answered', createdAt: new Date().toISOString(), sessionId: this.store.state.agents.find(a => a.id === 'it')?.sessionId || '', recipients: reply.notifyRoles, receipts: reply.receipts, followupReadOnly: reply.readOnly, recheck: false, error: '', question: reply.question };
        this.record(answer);
        const target = itFollowupSource(this.store.state, message)?.original.id ?? message.id;
        const verified = itDisposition(answer, target) === 'answered';
        if (reply.notifyRoles.includes('pm'))
            this.store.state.messages.push({ ...message, id: `it-report:${message.id}`, requestId: `it-report:${message.id}`, from: 'it', to: 'pm', body: `Ellis's ${verified ? 'verified operational report' : 'operational update (evidence still needed)'}: ${reply.reply}\nJoe's request: ${message.body}`, status: 'queued', createdAt: new Date().toISOString(), ticket: message.ticket, actionId: '', recheck: false, recipients: [], receipts: [] });
        message.status = 'answered';
        message.sessionId = this.store.state.agents.find(a => a.id === 'it')?.sessionId || '';
        this.store.emit('message-answered', verified ? 'Ellis verified the operational answer.' : 'Ellis replied. The original question still needs evidence.', 'it', message.ticket);
    }
    catch (error) {
        message.status = 'failed';
        message.error = sanitize(String(error));
        this.store.emit('message-failed', message.error, 'it', message.ticket);
    }
    finally {
        clearInterval(heartbeat);
        this.store.release(this.itOwner);
        this.runningIT = false;
        this.archive(message.id);
        if (handoff && message.status === 'answered') this.archive(handoff.original.id);
        this.store.save();
    }
}
