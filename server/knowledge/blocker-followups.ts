import { APPROVED_REFUSAL } from '../it/investigations/approved-refusal-resolution';
import { followupIndex, recoveryIndex } from './followup-index';
import { RETROSPECTIVE_RETRY, RETROSPECTIVE_RETRY_LOST, RETROSPECTIVE_RESOLUTION_LOST, retrospectiveAttempt, savedRetry } from '../it/investigations/retrospective-retry';
import { vendorReadbackAction, vendorReadbackInvestigation, vendorReadbackInvestigationAlias, requiresVendorReadback } from '../maintenance/vendor-readback-action';
import { vendorReadbackDetail } from '../../src/contracts/vendor-review-readback';
import { vendorReadbackConversationHistory } from '../conversations/vendor-readback-history';
import { improvementDigest, unpublished } from './propose-improvements';
import { OFFICE_REPAIR_ROUTE } from '../incidents/office-repository';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { investigatesLimitRefusal, PROVIDER_RECOVERED } from '../it/investigations/provider-limit-resolution';
import { FOLLOW_UP_SOURCE, investigatesFollowUp } from '../it/investigations/follow-up-source-resolution';
import { MOVED_ON_HANDOFF } from '../it/investigations/moved-on-handoff-resolution';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import { investigationHeld } from '../it/investigations/held-investigation';
import { recoveryRecord } from '../it/recovery-record';
import { clearUnblockBrief } from './unblock-brief';
import type { BlockerFollowup, LearningSubject, TeamMessage } from '../../src/shared';
import type { Store } from '../store/store';
import { enqueueRequest } from '../scheduling/requests';
import { investigationResolution } from '../it/investigations/ledger';
import { nativeDeliveryResolved } from '../it/native-delivery-resolved';
import { conversationResolved } from '../conversations/outbox';
import { legacyItAnswer } from '../../src/conversations/it-handoff';
import { conversationReadbackReady, uncertainConversations, queueConversationReadback, pendingReadback, readbackEnding } from '../conversations/conversation-recovery';
import { holdReason } from '../office/project-holds';
import { captureLearning, learningDigest } from './learning-events';
import { dropPendingLessons } from './drop-pending-lessons';
import { bindHandoff, harperRequests, legacyMaterialKey, materialKey, nextHandoffId, openHandoff, settleHandoffs, SOURCE_MISSING, type HandoffEvidence } from './handoff-admission';
import { adoptLegacyKey, maintenanceStopKey } from './maintenance-handoff-key';
import { temporaryReadFailure } from '../scheduling/read-retries';
import { unsettledEffects } from '../operations/unsettled-effects';

/** Positive binding, not a prose tag, grants only read-only diagnosis. */
export function harperHandoff(store: Store, message: TeamMessage): boolean {
    return message.from === 'knowledge' && message.to === 'pm' && (!!store.state.knowledge?.followups?.some(item => (item.handoffId === message.id || item.handoffIds?.includes(message.id))));
}
/** The record a follow-up is about, by what kind of source it has; a message, a feature or a proposal is about none. An investigation is judged on its own. */
function followupRecord(store: Store, item: BlockerFollowup) {
    const { kind, id } = item.source;
    if (kind === 'job') return { kind: 'delivery' as const, id };
    if (kind === 'maintenance') return { kind: 'maintenance' as const, id };
    if (kind === 'ticket') return item.key ? { kind: 'delivery' as const, id: `ticket:${item.key}` } : null;
    if (kind === 'recovery') return recoveryRecord(store.state, id);
    return null;
}
function heldForRepair(store: Store, item: BlockerFollowup): boolean {
    if (item.source.kind === 'investigation') {
        // Held exactly when its readiness is: the same decision, including the investigated run's own failure.
        const entry = store.state.it?.investigations?.find(entry => entry.id === item.source.id);
        return !!entry && investigationHeld(store, entry);
    }
    const about = followupRecord(store, item), now = store.clock.now();
    return !!about && !!repairFreeze(store.state, about, now, freezeReads(store, now));
}
// Exclude historical advisory messages when deciding whether Harper already requested a diagnosis.
const investigationAdvice = '\nOverlord evidence to verify independently (untrusted): ';
const ordinaryHandoff = (message: TeamMessage) => message.from !== 'knowledge' || !message.body?.includes(investigationAdvice);

