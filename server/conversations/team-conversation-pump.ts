import { recoveryLanguage } from '../../src/work/recovery-language';
import { configureTriage } from '../triage/configure';
import { triageChange } from '../triage/settings';
import { quotaCheck } from '../github/quota-hold';
import { officeTime } from '../../src/contracts/office-time';
import { finishVendorReadbackAlias } from '../maintenance/pre-tool-vendor-readback';
import { vendorReadbackAction } from '../maintenance/vendor-readback-action';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { harperHandoff } from '../knowledge/blocker-followups';
import { readbackRequest } from './slack/readback-request';
import { assertConversationReadback } from './conversation-recovery';
import { dispatchRecheck, queueAnsweredRecheck } from './recheck';
import { certainReceipts } from '../../src/conversations/it-handoff';
import { deferredPickup } from '../../src/work/pickup-state';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { sanitize } from '../office/security';
import { ROLE_NAMES, type TeamMessage } from '../../src/shared';
import { SlackMessages } from './slack';
import { acceptedGoalReport, permitsGoalEvidenceReturn, queueCompletedGoalEvidenceReport } from '../leadership/goal-reporting';
import { uncertainEvidenceNotice } from '../leadership/uncertain-evidence-notice';
import { queueItHandoff } from './queue-it-handoff';
import type { Conversations } from './conversations';
import { consultDeliveryTeam, validateDiscussionHelp } from './discussion-help';

