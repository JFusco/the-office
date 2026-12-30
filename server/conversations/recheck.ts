import { conversationRecheck, originalSlackDelivery } from '../../src/conversations/recheck';
import type { HumanAction, Role, SlackDelivery, TeamMessage } from '../../src/shared';
import { featureGate } from '../features/enrollment-gate';
import { vendorReadbackRoute } from '../maintenance/vendor-readback-action';
import { holdReason } from '../office/project-holds';
import { enqueueRequest } from '../scheduling/requests';
import { digest } from '../store/readback-evidence';
import { scheduledAuthority } from '../triage/work-authority';
import { currentAssignment } from '../workers/assignment-context';
import type { Conversations } from './conversations';
import { currentOutbox } from './current-outbox';
import { slackFingerprint, supersedingDelivery } from './slack/supersession-proof';
import type { Store } from '../store/store';

/** Offer only pilot resumes that have current server authority. The browser cannot derive feature gates. */
export function resumablePilots(store: Store): Record<string, string> | undefined {
    const { project, state } = store;
    if (project.provider !== 'azure') return;
    const entries: [string, string][] = [];
    const claims = store.activeClaims();
    for (const { key, pilot, activity } of state.tickets) {
        if (!pilot || activity !== 'blocked') continue;
        const gate = featureGate(store, key);
        if (!gate.allowed || holdReason(project, key) ||
            state.coordination && !scheduledAuthority(state.coordination, 'delivery', 'ticket:' + key, state) ||
            claims.some(c => c.work.kind === 'delivery' && (c.work.id === 'ticket:' + key ||
                state.deliveryQueue?.some(r => r.key === key && r.id === c.work.id)))) continue;
        entries.push([key, gate.version]);
    }
    return Object.fromEntries(entries);
}

const unavailable = 'No check is available for this item. Refresh the outbox or send a message without a check.';
type Topic = { id: string; role: Role; recheck: boolean; ticket: string; actionId: string; recheckRevision?: string };

/** An independent confirmation can fill in the receipt after admission. Only this same send
 * may be acknowledged from the ledger. An actual lookup still needs the full revision below. */
function slackSubject(chat: Conversations, request: Pick<Topic, 'id' | 'ticket' | 'recheck'>, delivery: SlackDelivery) {
    const { project } = chat.store;
    return digest([project.id, project.provider, request.id, request.ticket, request.recheck, delivery.id, delivery.requestId,
        delivery.targetType, delivery.targetId, delivery.workspaceId, delivery.text, delivery.createdAt]);
}

/** Bind the offered action to its original evidence without copying provider text into the request. */
function target(chat: Conversations, input: Topic, outbox: HumanAction[], self?: TeamMessage) {
    const { store } = chat, { state, project } = store;
    if (state.project?.id !== project.id || state.project.provider !== project.provider || state.project.repository !== project.repository) return;
    const pilotResumes = resumablePilots(store);
    const route = conversationRecheck({ ...state, outbox, pilotResumes }, input, self);
    if (!route || input.recheckRevision !== undefined && input.recheckRevision !== route.revision) return;
    const { kind, revision } = route;
    const { actionId, ticket } = input;
    const subject = state.tickets.find(row => row.key === ticket);
    const owner = outbox.find(item => item.id === actionId);
    const facts: unknown[] = [input.id, input.recheck, revision, owner?.detail];
    if (kind === 'it' && !chat.checkIT) return;
    if (kind === 'slack') {
        const delivery = originalSlackDelivery(state, actionId.slice(8));
        if (!delivery || supersedingDelivery(state, delivery)) return;
        return { kind, revision, proof: digest([...facts, slackFingerprint(delivery)]), requestedRevision: input.recheckRevision,
            slackSubject: slackSubject(chat, input, delivery) };
    }
    if (kind === 'maintenance') {
        const run = state.maintenance!.runs.find(row => row.id === actionId.slice(12))!;
        const vendor = vendorReadbackRoute(state, run);
        if (vendor?.mode === 'ordinary-unowned' || store.activeClaims().some(claim => claim.work.id === run.id || claim.work.id === run.checkpointId)) return;
        facts.push(run.requestedAt, run.checkpointId, run.error, vendor);
        if (run.followUpEvidence || run.followUpReadback) facts.push(run.followUpEvidence, run.followUpReadback);
    }
    if (kind === 'pilot') facts.push(pilotResumes?.[ticket], subject?.blocker, subject?.stop);
    return { kind, revision, proof: digest(facts), requestedRevision: input.recheckRevision };
}

export function admitRecheck(chat: Conversations, input: Topic & { slackReplacement?: unknown }) {
    // An original Slack delivery has always been a verification-only reply, including older clients.
    const slack = input.actionId.startsWith('message:') && chat.store.state.slackDeliveries?.some(
        row => row.requestId === input.actionId.slice(8) && row.status === 'uncertain');
    if (!input.recheck && !slack && input.recheckRevision === undefined) return;
    if (input.slackReplacement || !input.recheck && !slack) throw new Error(unavailable);
    const outbox = currentOutbox(chat.store);
    const result = target(chat, input, outbox);
    if (!result) throw new Error(unavailable);
    return { target: result, outbox };
}

/** Old booleans never authorize work after an answer. Only existing dedicated readers retain their own guards. */
export function dispatchRecheck(chat: Conversations, message: TeamMessage) {
    const { store } = chat, { state } = store;
    const bound = message.recheckTarget;
    const slack = message.to === 'pm' && message.actionId.startsWith('message:') && originalSlackDelivery(state, message.actionId.slice(8));
    if (message.from !== 'human' || !bound && !message.recheck && !slack) return;
    const assignment = currentAssignment();
    if (message.status !== 'working' || message.id !== message.requestId || message.slackReplacement ||
        state.messages.filter(row => row.id === message.id).length !== 1 || !state.messages.includes(message) ||
        state.paused || state.draining || assignment && (assignment.claim.work.kind !== 'conversation' ||
            assignment.claim.work.id !== message.id || assignment.claim.work.projectId !== store.project.id ||
            assignment.claim.stage !== 'conversation:' + message.to ||
            !store.activeClaims().some(row => row.id === assignment.claim.id && row.status === 'running'))) return;
    if (bound?.kind === 'slack') {
        if (!slack || state.project?.id !== store.project.id || state.project.provider !== store.project.provider ||
            bound.slackSubject !== slackSubject(chat, message, slack)) return;
        if (slack.status === 'confirmed' || supersedingDelivery(state, slack)) return 'slack';
    }
    const current = target(chat, { ...message, role: message.to, recheckRevision: bound?.requestedRevision }, currentOutbox(store), message);
    if (bound) return current && current.kind === bound.kind && current.proof === bound.proof ? current.kind : undefined;
    if (current?.kind === 'it' || current?.kind === 'maintenance' || current?.kind === 'slack') return current.kind;
}

/** Invoked inside the transaction that finishes the conversation, while its claim is still held. */
export function queueAnsweredRecheck(chat: Conversations, message: TeamMessage) {
    if (message.from !== 'human' || !message.recheck) return;
    const kind = dispatchRecheck(chat, message);
    if (kind === 'pilot') chat.engine.requestDelivery(message.ticket, 'resume-ticket');
    else if (kind === 'intake') chat.engine.requestMail();
    else if (kind === 'github') enqueueRequest(chat.store, 'refresh');
    else message.recheckNote = 'Your message was answered. No check was queued.';
}
