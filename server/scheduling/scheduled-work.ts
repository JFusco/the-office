import { guardCheckoutClaim } from './checkout-claim';
import { wikiWriterWait } from '../delivery/recovery/wiki-base/ownership';
import { scheduledLessonCoverage } from '../knowledge/scheduled-lesson-coverage';
import { scheduledAuthority } from '../triage/work-authority';
import { alertWriterWait } from '../delivery/intake/dependabot/writer-wait';
import { vendorReadbackConversationHistory } from '../conversations/vendor-readback-history';
import { vendorReadbackDetail } from '../../src/contracts/vendor-review-readback';
import { localVendorReadback, requiresVendorReadback, vendorReadbackAction } from '../maintenance/vendor-readback-action';
import { finishVendorReadbackAlias } from '../maintenance/pre-tool-vendor-readback';
import { sourceRechecked } from '../maintenance/source-recheck';
import { waitingForCard } from '../delivery/stopped-card/schedule';
import { queuedRetry } from '../delivery/attempts/retry-binding';
import { deliveryRetryDecision } from '../delivery/attempts/delivery-retry';
import { settledSlackReadback } from '../conversations/slack/settled-readback';
import { dueSlackReread, rereadUncertainSlack } from '../conversations/slack/reread-uncertain';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { operationsSlot } from './operations-slot';
import { scheduledOwnershipRead } from '../jira-azure/qa/scheduled-ownership-read';
import { freshOwnershipRead } from '../jira-azure/qa/fresh-ownership-read';
import { requestPriority } from '../operations/request-priority';
import { inventoryStartupWait } from './inventory-startup-wait';
import { gateRegisteredDelivery } from '../delivery/harness/delivery-eligibility';
import { scheduledCaptures } from '../features/handoff/scheduled-captures';
import { scheduledAssessments } from '../features/handoff/scheduled-assessments';
import { metadataRequestResolved } from '../delivery/recovery/pr-metadata-recovery';
import { scheduledInvestigations } from '../it/investigations/scheduled';
import { scheduledFeatures } from '../features/scheduled-features';
import { costLedger } from '../telemetry/cost-entries';
import { costPublishingEnabled, publishCost } from '../telemetry/cost-ledger';
import { dueCostReadback, readBackCost } from '../telemetry/cost-readback';
import { withGitHubSource } from '../github/call-scope';
import { publishableEntry } from '../time/publishable';
import { gateFeatureWork } from '../features/scheduling-gates';
import { deliveryRepairProjection } from '../../src/work/delivery-repair-projection';
import {closeoutRequestResolved,verifiedCloseoutCleanupRequest} from '../delivery/recovery/closeout/closeout-recovery-evidence';
import {scopeRepairRequestResolved} from '../delivery/recovery/scope-repair/scope-repair-readback';
import {preparationRequestResolved} from '../delivery/recovery/preparation/preparation-readback';
import { deliverySlot } from '../delivery/pipeline/stage-roles';
import type { ScheduledWork } from './scheduler';
import type { Store } from '../store/store';
import type { Engine } from './engine';
import type { Conversations } from '../conversations/conversations';
import type { Coordinator } from './coordination';
import { conversationResolved } from '../conversations/outbox';
import { readOnlyHistory } from '../conversations/recover-read-only';
import { itHandoffRecovered } from '../../src/conversations/it-handoff';
import { queuedITMessage } from '../conversations/it-conversations';
import { deferredPickup } from '../../src/work/pickup-state';
import { ROLE_NAMES, workKey, type WorkKind, type WorkEligibility } from '../../src/shared';
import { dependencyEligibility, validatePrerequisites, type DependencyStores } from '../delivery/pipeline/dependencies';
import { executeRequest, deterministicActions } from './requests';
import { dueReadback, readBackTime } from '../time/time-readback';
import { dueUnsent, releaseUnsent } from '../time/unsent-time';
import { TimeLedger } from '../time/time-ledger';
import { easternDay } from '../office/clock';
import { withAmendmentOwnership } from '../delivery/recovery/implementation/delivery-ownership';
import { scheduledRetrospectives } from '../knowledge/scheduled-retrospectives';
import { scheduledRollup, type RollupHooks } from '../knowledge/weekly-rollup';
import { stoppedReason } from './stopped-reason';
import { stopCause } from './stop-cause';
import { resolvedHandoffWait } from '../maintenance/superseded';
import { closedTicketReport, closedTicketRequest, finishedJobsRequest, retiredFollowup, settledNotice, supersededCheckpoint, supersededDeliveryRequest, supersededEvidenceRequest, supersededHandoff, supersededRun, touchesUnsettled, type UnsettledEffects } from '../operations/stale-records';
import { slackRequestSettled } from '../conversations/slack/supersession-proof';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { WorkRef } from '../../src/contracts/work';
export interface OfficeEntry {
    store: Store;
    engine: Engine;
    conversations: Conversations;
    coordinator?: Coordinator;
}
const eligible = (state: WorkEligibility['state'], reason: string, owner = 'Morgan', cause?: WorkEligibility['cause']): WorkEligibility => ({ state, reason, owner, nextCheckAt: null, ...(cause ? { cause } : {}) });
/** A record's own status, with stopped records explained by their saved error or detail (see stopped-reason.ts). */
const recordEligibility = (status: string, record: { detail?: unknown; error?: unknown } & Parameters<typeof stopCause>[0]): WorkEligibility => {
    if (status === 'queued') return eligible('runnable', 'Ready for scheduler claim');
    if (status === 'working') return eligible('running', 'Work is working');
    if (['completed', 'cancelled', 'answered', 'sent', 'reconciled', 'ready'].includes(status)) return eligible('terminal', `Work is ${status}`);
    if (['watching', 'held'].includes(status)) return eligible('waiting', `Work is ${status}`);
    const stopped = stoppedReason(status, record);
    // A status that names its own cause keeps it; what the harness recorded about the stop only fills in a bare one.
    return eligible('blocked', stopped.reason, 'Morgan', stopped.cause === 'unclassified' ? stopCause(record) ?? stopped.cause : stopped.cause);
};
/** One projection drives dispatch, queue counts, owner labels and next actions. */
/** Office-level inputs to Harper's lane: Avery's review status and the office proposal store. */
export interface KnowledgeOptions extends RollupHooks { context?:import('../knowledge/context').KnowledgeContext; dailyStatus?: (date: string) => string | undefined }
export function scheduledWork(entry: OfficeEntry, stores: DependencyStores, now = new Date(), lane = 'delivery', knowledge: KnowledgeOptions = {}): ScheduledWork[] {
    const { store, engine, conversations, coordinator } = entry;
    const items: ScheduledWork[] = [], c = store.state.coordination!;
    // Stale records the operations rules retired read as terminal history, their saved status untouched. A record
    // linked to a write that is still dispatching or uncertain stays stopped: only read-back settles it.
    let unsettled: UnsettledEffects | undefined;
    const history = (reason: string | undefined, ...refs: [WorkRef['kind'], string][]): WorkEligibility | null => {
        if (!reason) return null;
        unsettled ??= unsettledEffects(store);
        return touchesUnsettled(unsettled, refs.map(([kind, id]) => ({ projectId: store.project.id, kind, id }))) ? null : eligible('terminal', reason);
    };
    const add = (kind: WorkKind, record: {
        id: string;
        status: string;
        timing?: import('../../src/shared').QueueTiming[];
        stageEnqueuedAt?: string;
        detail?: unknown;
        error?: unknown;
    }, stage: string, at: string, rank: number, execute: () => Promise<unknown>, condition?: WorkEligibility | null, timing?: ScheduledWork['timing'], current?: () => boolean) => {
        const authorityKind = stage === 'maintenance-readback' ? 'recovery' : kind;
        const authorized = () => (!current || current()) && scheduledAuthority(c, authorityKind, record.id, store.state);
        const status = record.status, eligibility = condition || recordEligibility(status, record);
        const own = eligibility.state !== 'terminal' && !authorized()
            ? eligible('waiting', 'This work is waiting for its original authorization', 'Morgan')
            : eligibility;
        items.push({ store, work: { projectId: store.project.id, kind, id: record.id }, stage, rank, enqueuedAt: record.stageEnqueuedAt || at, afterStage: () => {
                const pilotReview = kind === 'delivery' && stage === 'review' && 'technicalReviewWriter' in record && record.technicalReviewWriter;
                if (record.status === 'queued' && !pilotReview)
                    record.stageEnqueuedAt = store.clock.now().toISOString();
            }, timing, saveTiming: measurement => (record.timing ??= []).push(measurement),
            // A pause holds back only work that could still run or wait; finished work keeps its own terminal reading.
            eligibility: own.state !== 'terminal' && (store.state.paused || store.state.draining) ? eligible('blocked', store.state.draining ? 'Office is draining' : 'Project is paused', 'Morgan', 'paused') : own,
            claimEligible: authorized, identity: () => JSON.stringify([record.status, stage, 'head' in record ? record.head : null, 'stage' in record ? record.stage : null]),
            execute: current ? async () => { if (authorized()) await execute(); } : execute });
    };
    for (const message of store.state.messages.filter(message => ['human', 'cto', 'it', 'pm', 'knowledge'].includes(message.from))) {
        const messageLane = message.to === 'cto' ? 'cto' : message.to === 'it' ? 'it' : message.to === 'knowledge' ? 'knowledge' : 'delivery';
        if (messageLane !== lane) continue;
        const original = message.from === 'human' ? message : message.from === 'it' && message.actionId.startsWith('message:')
            ? store.state.messages.find(original => original.id === message.actionId.slice(8)) : undefined;
        // A settled duplicate never ran: a write of its ticket's delivery is not its own.
        const unstarted = supersededHandoff(message);
        const vendor = vendorReadbackAction(store.state, message.actionId, message.id);
        const queuedIT = messageLane === 'it' && message.status === 'queued' && !vendor;
        const historyForVendor = vendor && ['failed', 'interrupted'].includes(message.status) &&
            vendorReadbackConversationHistory(store.state, message, unsettled ??= unsettledEffects(store));
        add('conversation', message, `conversation:${message.to}`, message.createdAt, 3, () => vendor && ['cto', 'it', 'knowledge'].includes(message.to)
            ? Promise.resolve(finishVendorReadbackAlias(store, message, vendor)) : message.to === 'cto' ? conversations.pumpCTO(message.id) : message.to === 'it' ? conversations.pumpIT(message.id) : message.to === 'knowledge' ? conversations.pumpKnowledge(message.id) : conversations.pump(message.id),
            queuedIT && !queuedITMessage(store.state, message) ? eligible('blocked', 'Ellis’s conversation has no matching request or handoff', 'Ellis') :
            historyForVendor ? eligible('terminal', 'The maintenance read-back remains under its original Morgan action') : ['failed', 'interrupted'].includes(message.status) && original && conversationResolved(store.state, original) ? eligible('terminal', itHandoffRecovered(store.state, original) ? 'Ellis’s handoff was answered; original failure kept as history' : 'Original conversation has a verified read-back; failure history retained')
                // The same rule the outbox applies: a failed Slack read-back is history once its delivery is confirmed.
                : ['failed', 'interrupted'].includes(message.status) && settledSlackReadback(store.state, message) ? eligible('terminal', 'The Slack delivery this was about is confirmed; the failed request is kept as history') : history(readOnlyHistory(store, message, () => unsettled ??= unsettledEffects(store)) || retiredFollowup(message, store.state.messages) || closedTicketReport(message, store.state.tickets) || supersededEvidenceRequest(message, store.state.messages), ['conversation', message.id],
                ...(message.ticket && !unstarted ? (c.jobs || []).filter(job => job.key === message.ticket).map(job => ['delivery', job.id] as [WorkRef['kind'], string]) : [])));
        if (queuedIT) items.at(-1)!.claimEligible = () => {
            const queued = store.state.messages.find(row => row.id === message.id);
            return !!queued && queuedITMessage(store.state, queued);
        };
    }
    if (lane === 'it') items.push(...scheduledInvestigations(store, (prompt, schema, options) => engine.itAgents.run('it', prompt, schema, options), now));
    if (lane === 'knowledge') {
        const run: import('../knowledge/run-retrospective').KnowledgeRunner = (prompt, schema, opts) => engine.knowledgeAgents.run('knowledge', prompt, schema, opts);
        return withActiveClaims(store, lane, [...items, ...scheduledRetrospectives(store, run, now,knowledge.context,knowledge.propose), ...scheduledRollup(store, run, now, knowledge), ...scheduledLessonCoverage(store, run, engine.execute)]);
    }
    for (const request of c.requests || [])
        if ((deterministicActions.has(request.action) ? 'operations' : request.lane) === lane)
            add('reconciliation', request, request.action, request.requestedAt, requestPriority(request.action, request.action === 'cleanup-merged-candidate' && verifiedCloseoutCleanupRequest(store, request)), () => executeRequest(store, engine, coordinator!, request, conversations.checkIT),
                requestResolved(store, request) ? eligible('terminal', 'Same durable reconciliation completed; prior failure retained') :
                    // Native closeout writes are keyed to the GitHub issue under the native run id (request.head) as attempt.
                    history(closedTicketRequest(request, store.state.tickets) || finishedJobsRequest(request, c.jobs || []), ['reconciliation', request.id], ...(c.jobs || []).filter(job => job.key === request.key).map(job => ['delivery', job.id] as [WorkRef['kind'], string]),
                        ...(/^GH-\d+$/.test(request.key) ? [['issue', request.key.slice(3)] as [WorkRef['kind'], string]] : []), ...(request.head ? [['reconciliation', request.head] as [WorkRef['kind'], string]] : []))
                        ?? inventoryStartupWait(store, request, coordinator?.sessionBridge));
    // Applying the scope correction only rewrites the local ledger (publishing stays paused), so it may
    // run while the office is paused or draining: draining is how live work on affected tickets ends.
    for (const item of items) if (item.stage === 'apply-time-scope' && (store.state.paused || store.state.draining)) {
        item.allowPaused = true;
        const request = c.requests?.find(r => r.id === item.work.id);
        if (request?.status === 'queued') item.eligibility = eligible('runnable', 'Ledger-only correction may run while paused');
    }
    if (lane === 'operations') {
        items.push(...scheduledCaptures(entry, engine.captureEvidence));
        const publishingEnabled = store.project.provider === 'github' ? c.time?.githubField : !!c.time?.jiraActivatedAt && c.time.jiraEnabled !== false;
        // A pending day on a ticket with an unresolved publication waits, and does not block read-back.
        const pendingTime = c.time?.enabled && publishingEnabled && publishableEntry(c.time, store.project.provider, value => store.project.provider === 'github' || value.date < easternDay(now));
        if (pendingTime)
            add('reconciliation', { id: `time:${pendingTime.id}`, status: 'queued' }, 'time-publication', pendingTime.date, 3, () => withGitHubSource('time', () => new TimeLedger(store).sync(), { project: store.project.id }));
        const readback = !pendingTime && publishingEnabled && dueReadback(store, now);
        if (readback)
            add('reconciliation', { id: `time-readback:${readback.id}`, status: 'queued' }, 'time-readback', readback.createdAt, 3, () => withGitHubSource('time', () => readBackTime(store, readback.id), { project: store.project.id }));
        // A day that failed before any write has nothing to read back: it is returned to pending, paced and bounded.
        const unsent = !pendingTime && !readback && publishingEnabled && dueUnsent(store, now);
        if (unsent)
            add('reconciliation', { id: `time-unsent:${unsent.id}:${unsent.unsentReleases || 0}`, status: 'queued' }, 'time-unsent', unsent.date, 3, async () => withGitHubSource('time', () => releaseUnsent(store, unsent.id), { project: store.project.id }));
        // Cost publication and its read-back are independent of hours and of each other.
        const pendingCost = costPublishingEnabled(store) && costLedger(store)?.entries.find(entry => entry.status === 'pending');
        if (pendingCost)
            add('reconciliation', { id: `cost:${pendingCost.key}`, status: 'queued' }, 'cost-publication', pendingCost.updatedAt, 3, () => withGitHubSource('cost', () => publishCost(store), { project: store.project.id }));
        const costReadback = dueCostReadback(store, now);
        if (costReadback)
            add('reconciliation', { id: `cost-readback:${costReadback.key}`, status: 'queued' }, 'cost-readback', costReadback.updatedAt, 3, () => withGitHubSource('cost', () => readBackCost(store, costReadback.key), { project: store.project.id }));
        // One project's own operations do not wait behind another project's.
        for (const item of items) item.slot = operationsSlot(item.stage);
        return withActiveClaims(store, lane, gateRegisteredDelivery(store, gateFeatureWork(store, items)));
    }
    if (lane !== 'delivery')
        return withActiveClaims(store, lane, gateRegisteredDelivery(store, gateFeatureWork(store, items)));
    items.push(...scheduledFeatures(entry), ...scheduledAssessments(entry, now));
    for (const job of c.jobs || []) {
        const dependencyAt = (at: Date) => {
            const prerequisites = job.prerequisites || [];
            const validation = validatePrerequisites(prerequisites, { projectId: store.project.id, kind: 'delivery', id: job.id }, stores);
            return validation ? eligible('blocked', validation, 'Morgan', 'dependency') : dependencyEligibility(prerequisites, stores, at);
        };
        const dependency = dependencyAt(now);
        const repair=deliveryRepairProjection(job),retryAt=repair&&'retryAt' in repair?repair.retryAt:undefined;
        const ownershipWait = () => wikiWriterWait(store,job,coordinator?.sessionBridge);
        const quotaWait = engine?.agents?.quota?.wait(store,job,now);
        const timeWait=job.status==='queued'&&retryAt&&Date.parse(retryAt)>now.getTime()?{...eligible('waiting',repair?.next||'Recorded source retry backoff is active',repair?.owner||'Alex'),nextCheckAt:retryAt}:null;
        const currentOwnership = () => {
            const inventory = coordinator!.sessionBridge?.forProject(store, job.key, job.id);
            if (!inventory) throw new Error('Amendment ownership inventory is unavailable');
            return inventory;
        };
        // A finished job reads by its own status: its recorded prerequisite no longer gates anything.
        add('delivery', job, job.stage, job.requestedAt, job.stage === 'closeout' && !!job.mergeCommit ? 0 : deliveryRepairProjection(job)?.rank || (job.repairReason && job.repairReason !== 'source' || (job.prerequisites?.length && !dependency) ? 1 : 3), () => withAmendmentOwnership(async () => {
            await coordinator!.sessionBridge?.refresh();
            return currentOwnership();
        }, () => coordinator!.pump({ kind: 'delivery', id: job.id })), ['completed', 'cancelled'].includes(job.status) ? null : dependency || quotaWait || timeWait || alertWriterWait(store, job, now) || (waitingForCard(job) ? eligible('waiting', 'Reconciling the stopped issue card', 'Morgan') : ownershipWait()), job.timing);
        items.at(-1)!.slot = deliverySlot(job);
        // A queued automatic retry is claimed only while its decision still holds; the planner withdraws it otherwise.
        items.at(-1)!.claimEligible = () => scheduledAuthority(c, 'delivery', job.id) && !alertWriterWait(store, job, store.clock.now()) && !engine?.agents?.quota?.wait(store,job,store.clock.now()) && !waitingForCard(job) && !ownershipWait() && (!queuedRetry(job) || deliveryRetryDecision(store, job, store.clock.now()).state === 'pending');
        guardCheckoutClaim(items.at(-1)!, job, () => !dependencyAt(store.clock.now()), coordinator);
    }
    for (const review of [...new Map(c.listener.reviews.map(review => [review.key, review])).values()].filter(review => !(c.jobs || []).some(job => job.key === review.key && job.status !== 'cancelled')))
        add('intake', review, 'assignment-review', review.queuedAt, 3, () => coordinator!.pump({ kind: 'intake', id: review.id }), review.prerequisiteError ? eligible('blocked', review.prerequisiteError, 'Morgan', 'dependency') : ['owned', 'held'].includes(review.status) && deferredPickup(store.state, review.key, defaultPickupStatus(store.project)) ? eligible('waiting', 'Backlog assignment is deferred until its pickup lane or an explicit Start') : null, review.timing);
    for (const checkpoint of c.checkpoints.filter(checkpoint => !store.state.maintenance?.runs.some(run => run.id === checkpoint.runId && run.retirement))) {
        const mirrored = vendorReadbackAction(store.state, `checkpoint:${checkpoint.id}`);
        const rechecked = sourceRechecked(store.state, checkpoint.runId);
        const ordinary = checkpoint.retryAt && Date.parse(checkpoint.retryAt) > now.getTime() ? eligible('waiting', 'Native retry backoff is active') :
            rechecked ? history(rechecked, ['checkpoint', checkpoint.id], ['maintenance', checkpoint.runId], ['delivery', checkpoint.runId]) :
                history(supersededCheckpoint(checkpoint, c.checkpoints) ?? (resolvedHandoffWait(store.state, checkpoint)
                    ? 'The prior handoff completed. The missed checkpoint stays in history.' : undefined), ['checkpoint', checkpoint.id], ['maintenance', checkpoint.runId]);
        const condition = !mirrored ? ordinary : mirrored.vendorReadback
            ? eligible('terminal', 'Earlier GitHub effects verified; this checkpoint remains incomplete')
            : { ...(ordinary ?? recordEligibility(checkpoint.status, checkpoint)), reason: vendorReadbackDetail(mirrored) };
        add('checkpoint', checkpoint, 'checkpoint', checkpoint.requestedAt, 3, () => coordinator!.pump({ kind: 'checkpoint', id: checkpoint.id }), condition);
    }
    for (const run of store.state.maintenance?.runs || []) {
        if (run.retirement) continue;
        const vendor = requiresVendorReadback(store.state, run);
        const adjudicated = vendor && ['blocked', 'interrupted'].includes(run.status) ? { ...recordEligibility(run.status, run), reason: vendorReadbackDetail(run) } : null;
        const rechecked = run.sourceRecheck && sourceRechecked(store.state, run.id);
        const previous = rechecked ? history(rechecked, ['maintenance', run.id], ['checkpoint', run.checkpointId!], ['delivery', run.id])
            : history(supersededRun(run, store.state.maintenance!.runs), ['maintenance', run.id]);
        add('maintenance', run, run.stage, run.requestedAt, 3, () => engine.drainMaintenance(run.id), adjudicated ?? previous, run.timing);
        if (run.blockerFollowup)
            add('continuation', { id: run.id, status: run.blockerFollowup.status, detail: run.blockerFollowup.detail }, 'repair-followup', run.requestedAt, 1, () => coordinator!.pump({ kind: 'followup', id: run.id }));
        if (!localVendorReadback(store.state, run, true) && run.readbackRetry && ['blocked', 'interrupted'].includes(run.status) && !run.readbackRetry.exhausted)
            add('reconciliation', { id: `recovery:${run.id}`, status: 'queued' }, 'maintenance-readback', run.requestedAt, 2, () => coordinator!.pump({ kind: 'recovery', id: run.id }), run.readbackRetry.nextAt && Date.parse(run.readbackRetry.nextAt) > now.getTime() ? eligible('waiting', 'Read retry backoff is active') : null);
    }
    for (const continuation of c.continuations || [])
        if (continuation.status === 'waiting' || continuation.status === 'queued')
            add('continuation', { id: continuation.id, status: 'queued' }, 'native-continuation', store.state.coordination!.checkpoints.find(checkpoint => checkpoint.id === continuation.checkpointId)?.requestedAt || '', 1, async () => {
                const gate = await (engine.maintenance as import('../maintenance/brain/brain-maintenance').BrainMaintenance).readStatus();
                const { validateNativeContinuation } = await import('../maintenance/continuations');
                if (validateNativeContinuation(continuation, gate)) {
                    continuation.status = 'completed';
                    continuation.nativeSlot = gate.completed!.slotDate;
                    continuation.detail = 'Existing native continuation verified; original and repair history retained.';
                    store.emit('continuation-completed', continuation.detail, 'pm', continuation.originalIssue);
                }
                else {
                    await coordinator!.resumeRepairedMaintenance();
                    continuation.nextCheckAt = new Date(Date.now() + 300000).toISOString();
                    store.save();
                }
            }, continuation.nextCheckAt && Date.parse(continuation.nextCheckAt) > now.getTime() ? eligible('waiting', 'Native gate backoff is active') : null);
    // A Slack delivery an earlier run of the service left unconfirmed is read back once per release, behind everything a person asked for.
    const slackReread = dueSlackReread(store);
    if (slackReread)
        add('reconciliation', { id: `slack-reread:${slackReread.id}`, status: 'queued' }, 'slack-reread', slackReread.updatedAt, 4, () => rereadUncertainSlack(conversations, slackReread.id));
    for (const notice of c.notices?.entries || [])
        add('notice', notice, notice.kind === 'goal' ? 'goal-completion-notice' : notice.kind === 'maintenance' ? 'maintenance-completion-notice' : 'merge-notice', notice.createdAt, 4, () => coordinator!.pump({ kind: 'notice', id: notice.id }),
            notice.status === 'uncertain' ? history(settledNotice(notice, slackRequestSettled(store.state, notice.id)), ['notice', notice.id]) : null);
    for (const request of store.state.deliveryQueue || []) {
        const read = scheduledOwnershipRead(store, engine, request, () => coordinator?.sessionBridge?.forProject(store, request.key, request.id),
            after => freshOwnershipRead(coordinator?.sessionBridge, store, request.key, request.id, after));
        if (read && scheduledAuthority(c, 'delivery', request.id, store.state)) items.push(read);
        else add('delivery', request, request.action, request.requestedAt, 3, () => engine.drainDelivery(request.id), 
            // Jira and Azure writes are keyed to the ticket, not to the request that made them.
            history(supersededDeliveryRequest(request, store.state.deliveryQueue!), ['delivery', request.id], ['delivery', request.key], ['delivery', `ticket:${request.key}`]));
    }
    for (const ticket of store.state.tickets.filter(ticket => ticket.pilot && !['complete', 'mailbox'].includes(ticket.stage) && !store.state.deliveryQueue?.some(request => request.key === ticket.key && ['queued', 'working'].includes(request.status) && scheduledAuthority(c, 'delivery', request.id, store.state)))) {
        let condition: WorkEligibility | null = ticket.activity === 'blocked' ? eligible('blocked', ticket.blocker, 'Morgan', stopCause(ticket)) : null;
        if (ticket.stage === 'ready-for-staging' && ticket.results['ready-for-staging']?.outcome === 'passed')
            condition = eligible('waiting', ticket.blocker || 'Waiting for staging deployment');
        if (ticket.stage === 'ci' && ticket.blocker)
            condition = eligible('waiting', ticket.blocker);
        const { runId, stage } = ticket;
        const current = () => store.state.tickets.includes(ticket) && ticket.runId === runId && ticket.stage === stage &&
            !store.state.deliveryQueue?.some(request => request.key === ticket.key && ['queued', 'working'].includes(request.status) &&
                scheduledAuthority(c, 'delivery', request.id, store.state));
        add('delivery', { id: `ticket:${ticket.key}`, status: ticket.activity === 'working' ? 'working' : 'queued' },
            stage, ticket.updated, 3, () => engine.run(ticket.key), condition, ticket.timing, current);
    }
    const mail = store.state.pendingMail;
    if (mail)
        add('mail', { id: mail.id || mail.requestedAt, status: 'queued' }, 'mailbox', mail.requestedAt, 3, () => engine.drainMail());
    return withActiveClaims(store, lane, gateRegisteredDelivery(store, gateFeatureWork(store, items)));
}