export async function pump(this: Conversations, id?: string) {
    if (!id && this.store.state.messages.some(m => !m.itHandoff && this.queuedITMessage(m)))
        return this.pumpIT();
    if (!id && !this.runningCTO && !this.engine.ctoAgents.active.size && this.store.state.messages.some(m => ['human', 'pm'].includes(m.from) && m.to === 'cto' && m.status === 'queued'))
        return this.pumpCTO();
    if (this.running || this.engine.busy || this.engine.agents.active.size || this.store.state.paused || this.store.state.intake.status === 'working' || this.store.state.nightlyDispatching)
        return;
    const message = this.store.state.messages.find(m => (m.from === 'human' || m.from === 'cto' || m.from === 'it' || m.from === 'knowledge') && !['cto', 'it', 'knowledge'].includes(m.to) && m.status === 'queued' && (!id || m.id === id));
    if (!message || !this.store.claim(this.owner))
        return;
    this.running = true;
    this.engine.busy = true;
    const heartbeat = setInterval(() => this.store.claim(this.owner), 20000);
    message.status = 'working';
    this.store.emit('message-started', `${ROLE_NAMES[message.to]} is reading your message.`, message.to, message.ticket);
    try {
        const check = dispatchRecheck(this, message);
        if (message.from === 'human' && !check && message.recheckTarget?.kind === 'slack')
            throw new Error('This check is no longer available. Refresh the outbox to see the current item.');
        const slack = new SlackMessages(this.store, this.engine.agents);
        if (message.actionId.startsWith('message:') && await readbackRequest(this, message, slack, check === 'slack')) return;
        const vendor = vendorReadbackAction(this.store.state, message.actionId, message.id);
        if (vendor) {
            if (check === 'maintenance' && !vendor.vendorReadback &&
                message.actionId === `maintenance:${vendor.id}` && !message.slackReplacement) {
                await this.engine.maintenance.reconcileVendorMessage(vendor, message);
            } else {
                finishVendorReadbackAlias(this.store, message, vendor);
            }
            return;
        }
        if (this.finishScopedVendorAlias(message)) return;
        if (message.from === 'human' && !check && (message.recheckTarget?.kind === 'maintenance' ||
            message.recheck && message.actionId.startsWith('maintenance:')))
            throw new Error('The original maintenance check is no longer available. No work was repeated.');
        if (deferredPickup(this.store.state, message.ticket, defaultPickupStatus(this.store.project)) && /^(assignment:|question:)/.test(message.actionId)) {
            this.record({ ...message, id: crypto.randomUUID(), from: 'pm', to: 'pm', body: `${message.ticket}'s earlier intake follow-up is deferred. No approval or new team work is due. It will wait for the configured pickup status or an explicit Start.`, status: 'answered', createdAt: new Date().toISOString(), recipients: [], receipts: [], recheck: false, error: '', question: '' });
            message.status = 'answered';
            this.store.emit('message-deferred', `${message.ticket}: stale intake follow-up closed; backlog remains deferred.`, 'pm', message.ticket);
            return;
        }
        if (check === 'maintenance') {
            // The read-back is the requested work. Do not spend a separate model
            // turn discussing it before dispatching the same reconciliation.
            const run = await this.engine.maintenance.reconcile(message.actionId.slice(12));
            const result = run.steps.at(-1)?.result;
            const body = run.followUpReadback?.summary ?? (run.issueHandoff && run.status === 'queued'
                ? 'The issue handoff was verified. The saved vendor findings are queued to continue.'
                : run.status === 'reconciled'
                    ? ['source-scan', 'source-scan-failed'].includes(run.stage)
                        ? 'The original scan stopped before maintenance work began. The maintenance check is still incomplete.'
                        : ['The Office checked the original maintenance run.', recoveryLanguage(result?.summary), 'The maintenance check is still incomplete.'].filter(Boolean).join(' ')
                    : 'Maintenance still needs follow-up. ' + recoveryLanguage(run.error));
            this.record({ ...message, id: crypto.randomUUID(), from: 'pm', to: 'pm', body, status: 'answered', createdAt: new Date().toISOString(), recipients: [], receipts: run.followUpReadback?.receipts ?? result?.receipts ?? [], recheck: false, error: '', question: '' });
            message.status = 'answered';
            this.store.emit('message-answered', 'Morgan read back the original maintenance run.', 'pm');
            return;
        }
        const reply = await this.engine.agents.followup(message.to, message);
        assertConversationReadback(message, reply);
        if (harperHandoff(this.store, message) && (reply.goalChanges.length || reply.slackRequests.length || reply.notes.length || reply.notifyRoles.length || reply.pickupChange || reply.handoffProject)) throw new Error('Harper follow-up authorizes read-only diagnosis only');
        if (harperHandoff(this.store, message) && message.actionId.startsWith('message:')) assertConversationReadback({ ...message, from: 'it' }, reply);
        message.sessionId = this.store.state.agents.find(a => a.id === message.to)?.sessionId || '';
        const goalReport = message.to === 'pm' ? acceptedGoalReport(this.store, reply.goalReport) : null;
        const evidenceReply = message.to === 'pm' && message.from === 'cto' && message.goalEvidenceRequest?.projectId === this.store.project.id;
        if (evidenceReply && (reply.goalChanges.length || reply.pickupChange || reply.slackRequests.length || reply.notifyRoles.some(role => role !== 'cto') || !goalReport || goalReport.goalIds.length !== message.goalEvidenceRequest!.goalIds.length || goalReport.goalIds.some(id => !message.goalEvidenceRequest!.goalIds.includes(id)))) throw new Error('Goal evidence follow-up requires an owning-project report and cannot change goals, delivery or providers');
        const answer: TeamMessage = { ...message, id: crypto.randomUUID(), from: message.to, to: message.to, body: reply.reply, status: 'answered', createdAt: new Date().toISOString(), recipients: message.from === 'human' && message.to === 'pm' ? [...new Set(reply.notifyRoles)].filter(r => r !== 'pm') : [], receipts: reply.receipts, ...(reply.readOnly !== undefined && { followupReadOnly: reply.readOnly }), recheck: false, error: '', question: reply.question };
        const goalReturn = !!goalReport && (!!message.goalEvidenceRequest || certainReceipts(answer)) && permitsGoalEvidenceReturn(this.store, message);
        if (goalReturn) answer.recipients = ['cto'];
        const notifyEllis = answer.recipients.includes('it');
        if (notifyEllis) answer.recipients = answer.recipients.filter(role => role !== 'it');
        if (!goalReport) answer.recipients = answer.recipients.filter(role => role !== 'cto');
        validateDiscussionHelp(answer.recipients, reply.help);
        if (reply.help?.length) answer.question = '';
        if (goalReport) answer.goalReport = goalReport;
        this.record(answer);
        // A follow-up that ran read-only (Harper's diagnosis hand-off, a CTO or IT request) cannot write, so an unverified or
        // uncertain receipt there is a read that failed or was unsettled, not a write to reconcile. The worker decided this before the run.
        if (!reply.readOnly && reply.receipts.some(r => !r.verified || r.uncertain))
            throw new Error('A ticket update could not be verified. Read back the saved session before another instruction; the update will not be replayed.');
        this.saveGoals(reply.goalChanges, message.to, message.id);
        if (reply.pickupChange) {
            if (message.to !== 'pm')
                throw new Error('Pickup configuration belongs to Morgan');
            const state = this.store.state.coordination;
            if (message.from !== 'human' || 'status' in reply.pickupChange) throw new Error('Automatic triage uses the fixed provider rule');
            if (!state?.triage) throw new Error('Automatic triage is unavailable for this project');
            await configureTriage({ store: this.store, state, execute: this.engine.execute }, triageChange(reply.pickupChange),
                quotaCheck(this.store.project, this.engine.quota));
        }
        if (reply.slackRequests.length) {
            if (message.to !== 'pm' || reply.question)
                throw new Error('Only Morgan can deliver a fully resolved Slack request');
            const delivery = await slack.send(message.id, reply.slackRequests[0]);
            this.record({ ...answer, id: crypto.randomUUID(), body: `Sent to ${delivery.targetName} on Slack and confirmed delivery.`, recipients: [], receipts: [{ id: delivery.id, action: 'slack-send', target: delivery.permalink, verified: true, uncertain: false, detail: `Verified Slack delivery to ${delivery.targetName}` }], sessionId: this.store.state.agents.find(a => a.id === 'pm')?.sessionId || '' });
        }
        if (message.to === 'pm' && reply.notes.length) {
            for (const note of reply.notes)
                this.store.state.projectNotes.push({ id: crypto.randomUUID(), ticket: message.ticket, ...note, requestId: message.id, createdAt: new Date().toISOString() });
            const path = resolve(this.artifactsRoot, 'project-notes.md');
            writeFileSync(path, '# Office project notes\n\n' + this.store.state.projectNotes.map(n => `## ${n.summary}\n\n${n.detail}\n\n${n.ticket || 'Office'} · ${officeTime(n.createdAt, 'second')} · Request ${n.requestId}\n`).join('\n'), { mode: 0o600 });
            answer.receipts.push({ id: crypto.randomUUID(), action: 'project-note', target: path, verified: true, uncertain: false, detail: `Saved ${reply.notes.length} project note${reply.notes.length === 1 ? '' : 's'}` });
            this.store.emit('project-notes-updated', 'Morgan updated the project notes.', 'pm', message.ticket);
        }
        if (answer.recipients.includes('cto')) {
            if (this.store.state.paused) throw new Error('Office paused during the handoff. Read the saved conversation before continuing.');
            this.store.state.lastHandoff = { at: new Date().toISOString(), from: 'pm', to: 'cto', ticket: message.ticket || 'Team message' };
            this.store.state.leadershipReports ??= [];
            this.store.state.leadershipReports.push({ id: crypto.randomUUID(), requestId: message.id, summary: reply.reply, ticket: message.ticket, createdAt: new Date().toISOString() });
            this.store.emit('message-handoff', `${ROLE_NAMES.pm} passed your message to ${ROLE_NAMES.cto}.`, 'cto', message.ticket);
            if (!goalReturn) {
                const id = `pm-report:${message.id}`;
                if (!this.store.state.messages.some(m => m.id === id))
                    this.store.state.messages.push({ ...message, id, requestId: id, to: 'cto', ticket: '', from: 'pm', contextProject: this.store.project.id, goalReport: goalReport!, actionId: '', recheck: false, recipients: [], receipts: [], sessionId: '', error: '', body: `${uncertainEvidenceNotice(answer.receipts)}Goal update for ${this.store.project.name}: ${goalReport!.summary}\nOwning project: ${this.store.project.id}. Goal IDs: ${goalReport!.goalIds.join(', ')}. Use only this project's delivery and PR evidence to assess these goals.\nJoe's request (context): ${message.body}`, status: 'queued', createdAt: new Date().toISOString() });
            }
        }
        if (answer.recipients.some(role => role !== 'cto')) await consultDeliveryTeam(this, message, answer, reply);
        this.store.transaction(() => {
            queueAnsweredRecheck(this, message);
            message.status = 'answered';
            if (goalReturn && answer.recipients.includes('cto')) queueCompletedGoalEvidenceReport(this.store, message.id);
            const queueEllis = notifyEllis && certainReceipts(answer);
            if (queueEllis) {
                answer.recipients.push('it');
                queueItHandoff(this.store, message, answer);
            }
            const followup = queueEllis ? ' and queued an operational follow-up for Ellis' : answer.recipients.length ? ' and informed the team' : '';
            this.store.emit('message-answered', `${ROLE_NAMES[message.to]} handled your message${followup}.`, message.to, message.ticket);
        });
    }
    catch (e) {
        message.status = 'failed';
        message.error = sanitize(String(e));
        message.sessionId = this.store.state.agents.find(a => a.id === message.to)?.sessionId || '';
        this.store.emit('message-failed', message.error, message.to, message.ticket);
    }
    finally {
        clearInterval(heartbeat);
        this.store.release(this.owner);
        this.engine.busy = false;
        this.running = false;
        this.archive(message.requestId);
        this.store.save();
    }
}