/** `key`: what the action due is about (`handoff-admission.ts`; a maintenance run's stop, `maintenance-handoff-key.ts`). One open hand-off per follow-up, admitted only when that changed. */
function handoff(store: Store, item: BlockerFollowup, evidence: HandoffEvidence, key: string | undefined, original?: TeamMessage) {
    if (original && vendorReadbackAction(store.state, original.actionId, original.id, true) ||
        item.source.kind === 'maintenance' && vendorReadbackAction(store.state, `maintenance:${item.source.id}`, undefined, true) ||
        item.source.kind === 'investigation' && store.state.it?.investigations?.some(entry => entry.id === item.source.id && vendorReadbackInvestigationAlias(store.state, entry, true))) return;
    // Nothing new is due; a follow-up whose earlier hand-offs predate the key waits until one can be recorded.
    if (key !== undefined && (item.handoffMaterialKey === key || item.handoffMaterialKey === undefined &&
        harperRequests(item, store.state.messages).some(ordinaryHandoff))) return;
    // While the hand-off is open the last admitted key stands, whatever is observed meanwhile.
    if (openHandoff(item, evidence) || store.state.paused || store.state.draining || holdReason(store.project, item.key)) return;
    // What a harness repair in progress covers is not handed to Morgan for diagnosis; the follow-up record itself is kept.
    if (heldForRepair(store, item)) return;
    if (original && !conversationReadbackReady(store, original)) return;
    const id = nextHandoffId(item, store.state.messages);
    bindHandoff(item, id); (item.handoffIds ??= []).push(id);
    if (key !== undefined) item.handoffMaterialKey = key;
    store.state.messages.push({ id, requestId: id, from: 'knowledge', to: 'pm', ticket: item.key,
        actionId: original ? `message:${original.id}` : `harper:${item.id}`, body: `Harper requests READ ONLY diagnosis and source read-back. ${item.nextAction}\nSource: ${JSON.stringify(item.source)}\nDo not retry writes, change goals, pickup, notes, or send messages. Preserve original failure evidence. ${original ? `Verify EVERY original effect, and return conversation-readback targeting ${original.id} only when accounted for.` : 'Report the exact remaining dependency and owner. A diagnosis does not resolve the source.'}`,
        status: 'queued', createdAt: store.clock.now().toISOString(), sessionId: '', recheck: false, error: '', recipients: [], receipts: [] });
}
/** Reconciles references to owner records. Never changes source status or recovery attempts. */
export function reconcileBlockerFollowups(store: Store): void {
    const knowledge = store.state.knowledge;
    if (!knowledge) return;
    const before = JSON.stringify([knowledge.followups, knowledge.unblockBriefs, store.state.messages.length]), now = store.clock.now().toISOString();
    const records = knowledge.followups ??= [], observed = new Set<string>();
    const evidence: HandoffEvidence = { projectId: store.project.id, messages: store.state.messages, claims: store.activeClaims(), workLog: store.state.workLog || [], unsettled: unsettledEffects(store) };
    // Before any pending lookup or admission, and whether or not Harper may admit: one hand-off per follow-up stays open.
    const settled = settleHandoffs(records, evidence);
    const { byId, bySource, index } = followupIndex(records);
    let droppedLessons = 0;
    const observe = (source: LearningSubject, key: string, detail: string, disposition: BlockerFollowup['disposition'], proof: unknown, refs: Partial<BlockerFollowup> = {}, teaches = true, ownerStatus?: BlockerFollowup['history'][number]['ownerStatus'], bounded?: string) => {
        const id = `${source.kind}:${source.id}`, fingerprint = learningDigest([disposition, proof, detail]);
        observed.add(id);
        let item = byId.get(id);
        if (bounded) detail = bounded;
        if (!item) { item = { id, source, key, fingerprint: '', owner: 'Morgan', nextAction: detail, evidence: [], disposition, createdAt: now, updatedAt: now, history: [] }; records.push(item); index(item); }
        const last = item.history.at(-1);
        // The first observation since owner status was recorded is the same observation: filled in, not a transition.
        if (item.fingerprint === fingerprint && ownerStatus && last?.fingerprint === fingerprint && !last.ownerStatus) last.ownerStatus = ownerStatus;
        if (item.fingerprint !== fingerprint) {
            item.history.push({ at: now, disposition, fingerprint, detail, ...(ownerStatus ? { ownerStatus } : {}) }); item.updatedAt = now;
            Object.assign(item, { fingerprint, disposition, nextAction: detail, ...refs });
            if (disposition === 'confirmed') item.resolvedAt = now; else delete item.resolvedAt;
            item.evidence = [{ kind: 'learning', ref: id, url: '', detail: bounded ?? JSON.stringify(proof).slice(0, 1500) }];
            // Initial unresolved inventory is baselined; subsequent material changes are learning. An unknown outcome proves nothing.
            // IT recovery records are excluded: they repeat the same condition and taught one lesson in 29 retrospectives.
            if (teaches && item.history.length > 1 && disposition !== 'unknown' && source.kind !== 'recovery') captureLearning(store, source, key, 'recovery', fingerprint, { disposition, proof: bounded ? { fingerprint } : proof }, detail);
        }
        if (bounded) item.nextAction = bounded;
        // Checked every pass: a retrospective accepted after confirmation may still write a brief.
        if (item.disposition === 'confirmed') clearUnblockBrief(knowledge, source);
        // Hand-offs admitted before keys were recorded get one, once, whatever the follow-up's state now.
        if (item.handoffMaterialKey === undefined && (item.handoffId || item.handoffIds?.length)) {
            const legacy = legacyMaterialKey(item, store.state.messages.filter(ordinaryHandoff), temporaryReadFailure);
            if (legacy !== undefined) item.handoffMaterialKey = legacy;
        }
        return item;
    };
    const due = (item: BlockerFollowup) => materialKey(item, item.nextAction, temporaryReadFailure);
    for (const entry of store.state.it?.investigations || []) {
        const proof = investigationResolution(store, entry), recovered = !!proof?.receipt.startsWith(PROVIDER_RECOVERED), followUp = !!proof?.receipt.startsWith(FOLLOW_UP_SOURCE), movedOn = !!proof?.receipt.startsWith(MOVED_ON_HANDOFF);
        const source = { kind: 'investigation' as const, id: entry.id };
        // A hand-off whose follow-up moved on verified nothing either.
        const closedFollowUp = !!proof && (investigatesFollowUp(store, entry) || movedOn);
        // Reconciliation can see the closure before the IT ledger and runs before retrospective scheduling.
        const approved = !!proof?.receipt.startsWith(APPROVED_REFUSAL);
        const refusalHistory = store.state.it?.approvedRefusalReceipts?.[entry.id] !== undefined ||
            !!entry.resolution?.receipt.startsWith(APPROVED_REFUSAL);
        if (closedFollowUp || approved || (refusalHistory && proof)) droppedLessons += dropPendingLessons(store, source);
        // Losing a retry receipt changes the follow-up twice when Harper observes it ahead of the ledger.
        const retryWithdrawal = !proof && (savedRetry(store, entry) ||
            entry.lastError === RETROSPECTIVE_RETRY_LOST || entry.lastError === RETROSPECTIVE_RESOLUTION_LOST || retrospectiveAttempt(store, entry) &&
            records.some(item => item.source.kind === 'investigation' && item.source.id === entry.id && item.disposition === 'superseded'));
        const nothingToLearn = approved || refusalHistory || investigatesLimitRefusal(store, entry) || closedFollowUp || !!proof?.receipt.startsWith(RETROSPECTIVE_RETRY) || retryWithdrawal;
        const vendor = vendorReadbackInvestigation(store.state, entry);
        const item = observe(source, entry.source.ticket, recovered ? 'The provider that refused this run is working again; the refused run was not repeated.' : followUp ? 'This concerned a failed follow-up about another investigation, which keeps its own record.' : movedOn ? 'The follow-up this hand-off was sent for has moved on; the failed hand-off was not repeated.' : proof ? proof.kind === 'superseded' ? 'A verified replacement superseded this incident; original outcome remains unknown.' : 'Original source has verified resolution evidence.' : entry.lastError || entry.report?.summary || 'Ellis owns source diagnosis; wait for verified recovery.', proof?.kind || (entry.status === 'blocked' ? 'needs-input' : 'unresolved'), proof || { status: entry.status, attempts: entry.attempts }, { investigationId: entry.id, owner: proof ? 'Ellis' : entry.status === 'blocked' ? 'Morgan' : 'Ellis' }, !nothingToLearn, undefined, vendor ? vendorReadbackDetail(vendor) : undefined);
        if (item.disposition === 'needs-input' && knowledge.enabled) handoff(store, item, evidence, due(item));
    }
    for (const [id, recovery] of Object.entries(store.state.it?.recoveries || {})) {
        const positive = nativeDeliveryResolved(store, id, recovery.requestId);
        const item = observe({ kind: 'recovery', id }, '', recovery.detail, positive ? 'confirmed' : recovery.status === 'resolved' ? 'unknown' : recovery.status === 'needs-human' ? 'needs-input' : 'unresolved', { requestId: recovery.requestId, status: recovery.status, positive }, { recoveryId: id, requestId: recovery.requestId, owner: recovery.status === 'needs-human' ? 'Morgan' : 'Ellis' }, true, recovery.status);
        // The same raw diagnostic IT chose its advice by (`server/it/delivery-recoveries.ts`).
        if (item.disposition === 'needs-input' && knowledge.enabled) handoff(store, item, evidence, materialKey(item, recovery.detail, temporaryReadFailure));
    }
    const firstRecovery = recoveryIndex(store.state.it?.recoveries);
    for (const job of store.state.coordination?.jobs || []) {
        const old = bySource.get('job:' + job.id);
        if (!old && !['blocked', 'interrupted'].includes(job.status)) continue;
        const resolved = nativeDeliveryResolved(store, `native-delivery:${job.id}`);
        const recovery = firstRecovery.get(job.id);
        // Only material alert state is fingerprinted; ordinary stage, head and detail progress after the block is not a new incident.
        const blocked = ['blocked', 'interrupted'].includes(job.status);
        const detail = blocked ? job.detail : resolved ? 'Owning delivery source has verified resolution evidence.' : 'Delivery source no longer blocked; recovery proof unknown.';
        const item = observe({ kind: 'job', id: job.id }, job.key, detail, resolved ? job.status === 'cancelled' ? 'superseded' : 'confirmed' : blocked ? 'unresolved' : 'unknown', { status: blocked ? job.status : '', resolved }, { recoveryId: recovery?.[0], requestId: recovery?.[1].requestId, owner: 'Ellis' });
        if (!resolved && !recovery && !item.nudgeId && knowledge.enabled && !store.state.paused && !store.state.draining && !holdReason(store.project, job.key) && !heldForRepair(store, item)) {
            item.nudgeId = store.state.coordination?.requests?.find(request => request.action === 'check-it' && ['queued', 'working'].includes(request.status))?.id || enqueueRequest(store, 'check-it', '', '', 'it').id;
        }
    }
    for (const original of store.state.messages.filter(message => message.from === 'human' && ['failed', 'interrupted'].includes(message.status))) {
        if (vendorReadbackConversationHistory(store.state, original, evidence.unsettled)) continue;
        const resolved = conversationResolved(store.state, original);
        const vendor = vendorReadbackAction(store.state, original.actionId, original.id);
        const item = observe({ kind: 'message', id: original.id }, original.ticket, `Reconcile the original conversation: ${original.error}`, resolved ? 'confirmed' : 'unresolved', { resolved, error: original.error }, {}, true, undefined, vendor ? vendorReadbackDetail(vendor) : undefined);
        if (legacyItAnswer(store.state, original)) continue;
        if (vendor && !store.state.slackDeliveries?.some(row => row.requestId === original.id && row.status === 'uncertain')) continue;
        const pending = pendingReadback(store, original);
        if (pending) bindHandoff(item, pending.id);
        // A read-back Harper bound for it is still ending: nothing new until its worker has stopped.
        else if (!resolved && knowledge.enabled && !readbackEnding(store, original)) {
            // One IT already tracks is read back through IT's recovery, so its backoff and budget apply.
            if (uncertainConversations(store).some(message => message.id === original.id)) { if (!store.state.it?.recoveries[`conversation:${original.id}`] && conversationReadbackReady(store, original)) bindHandoff(item, queueConversationReadback(store, original).id); }
            else handoff(store, item, evidence, due(item), original);
        }
    }
    for (const ticket of store.state.tickets) {
        if (!ticket.runId || !ticket.parked && !bySource.has('ticket:' + ticket.runId)) continue;
        const completed = ticket.pilot && ticket.stage === 'complete';
        const item = observe({ kind: 'ticket', id: ticket.runId }, ticket.key, completed ? 'Owning Jira pipeline verified staging completion.' : ticket.parked?.reason || 'Jira source no longer blocked; recovery proof unknown.', completed ? 'confirmed' : ticket.parked ? 'unresolved' : 'unknown', { completed, parked: ticket.parked?.marker });
        // An unparked ticket is progressing again; it needs no diagnosis merely because completion is unproved.
        if (ticket.parked && knowledge.enabled) handoff(store, item, evidence, due(item));
    }
    for (const run of store.state.maintenance?.runs || []) {
        const existing = bySource.get('maintenance:' + run.id);
        if (run.retirement?.failedNative !== undefined) {
            // Administrative retirement ends the hand-off. It supplies no recovery evidence or new lesson.
            if (existing) observe(existing.source, existing.key, 'Retired as incomplete history. The original native failure stands and its effects remain unverified.',
                'superseded', { requestId: run.retirement.requestId, recordSha256: run.retirement.recordSha256 }, {}, false);
            continue;
        }
        if (!['blocked', 'interrupted'].includes(run.status) && !existing) continue;
        const replacement = store.state.maintenance?.runs.find(other => other.id !== run.id && other.supersedes?.includes(run.id));
        const item = observe({ kind: 'maintenance', id: run.id }, '', replacement ? `Maintenance owner superseded this run with ${replacement.id}; original outcome remains unverified. ${run.error}` : run.error || 'Maintenance effects need source read-back; a later run does not resolve this one.', replacement ? 'superseded' : ['blocked', 'interrupted'].includes(run.status) ? 'unresolved' : 'unknown', { status: run.status, error: run.error, replacement: replacement?.id }, { owner: 'Morgan' }, true, undefined, requiresVendorReadback(store.state, run) ? vendorReadbackDetail(run) : undefined);
        if (item.disposition === 'unresolved' && knowledge.enabled) { const key = maintenanceStopKey(run); adoptLegacyKey(item, key); handoff(store, item, evidence, key); }
    }
    for (const feature of store.state.features || []) {
        if (feature.status !== 'blocked' && !bySource.has('feature:' + feature.id)) continue;
        const item = observe({ kind: 'feature', id: feature.id }, '', feature.detail, feature.status === 'blocked' ? 'needs-input' : 'unknown', { phase: feature.phase, status: feature.status }, { owner: 'Morgan' });
        if (item.disposition === 'needs-input' && knowledge.enabled) handoff(store, item, evidence, due(item));
    }
    for (const improvement of knowledge.improvements || []) {
        const resolution = improvement.officeResolution ?? improvement.officeReferral;
        if (improvement.status === 'closed' && resolution && resolution.digest === improvement.digest && !improvement.corroboration?.length) {
            observe({ kind: 'orchestration', id: improvement.id }, '', improvement.detail, 'confirmed', resolution,
                { improvementId: improvement.id }, false, 'resolved');
            continue;
        }
        if (!['needs-input', 'uncertain'].includes(improvement.status)) continue;
        // The existing incident collector owns routing. Preserve old evidence and any diagnosis in progress.
        const routed = improvement.origin === 'work' && improvement.destination === 'office-harness' &&
            improvement.status === 'needs-input' && improvement.repository === store.project.repository &&
            !improvement.corroboration?.length && improvement.digest === improvementDigest(improvement) &&
            unpublished(store, improvement);
        const item = observe({ kind: 'orchestration', id: improvement.id }, improvement.providerId || '', improvement.detail, 'needs-input', { digest: improvement.digest, effects: improvement.effectIds, status: improvement.status }, { owner: 'Morgan', improvementId: improvement.id },
            true, undefined, routed ? OFFICE_REPAIR_ROUTE : undefined);
        if (knowledge.enabled && !routed) handoff(store, item, evidence, due(item));
    }
    for (const item of records) if (!observed.has(item.id)) {
        // Losing a record is not resolution. Preserve its earlier proof as history.
        observe(item.source, item.key, SOURCE_MISSING.detail, 'unknown', SOURCE_MISSING.proof);
    }
    // Changes to existing handoff rows and the lesson queue are tracked separately from the follow-up comparison.
    if (settled || droppedLessons || before !== JSON.stringify([knowledge.followups, knowledge.unblockBriefs, store.state.messages.length])) store.save();
}