/** A persisted execution claim is authoritative while synthetic source rows change. */
function withActiveClaims(store: Store, lane: string, items: ScheduledWork[]): ScheduledWork[] {
    const indexed = new Map(items.map(item => [workKey(item.work), item]));
    for (const claim of store.activeClaims()) {
        if (claim.work.projectId !== store.project.id || (claim.lane || 'delivery') !== lane) continue;
        const worker = store.state.workLog?.slice().reverse().find(work => work.claimId === claim.id && ['running', 'stopping'].includes(work.status));
        const owner = worker ? ROLE_NAMES[worker.role] : 'Office';
        const eligibility = eligible('running', claim.status === 'stopping' || worker?.status === 'stopping' ? 'Waiting for confirmed process termination' : `${owner} is handling this stage`, owner);
        const current = indexed.get(workKey(claim.work));
        if (current) { current.stage = claim.stage; current.eligibility = eligibility; }
        else {
            const item: ScheduledWork = { store, work: claim.work, stage: claim.stage, rank: 3, enqueuedAt: claim.claimedAt, eligibility,
                identity: () => claim.id, execute: async () => { throw new Error('Claimed work is already executing'); } };
            items.push(item); indexed.set(workKey(claim.work), item);
        }
    }
    return items;
}

/** Only these idempotent read-back contracts reconcile earlier attempts of the exact same intent. */
function requestResolved(store: Store, request: import('../../src/shared').HarnessRequest): boolean {
    const c = store.state.coordination!;
    if (['queued', 'blocked', 'interrupted'].includes(request.status) && ['retry-checkpoint', 'reconcile-native-checkpoint'].includes(request.action)) {
        const checkpoint = c.checkpoints.find(checkpoint => checkpoint.id === request.key);
        const original = store.state.maintenance?.runs.find(run => run.id === checkpoint?.runId);
        return checkpoint?.status === 'completed' && !!original?.steps.some(step => ['checkpoint-native-readback', 'checkpoint-completion-readback'].includes(step.stage) &&
            step.result.outcome === 'passed' && step.result.receipts.some(receipt => ['native-checkpoint-readback', 'checkpoint-completion-readback'].includes(receipt.action) && receipt.verified && !receipt.uncertain));
    }
    if (!['blocked', 'interrupted'].includes(request.status)) return false;
    if (request.action === 'reconcile-pr-metadata') return metadataRequestResolved(store, request);
    if (request.action === 'reconcile-closeout') return closeoutRequestResolved(store,request);
    if (request.action === 'reconcile-scope-repair') return scopeRepairRequestResolved(store,request);
    if (request.action === 'reconcile-preparation') return preparationRequestResolved(store,request);
    if (request.action === 'reconcile-validation') {
        const job = c.jobs?.find(job => job.key === request.key && job.status !== 'cancelled');
        return !!job?.steps.some(step => step.stage === 'validate' && step.result.outcome === 'passed' && step.result.receipts.some(receipt => receipt.action === 'validation-readback' && receipt.target === request.head && receipt.verified && !receipt.uncertain)) && !!c.requests?.some(success => success.id !== request.id && success.action === request.action && success.key === request.key && success.head === request.head && success.status === 'completed');
    }
    if (request.action === 'apply-time-scope') return !!request.timeScope && c.time?.scopeCorrection?.expectedSha256 === request.head;
    if (request.action === 'correct-recovery-time') {
        const input = request.timeClassification;
        return !!input && input.expectedSha256 === request.head && input.workIds.every(id => store.state.workLog?.some(work => work.id === id && work.effortKind === 'administrative' && work.effortCorrection?.originalDigest === request.head)) && !!c.requests?.some(success => success.id !== request.id && success.action === request.action && success.head === request.head && success.status === 'completed' && success.timeClassification?.expectedSha256 === input.expectedSha256);
    }
    if (request.action === 'resume-discovery') {
        const job = c.jobs?.find(job => job.key === request.key && job.status !== 'cancelled');
        return !!job && [...(job.discoveryRecoveryHistory || []), ...(job.discoveryRecovery ? [job.discoveryRecovery] : [])].some(recovery => recovery.originalWorkId === request.head) && !!c.requests?.some(success => success.id !== request.id && success.action === request.action && success.key === request.key && success.head === request.head && success.status === 'completed' && !!request.discoveryResume && !!success.discoveryResume && success.discoveryResume?.workDigest === request.discoveryResume?.workDigest && success.discoveryResume?.jobDigest === request.discoveryResume?.jobDigest && success.discoveryResume?.scopeDigest === request.discoveryResume?.scopeDigest);
    }
    if (!['reconcile-native-refresh', 'reconcile-native-delivery', 'reconcile-implementation'].includes(request.action)) return false;
    return !!c.requests?.some(success => success.id !== request.id && success.status === 'completed' &&
        success.action === request.action && success.key === request.key && success.head === request.head &&
        Date.parse(success.requestedAt) >= Date.parse(request.requestedAt));
}
