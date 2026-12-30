import { digest } from '../store/readback-evidence';
import { deliveryVisit, matchesDeliveryVisit } from '../../src/contracts/ticket-progress';
import { admitRecheck } from './recheck';
import { TriageChangeReply } from '../triage/settings';
import { ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackAction, vendorReadbackRoute } from '../maintenance/vendor-readback-action';
import { finishVendorReadbackAlias } from '../maintenance/pre-tool-vendor-readback';
import { supersedingDelivery } from './slack/supersession-proof';
import { projectOutbox } from './outbox';
import { currentOutbox } from './current-outbox';
import { z } from 'zod';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DATA } from '../office/config';
import { validTicket } from '../office/projects';
import { sanitize, sanitizeObject } from '../office/security';
import { ROLE_NAMES, type Role, type TeamMessage } from '../../src/shared';
import type { Engine } from '../scheduling/engine';
import type { Store } from '../store/store';
import { SlackRequestSchema } from './slack';
import { GoalReportSchema } from '../leadership/goal-reporting';
import { saveGoals, queueCTOHandoff, pumpCTO } from './cto-conversations';
import { queuedITMessage, pumpIT } from './it-conversations';
import { pumpKnowledge } from './knowledge-conversations';
import { pump } from './team-conversation-pump';
import { DiscussionHelp } from './discussion-help';
import { itQuestionSource } from '../../src/conversations/it-request';
import { legacyItAnswer } from '../../src/conversations/it-handoff';
export const MessageInput = z.object({ id: z.string().uuid(), role: z.enum(['pm', 'developer', 'lead', 'qa', 'cto', 'it', 'knowledge']).default('pm'), ticket: z.string().regex(/^([A-Z][A-Z0-9_]*-\d+)?$/).default(''), actionId: z.string().max(200).default(''), body: z.string().trim().min(1).max(6000), recheck: z.boolean().default(false), deliveryVisit: z.string().min(1).max(2048).optional(), recheckRevision: z.string().min(1).max(2048).optional(), slackReplacement: z.object({ originalDeliveryId: z.string().min(1).max(200), reason: z.string().trim().min(1).max(1000) }).strict().optional() }).strict();
export const GoalChangeSchema = z.object({ id: z.string(), expectedUpdatedAt: z.string(), project: z.string().min(1).max(80), title: z.string().min(1).max(200), detail: z.string().max(6000), priority: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]), status: z.enum(['idea', 'planned', 'active', 'blocked', 'done']) }).strict();
export const ReplySchema = z.object({ handoffProject: z.string(), pickupChange: TriageChangeReply.nullable(), reply: z.string().min(1), notifyRoles: z.array(z.enum(['pm', 'developer', 'lead', 'qa', 'cto', 'it'])).max(4), question: z.string(), goalChanges: z.array(GoalChangeSchema).max(12), slackRequests: z.array(SlackRequestSchema).max(1), notes: z.array(z.object({ summary: z.string().min(1), detail: z.string().min(1) }).strict()).max(8), receipts: z.array(z.object({ id: z.string(), action: z.string(), target: z.string(), verified: z.boolean(), uncertain: z.boolean(), detail: z.string() }).strict()) }).strict();
// The worker schema requires both fields. A saved reply without help requests no additional work.
export const ConversationResultSchema: z.ZodType<z.infer<typeof ReplySchema> & { goalReport?: z.infer<typeof GoalReportSchema> | null; help?: z.infer<typeof DiscussionHelp>[] }> = ReplySchema.extend({
    goalReport: GoalReportSchema.nullable(), help: z.array(DiscussionHelp).max(3).prefault([]),
});
export class Conversations {
    runningIT = false;
    runningKnowledge = false;
    knowledgeOwner = `knowledge-chat-${crypto.randomUUID()}`;
    itOwner = `it-chat-${crypto.randomUUID()}`;
    runningCTO = false;
    ctoOwner = `cto-chat-${crypto.randomUUID()}`;
    projectOffice?: (name: string) => Conversations;
    goalOffice?: (goalId: string) => Conversations;
    checkIT?: () => Promise<void>;
    running = false;
    owner = `conversation-${crypto.randomUUID()}`;
    constructor(public store: Store, public engine: Engine, public artifactsRoot = DATA) { }
    enqueue(input: unknown) {
        const data = MessageInput.parse(input), old = this.store.state.messages.find(m => m.id === data.id);
        if (old) {
            if (old.from !== 'human' || old.body !== sanitize(data.body) || old.submittedBodyDigest && old.submittedBodyDigest !== digest([data.id, data.body]) || old.to !== data.role || old.ticket !== data.ticket || old.actionId !== data.actionId || old.recheck !== data.recheck || old.deliveryVisit !== data.deliveryVisit || old.recheckTarget?.requestedRevision !== data.recheckRevision || JSON.stringify(old.slackReplacement) !== JSON.stringify(data.slackReplacement))
                throw new Error('Message ID already belongs to a different request');
            return old;
        }
        const original = data.actionId.startsWith('message:') && this.store.state.messages.find(m => m.id === data.actionId.slice(8));
        if (original && legacyItAnswer(this.store.state, original)) {
            const slackReadback = data.role === 'pm' && this.store.state.slackDeliveries?.some(delivery =>
                delivery.requestId === original.id && delivery.status === 'uncertain' && !supersedingDelivery(this.store.state, delivery));
            if (!slackReadback) throw new Error('Morgan’s answer is saved. Use the exact-message Ellis recovery command for this handoff.');
        }
        const admission = admitRecheck(this, data);
        const delivery = data.actionId.startsWith('ticket-job:');
        if (data.deliveryVisit && !delivery) throw new Error('Delivery changed. Refresh the outbox before replying.');
        if (data.slackReplacement && (data.role !== 'pm' || !this.store.state.slackDeliveries?.some(delivery => delivery.id === data.slackReplacement!.originalDeliveryId && delivery.status === 'uncertain' && !supersedingDelivery(this.store.state, delivery)))) throw new Error('Slack replacement requires a current uncertain delivery and a human request to Morgan');
        if (data.ticket) {
            if (!validTicket(this.store.project, data.ticket))
                throw new Error('Ticket belongs to another project');
            this.store.ticket(data.ticket);
        }
        if (data.actionId) {
            if (data.role !== 'it' && itQuestionSource(this.store.state, data.actionId))
                throw new Error('Only Ellis can answer this operational follow-up.');
            // A delivery action is validated against the outbox as served: the one Joe sees is the one accepted.
            const vendor = vendorReadbackAction(this.store.state, data.actionId);
            if (vendor && data.actionId === `maintenance:${vendor.id}` && (data.role !== 'pm' || !data.recheck || data.slackReplacement))
                throw new Error('Submit this read-back to Morgan through the original maintenance action.');
            const writerAction = delivery || /^(dependabot|major-reservation|merge-approval):/.test(data.actionId);
            const action = (admission?.outbox ?? (writerAction ? this.engine.agents.readWriterOutbox?.() ?? currentOutbox(this.store)
                : vendor ? currentOutbox(this.store) : projectOutbox(this.store.state))).find(a => a.id === data.actionId);
            if (!action || action.ticket !== data.ticket)
                throw new Error('Outbox item does not match this conversation');
            if (action.status === 'watching')
                throw new Error('The Office is tracking this item. Refresh the outbox before replying.');
            if (action.status !== 'open')
                throw new Error('This outbox item is already resolved. Refresh the outbox before replying.');
            if (delivery && (action.delivery?.visit || data.deliveryVisit)) {
                const job = this.store.state.coordination?.jobs?.find(job => action.id === 'ticket-job:' + job.id);
                if (!job || !matchesDeliveryVisit(data.deliveryVisit, action.delivery?.visit ?? deliveryVisit(this.store.project.id, job)))
                    throw new Error('Delivery changed. Refresh the outbox before replying.');
            }
        }
        if (this.store.state.messages.filter(m => m.status === 'queued' && m.from === 'human').length >= 20)
            throw new Error('There are already 20 messages waiting for the team');
        const m: TeamMessage = { id: data.id, requestId: data.id, from: 'human', to: data.role, ticket: data.ticket, actionId: data.actionId, body: sanitize(data.body), submittedBodyDigest: digest([data.id, data.body]), status: 'queued', createdAt: new Date().toISOString(), sessionId: '', recheck: data.recheck, ...(data.deliveryVisit && { deliveryVisit: data.deliveryVisit }), ...(admission && { recheckTarget: admission.target }), ...(data.slackReplacement ? { slackReplacement: data.slackReplacement } : {}), error: '', recipients: [], receipts: [] };
        return this.store.transaction(() => {
            // Keep the projected action used at admission so dispatch reads the same revision.
            if (admission) this.store.state.outbox = admission.outbox;
            this.store.state.messages.push(m);
            this.store.emit('message-queued', `Your message is waiting for ${ROLE_NAMES[m.to]}.`, m.to, m.ticket);
            return m;
        });
    }
    record(message: TeamMessage) {
        this.store.state.messages.push(message);
        this.store.emit('team-reply', `${ROLE_NAMES[message.from as Role]} replied${message.ticket ? ` about ${message.ticket}` : ''}.`, message.from as Role, message.ticket);
    }
    archive(requestId: string) {
        const dir = resolve(this.artifactsRoot, 'conversations');
        mkdirSync(dir, { recursive: true, mode: 0o700 });
        writeFileSync(resolve(dir, `${requestId}.json`), JSON.stringify(sanitizeObject(this.store.state.messages.filter(m => m.requestId === requestId)), null, 2), { mode: 0o600 });
    }
    saveGoals(changes: z.infer<typeof GoalChangeSchema>[], role: Role, requestId: string, routed = false) { return saveGoals.call(this, changes, role, requestId, routed); }
    queueCTOHandoff(human: TeamMessage, reply: z.infer<typeof ReplySchema>) { return queueCTOHandoff.call(this, human, reply); }
    async pumpCTO(id?: string) { return pumpCTO.call(this, id); }
    queuedITMessage(message: TeamMessage) { return queuedITMessage(this.store.state, message); }
    async pumpIT(id?: string) { return pumpIT.call(this, id); }
    async pumpKnowledge(id?: string) { return pumpKnowledge.call(this, id); }
    finishScopedVendorAlias(message: TeamMessage) {
        const run = vendorReadbackAction(this.store.state, message.actionId, message.id, true);
        if (!run) return false;
        const unavailable = vendorReadbackRoute(this.store.state, run)?.mode === 'ordinary-unowned';
        finishVendorReadbackAlias(this.store, message, run, unavailable ? ORDINARY_VENDOR_WORKER_UNAVAILABLE : undefined);
        return true;
    }
    async pump(id?: string) { return pump.call(this, id); }
}
