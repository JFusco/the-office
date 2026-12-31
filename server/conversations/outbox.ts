import { recoveryLanguage } from '../../src/work/recovery-language';
import { githubCheckActivity } from '../../src/conversations/recheck';
import { officeTime } from '../../src/contracts/office-time';
import type { ChangeReader } from './pending-delivery-change';
import { reservationOutbox } from './reservation-outbox';
import { linkRepairEpisode, linkRepairPending } from '../delivery/repairs/bot-redo/link-wait';
import { activeImplementRefusal, refusalDetail } from '../../src/work/implement-refusal';
import { vendorReadbackDetail } from '../../src/contracts/vendor-review-readback';
import { localVendorReadback, requiresVendorReadback, vendorReadbackAction } from '../maintenance/vendor-readback-action';
import { ownerCompletionDetail } from '../../src/work/owner-completion-detail';
import { settledSlackReadback } from './slack/settled-readback';
import { digest } from '../store/readback-evidence';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import type { FreezeReads } from '../incidents/repair/freeze-reads';
import type { WorkRef } from '../../src/contracts/work';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { supersedingDelivery, slackRequestSettled } from './slack/supersession-proof';
import { deferredPickup } from '../../src/work/pickup-state';
import { checkpointSuperseded, maintenanceSuperseded } from '../maintenance/superseded';
import { sourceRechecked } from '../maintenance/source-recheck';
import { checkpointHasMaintenanceAlert, maintenanceNeedsHumanFollowup } from '../maintenance/follow-up-alerts';
import { stoppedFollowUpWithoutReport } from '../maintenance/follow-up-evidence';
import { mergeApprovalActionable, parkedProviderWait, publishedParkAction, readinessNeedsFollowup, readinessWait } from '../../src/work/work-summary';
import { stoppedDeliveryTitle, stopInstruction } from './stopped-delivery-title';
import { holdReason, topLevelHold } from '../office/project-holds';
import { readRetryPending } from '../scheduling/read-retries';
import { deliveryRetryPending, type RetryReads } from '../delivery/attempts/retry-pending';
import { decidedFor } from '../delivery/attempts/delivery-retry';
import { hoursReadbackPending } from '../time/readback-pending';
import { knowledgeOutbox } from '../knowledge/knowledge-outbox';
import { actionMatchesProject, azureInventoryMatchesProject, githubFailureMatchesProject, githubInventoryMatchesProject, ROLE_NAMES, STAGE_ROLE, type OfficeSnapshot, type HumanAction, type Role, type TeamMessage, type TicketJob } from '../../src/shared';
import { githubMailboxFailureMatchesProject, pendingGitHubMailbox } from '../../src/work/github-mailbox';
import { ctoInputRecovered } from './cto-input-resolution';
import { isSavedPlanFollowup } from '../../src/conversations/saved-plan-followup';
import { ownerStepItems, sameOwnerSteps } from './owner-step-items';
import { metadataParkAction } from './metadata-park-action';
import type { WriterRecoveryView } from '../../src/contracts/writer-restart';
import { providerProgressAction } from './provider-progress-action';
import { providerRefresh } from './provider-refresh';
import { capabilityBlockedReviews, latestReviews } from './capability-blocked';
import { BACKLOG_PROMOTION } from '../delivery/intake/backlog-promotion-ledger';
import { itRequest, trackedItQuestion } from '../../src/conversations/it-request';
import { itHandoffRecovered, itHandoffStanding, legacyItAnswer } from '../../src/conversations/it-handoff';
export function conversationResolved(state: OfficeSnapshot, message: TeamMessage): boolean {
    return legacyItAnswer(state, message) ? itHandoffRecovered(state, message) : priorConversationResolution(state, message);
}

/** Existing operator and read-back settlements still hold competing recovery admission. */
export function priorConversationResolution(state: OfficeSnapshot, message: TeamMessage): boolean {
    return !!message.resolvedBy || ctoInputRecovered(state, message) || state.messages.some(reply => reply.actionId === `message:${message.id}` && reply.from === 'pm' && reply.status === 'answered' &&
        reply.receipts.every(receipt => receipt.verified && !receipt.uncertain) &&
        reply.receipts.some(receipt => receipt.action === 'conversation-readback' && receipt.target === message.id && receipt.verified && !receipt.uncertain));
}
/** Backstop for a hang without a restart: adoption is a few provider calls, so one unfinished this long needs a look. */
export const ADOPTION_STALLED_MS = 5 * 60 * 1000;
export type WriterReads = (job: TicketJob) => WriterRecoveryView | undefined;
export type BacklogPromotionAction = { id: string; key: string; url: string; detail?: string };
export function backlogPromotionActionFields({ id, key, url, detail }: BacklogPromotionAction) {
    return { id, title: `Check whether ${key} moved to Ready`, detail: recoveryLanguage(detail || '') || 'The board has not confirmed the move. Check the card before moving it again.',
        role: 'pm' as const, ticket: key, url };
}

function retryingDelivery(state: OfficeSnapshot, job: TicketJob, at: Date, retries?: RetryReads) {
    return retries ? deliveryRetryPending(job, at, retries) && (!state.paused || !!job.retry?.nextAt)
        : !!job.retry?.nextAt || readRetryPending(job, at) && !state.paused;
}

function readinessFollowupVisible(state: OfficeSnapshot, job: TicketJob, at: Date, retries?: RetryReads) {
    return readinessNeedsFollowup(job) && !(retries ? retryingDelivery(state, job, at, retries) : !!job.retry?.nextAt);
}

/** The visibility test is shared with the incident collector for reservation coalescing. */
function deliveryStopKind(state: OfficeSnapshot, j: TicketJob, at: Date, reads?: FreezeReads, retries?: RetryReads) {
    if (parkedProviderWait(j)) return;
    const awaitingRepair = () => repairFreeze(state, { kind: 'delivery', id: j.id }, at, reads);
    const park = metadataParkAction(j);
    if (park && (j.parked!.published || !awaitingRepair())) return { kind: 'metadata', park } as const;
    if (j.status === 'blocked' && j.parked?.published && j.detail.startsWith('Decision needed')) return { kind: 'published' } as const;
    if (!['blocked', 'interrupted'].includes(j.status)) return;
    // Without the owning store's current decision the saved timer stands as before.
    if (!retryingDelivery(state, j, at, retries) && !linkRepairPending(state, j, at) && !awaitingRepair()) return { kind: 'stopped' } as const;
}

type ReservationReads = {
    activeWork: () => readonly WorkRef[];
    /** Optional incident-only source for the delivery stop visibility used to fold the adoption. */
    deliveryStops?: { reads: FreezeReads; retries: RetryReads } | null;
    keepAdoptionSeparate?: (deliveryId: string) => boolean;
};

// Reconcile a durable tray against observable work, never against an acknowledgement.
export function projectOutbox(state: OfficeSnapshot, at = new Date(), reads?: FreezeReads | Pick<FreezeReads, 'unsettled'> | null,
    retries?: RetryReads, writerReads?: WriterReads, vendorHistory?: (message: TeamMessage) => boolean,
    backlogPromotions?: BacklogPromotionAction[], reservationReads?: ReservationReads, pending?: ChangeReader): HumanAction[] {
    const outbox = (state.outbox || []).filter(action => actionMatchesProject(action, state.project)).map(a => ({ ...a }));
    const now = at.toISOString(), current = new Set<string>();
    // Work a harness repair in progress covers is not a person's to read back while that wait holds; its item returns when the wait ends.
    // Without the project's current writes and prerequisites to read, nothing is hidden.
    const freezeReads = reads && 'gated' in reads ? reads : undefined;
    const awaitingRepair = (kind: Parameters<typeof repairFreeze>[1]['kind'], id: string) => !!repairFreeze(state, { kind, id }, at, freezeReads);
    const retryReason = (j: TicketJob) => { const decision = retries?.(j); return decision && decidedFor(decision, j) && ['ineligible', 'exhausted'].includes(decision.state) ? `\nAutomatic retry: ${decision.reason}.` : ''; };
    function item(id: string, title: string, detail: string, role: Role, ticket = '', url = '', ownerSteps?: HumanAction['ownerSteps'], nextAction?: string,
        status: 'open' | 'watching' = 'open', githubMailbox?: HumanAction['githubMailbox']) {
        current.add(id);
        const old = outbox.find(a => a.id === id);
        if (old) {
            delete old.adoptionDecision;
            delete old.reservationDetail;
        }
        if (old && old.detail === detail && old.title === title && old.ticket === ticket && old.status === status &&
            old.nextAction === nextAction && sameOwnerSteps(old.ownerSteps, ownerSteps) &&
            old.githubMailbox?.project === githubMailbox?.project && old.githubMailbox?.repository === githubMailbox?.repository) return;
        // Reads can surface checkable items before any save. Bind the revision to the projected evidence
        // and the saved version it came from so independent reads produce the same revision.
        const projectedRevision = id === 'intake' || id === 'github' || /^(maintenance|ticket|question|message):/.test(id)
            ? { updatedAt: now, value: digest([old?.status, old?.updatedAt, title, detail, role, ticket, url, ownerSteps, nextAction,
                ...(githubMailbox ? [githubMailbox] : [])]) }
            : undefined;
        if (old)
            Object.assign(old, { title, detail, role, ticket, url, status, updatedAt: now, nextAction },
                ownerSteps && { ownerSteps }, projectedRevision && { projectedRevision }, githubMailbox && { githubMailbox });
        else
            outbox.unshift({ id, title, detail, role, ticket, url, status, createdAt: now, updatedAt: now,
                ...(projectedRevision && { projectedRevision }), ...(nextAction && { nextAction }), ...(ownerSteps && { ownerSteps }),
                ...(githubMailbox && { githubMailbox }) });
    }
    // A follow-up with steps only the owner can do is its own item; the others stay joined below.
    const { items: onlyYou, rest: itFollowUps } = ownerStepItems(state.it?.reports.at(-1)?.followUps.filter(f => f.owner === 'You') || []);
    for (const step of onlyYou)
        item(step.id, step.title, step.detail, 'pm', '', '', step.ownerSteps);
    const teamOwnsIT = (id: string) => state.it?.reports.at(-1)?.followUps.some(f => f.id === id && f.owner !== 'You');
    if (itFollowUps.length)
        item('it-followup', 'Ellis needs your help', itFollowUps.map(f => recoveryLanguage(f.detail)).join('\n'), 'pm');
    for (const decision of knowledgeOutbox(state, at))
        item(decision.id, decision.title, decision.detail, 'knowledge');
    if (state.coordination?.listener.error && !teamOwnsIT('assignment-listener'))
        item('assignment-listener', 'Restore assignment listening', state.coordination.listener.error, 'pm');
    // One owner for message:<request>. Projecting a failed conversation first would change the
    // same item's revision twice on every read, even while its Slack evidence is unchanged.
    const slackWarnings = (state.slackDeliveries ?? []).filter(d => d.status === 'uncertain' && !supersedingDelivery(state, d));
    const awaitingSlack = new Set(slackWarnings.map(d => d.requestId));
    for (const n of state.coordination?.notices?.entries || []) {
        if (!slackRequestSettled(state, n.id) && ['blocked', 'uncertain'].includes(n.status) && !awaitingSlack.has(n.id))
            item(`merge-notice:${n.id}`, n.kind === 'goal' ? `Check the Slack message about “${n.goalTitle}”` : n.kind === 'maintenance' ? 'Check the maintenance message on Slack' : `Check the Slack message about ${n.key}`, recoveryLanguage(n.detail), 'pm', n.key, n.prUrl);
    }
    for (const t of state.coordination?.time?.entries || [])
        // An hours write the Office is still reading back by itself is not yet a person's.
        if (t.status === 'uncertain' && !hoursReadbackPending(state.coordination?.time, t, at))
            item(`time:${t.id}`, `Check the recorded hours for ${t.key}`, recoveryLanguage(t.detail), 'pm', t.key, t.url);
    for (const c of state.coordination?.checkpoints || [])
        if (!state.maintenance?.runs.some(run => run.id === c.runId && run.retirement) && ['blocked', 'interrupted'].includes(c.status) && (c.repairResume?.needsFollowup || !state.maintenance?.runs.some(r => r.id === c.runId && !localVendorReadback(state, r, true) && (r.blockerFollowup || r.readbackRetry && !r.readbackRetry.exhausted && ['blocked', 'interrupted'].includes(r.status)))))
            if (!checkpointSuperseded(state, c) && !sourceRechecked(state, c.runId) && !checkpointHasMaintenanceAlert(state, c) && !awaitingRepair('checkpoint', c.id))
                item(`checkpoint:${c.id}`, 'The daily maintenance check stopped', c.detail, 'pm');
    for (const a of state.coordination?.alertIssues || [])
        // Tried again every poll; one that stays blocked past the stall time is worth a look.
        if (a.status === 'blocked' && at.getTime() - Date.parse(a.at) > ADOPTION_STALLED_MS)
            item(`dependabot-alert:${a.alert}`, `Dependabot alert #${a.alert} has no ticket yet`, a.detail, 'pm', a.issue ? `GH-${a.issue}` : '');
    for (const run of state.maintenance?.runs || []) {
        const followup = run.blockerFollowup;
        if (followup && ['blocked', 'interrupted'].includes(followup.status)) {
            const issue = followup.verifiedIssue || followup.issue;
            item(`maintenance-blocker:${run.id}`, 'Check whether the source repair reached the team', recoveryLanguage(followup.detail), 'pm', '', '', undefined,
                issue ? 'Check repair issue #' + issue + ' before starting a second repair.' :
                    'The repair has no confirmed issue yet. Check the original request before filing another.');
        }
    }
    const latest = latestReviews(state);
    for (const promotion of backlogPromotions ?? outbox.filter(action => action.id.startsWith(BACKLOG_PROMOTION) && action.status === 'open')
        .map(action => ({ id: action.id, key: action.ticket, detail: action.detail, url: action.url }))) {
        const { id, title, detail, role, ticket, url } = backlogPromotionActionFields(promotion);
        item(id, title, detail, role, ticket, url);
    }
    const capabilityBlocked = capabilityBlockedReviews(state, latest, id => awaitingRepair('intake', id));
    if (capabilityBlocked.length)
        item('ownership-capability', 'Office cannot check other active sessions', `New development is paused for ${capabilityBlocked.map(r => r.key).join(', ')} because the Office worker cannot read current Codex/Claude session ownership. This is an Office capability blocker, not a request for merge approval. Existing linked PRs continue through Sam.\n${capabilityBlocked.map(r => `${r.key}: ${r.detail}`).join('\n')}`, 'pm');
    for (const r of latest)
        if (!(state.project ? holdReason(state.project, r.key) : topLevelHold(r.key)) && ['blocked', 'interrupted'].includes(r.status) && !r.retry?.nextAt && !capabilityBlocked.includes(r) && !state.coordination?.jobs?.some(j => j.key === r.key && j.pr && j.status !== 'cancelled') && !awaitingRepair('intake', r.id))
            item(`assignment:${r.id}`, `${r.key} intake needs follow-up`, r.detail, 'pm', r.key, r.url);
    const { project, intake } = state;
    const previous = outbox.find(action => action.id === project?.provider);
    const observation = providerProgressAction(state, at, previous);
    const mailbox = (!previous?.observation || previous.status === 'resolved') &&
        firstGitHubMailbox(state, at);
    if (mailbox) {
        item('intake', 'Help Morgan check the mailbox', intake.error, 'pm', '', '', undefined, mailbox.nextAction, mailbox.status, mailbox.binding);
    } else if (project?.provider !== 'github' && intake.status === 'blocked' && intake.error) {
        item('intake', 'Help Morgan check the mailbox', intake.error, 'pm');
    }
    if (observation && !mailbox) {
        current.add(observation.id);
        if (previous) outbox[outbox.indexOf(previous)] = observation;
        else outbox.unshift(observation);
    }
    for (const run of state.maintenance?.runs || [])
        if ((maintenanceNeedsHumanFollowup(state, run, at) || maintenanceSuperseded(state, run) && stoppedFollowUpWithoutReport(state, run)) &&
            (requiresVendorReadback(state, run) || !awaitingRepair('maintenance', run.id))) {
            if (run.followUpReadback?.historical && maintenanceSuperseded(state, run) && !requiresVendorReadback(state, run))
                item(`maintenance:${run.id}`, 'Earlier maintenance was superseded', run.followUpReadback.summary,
                    'pm', '', '', undefined, 'A later run completed. The original report remains incomplete.', 'watching');
            else item(`maintenance:${run.id}`, `Check the unfinished maintenance run for ${state.project?.name || 'this project'}`,
                requiresVendorReadback(state, run) ? vendorReadbackDetail(run) : run.followUpReadback?.summary ?? `${run.stage}: ${recoveryLanguage(run.error)}`, 'pm');
        }
    for (const t of state.tickets) {
        if (t.activity === 'blocked' && t.blocker && !awaitingRepair('delivery', `ticket:${t.key}`))
            item(`ticket:${t.key}:${t.stage}`, isSavedPlanFollowup(t) ? `${t.key} needs Office follow-up` : `${t.key} needs your help`, t.blocker, STAGE_ROLE[t.stage], t.key, t.url);
        if (t.stage === 'ready-for-staging' && t.results['ready-for-staging']?.outcome === 'passed' && azureInventoryMatchesProject(state)) {
            const pr = state.azure.prs.find(p => p.id === t.prId);
            if (pr?.status === 'completed' && pr.mergeCommit) {
                const failed = state.azure.builds.find(b => b.commit === pr.mergeCommit && b.result === 'failed');
                if (failed)
                    item(`deployment:${t.key}`, `Check the failed rollout for ${t.key}`, `Azure build ${failed.id} failed for ${pr.mergeCommit}, the merged commit. Review its logs and arrange the pipeline/deployment handoff in Azure.`, 'pm', t.key, failed.url);
            }
            if (pr?.status === 'active') {
                const fresh = state.azure.observedAt && at.getTime() - Date.parse(state.azure.observedAt) < 150000;
                item(`merge:${t.key}`, pr.commit === t.commit && fresh ? `Review and merge ${t.key}` : `Recheck the PR for ${t.key}`, pr.commit === t.commit && fresh ? `The office completed its checks for ${t.commit.slice(0, 10)}. Review current PR ${t.prId} and its Azure policies before merging. The team will watch the deployment and test staging.` : `The PR head or Azure observation has changed since the office checks. Verify the current commit and policies before deciding whether to merge.`, 'pm', t.key, pr.url);
            }
        }
    }
    for (const j of state.coordination?.jobs || [])
        if (mergeApprovalActionable(j))
            item(`merge-approval:${j.id}`, `Approve PR #${j.pr} merge`, `${j.key}: Sam’s review passed for ${j.head}. Approve this specific head to queue the merge; the Office will recheck live GitHub requirements first.`, 'pm', j.key, j.prUrl);
    for (const j of state.coordination?.jobs || []) {
        const stop = deliveryStopKind(state, j, at, freezeReads, retries);
        if (stop?.kind === 'metadata')
            item(`ticket-job:${j.id}`, j.parked!.published ? stoppedDeliveryTitle(j) : stop.park.title, stop.park.detail, 'pm', j.key, j.prUrl);
        else if (stop?.kind === 'published') {
            const { reason, instruction } = j.parked!;
            // The lane a model park resumes from (`resume.ts`); without a project or a saved setting it is not known.
            const pickup = state.coordination?.pickup ?? (state.project ? { enabled: true, status: defaultPickupStatus(state.project) } : undefined);
            const next = publishedParkAction(j, pickup);
            const detail = instruction
                ? [reason, !reason.includes(instruction) && instruction].filter(Boolean).join('\n\n')
                : [reason, next].filter(Boolean).join('\n');
            item(`ticket-job:${j.id}`, stoppedDeliveryTitle(j), detail, 'pm', j.key, j.prUrl);
        }
        // A stop the Office retries by itself is not Joe's, from the moment it happens; retries are not planned while paused.
        else if (stop?.kind === 'stopped') {
            const writer = writerReads?.(j), refusal = activeImplementRefusal(j), change = pending?.(j);
            const detail = refusal ? refusalDetail(refusal, writer?.detail || j.detail) : writer?.detail || ownerCompletionDetail(j);
            item(`ticket-job:${j.id}`, writer && !change ? `${j.key} · ${writer.phase}` : stoppedDeliveryTitle(j, change),
                `${detail}${retryReason(j)}`, 'pm', j.key, j.prUrl, undefined, writer?.next || stopInstruction(j, change));
        }
    }
    for (const j of state.coordination?.jobs || [])
        if (j.candidateCleanup?.status === 'pending')
            item(`candidate-cleanup:${j.id}`, `Clean up ${j.key} worktree and branches`, `${j.candidateCleanup.detail}\nThe Office retries on each poll and never removes uncommitted work or a branch with an open PR. The Office checks any unconfirmed removal before continuing.`, 'pm', j.key, j.prUrl);
    for (const j of state.coordination?.jobs || [])
        if (readinessFollowupVisible(state, j, at, retries)) {
            const wait = readinessWait(j);
            item(`ticket-job:${j.id}`, `${j.key} needs team follow-up`, `${wait.summary}\n${wait.next}`, 'pm', j.key, j.prUrl);
        }
    for (const m of state.messages) {
        const reconciledSlackReadback = settledSlackReadback(state, m);
        const request = itRequest(state, m);
        if (request?.actionId && request.status !== 'answered') {
            const title = request.status === 'acknowledged' ? 'Ellis acknowledged your request' : 'Ellis still needs matching evidence';
            item(request.actionId, title, [m.body, request.question].filter(Boolean).join('\n'), 'it', m.ticket, '', undefined,
                'Ask Ellis to verify the original question or explain what is still missing.');
        }
        // A question about a ticket that has since been closed has nothing left to decide.
        if (m.question && !trackedItQuestion(state, m) && !state.tickets.some(t => t.key === m.ticket && t.status === 'closed') && !deferredPickup(state, m.ticket, state.project ? defaultPickupStatus(state.project) : undefined) && !state.messages.some(reply => reply.from === 'human' && reply.actionId === `question:${m.id}` && reply.status === 'answered'))
            item(`question:${m.id}`, `${m.from === 'human' ? 'Morgan' : ROLE_NAMES[m.from]} has a question`, m.question, m.from === 'human' ? 'pm' : m.from, m.ticket);
        if (m.from === 'human' && !awaitingSlack.has(m.id) && !conversationResolved(state, m) && !reconciledSlackReadback && !vendorHistory?.(m) && ['failed', 'interrupted'].includes(m.status)) {
            const morganAnswer = legacyItAnswer(state, m);
            if (morganAnswer) {
                const handoff = itHandoffStanding(state, morganAnswer);
                const detail = handoff?.status === 'failed' || handoff?.status === 'interrupted' ? `Ellis’s handoff ${handoff.status}. Morgan’s answer is saved. Review the stopped handoff in the original conversation.`
                    : handoff?.status === 'acknowledged' || handoff?.status === 'unverified' ? 'Ellis answered without a verified disposition of the original question. His reply and Morgan’s answer are in the original conversation.'
                    : handoff?.status === 'queued' || handoff?.status === 'working' ? `Ellis’s handoff is ${handoff.status}. Morgan’s answer is saved.`
                    : priorConversationResolution(state, m) ? 'The original answer was verified. Ellis’s handoff remains unconfirmed.'
                    : 'Morgan’s answer is saved. Check whether Ellis received the original question before asking again.';
                item(`message:${m.id}`, 'Check whether Ellis received the question', detail, 'it', m.ticket, '', undefined, 'Review the original conversation.');
                continue;
            }
            const ctoInput = m.to === 'cto' && m.error.includes('"input_error_code":"input_too_large"');
            item(`message:${m.id}`, ctoInput ? 'Avery’s reply needs Office recovery' : 'Follow up on an interrupted conversation', ctoInput ? 'Your message is saved. Avery’s Office context exceeded the input limit; open this item to recover the original request safely.' : vendorReadbackAction(state, m.actionId, m.id) ? 'The original maintenance result or a separate change is still unconfirmed.' : recoveryLanguage(m.error || 'The team could not complete this reply.'), ctoInput ? 'cto' : 'pm', m.ticket);
        }
    }
    for (const d of slackWarnings)
        item(`message:${d.requestId}`, 'Slack hasn’t confirmed the message', `Check the conversation with ${d.targetName}. The Office won’t send the message again.
${recoveryLanguage(d.error || '')}`, 'pm', state.messages.find(m => m.id === d.requestId)?.ticket || state.coordination?.notices?.entries.find(n => n.id === d.requestId)?.key || '');
    // An adoption still in progress is not a question. Combine stalled or blocked adoptions with any delivery stop.
    const adoptionStops = (state.coordination?.adoptions ?? []).filter(a => (['refused', 'blocked'].includes(a.status) ||
        a.status === 'adopting' && at.getTime() - Date.parse(a.at) > ADOPTION_STALLED_MS) &&
        !state.coordination?.jobs?.some(job => job.pr === a.pr && job.key === 'GH-' + a.issue && linkRepairEpisode(state, job)));
    const deliveryStops = reservationReads?.deliveryStops;
    reservationOutbox(state, outbox, current, now, adoptionStops, (a, ticket) =>
        item(`dependabot:${a.pr}`, `${a.bot || 'Dependabot'} PR #${a.pr} was not adopted`, a.detail, 'pm',
            ticket ?? (a.issue ? `GH-${a.issue}` : ''), a.url),
        reads?.unsettled, reservationReads?.activeWork, deliveryStops === undefined ? undefined :
            job => !!deliveryStops && decidedFor(deliveryStops.retries(job), job) &&
                (!!deliveryStopKind(state, job, at, deliveryStops.reads, deliveryStops.retries) ||
                    readinessFollowupVisible(state, job, at, deliveryStops.retries)), reservationReads?.keepAdoptionSeparate);
    const matchingMailbox = githubMailboxFailureMatchesProject(state) &&
        (state.github?.error ? githubFailureMatchesProject(state) : githubInventoryMatchesProject(state));
    for (const old of outbox) {
        const scoped = vendorReadbackAction(state, old.id);
        if (scoped && old.id === `maintenance:${scoped.id}`) old.maintenanceReadback = 'original-vendor';
        else delete old.maintenanceReadback;
        if (scoped && !current.has(old.id)) old.detail = vendorReadbackDetail(scoped);
        if (old.id === 'github' || old.id === 'azure') continue; // Only a matching provider observation can resolve this row.
        if (old.githubMailbox && !matchingMailbox) continue;
        if (!current.has(old.id) && old.status !== 'resolved') {
            const retired = state.maintenance?.runs.find(run => run.retirement && (old.id === `maintenance:${run.id}` || old.id === `checkpoint:${run.checkpointId}`));
            if (retired?.retirement) {
                old.title = 'Maintenance retired as incomplete history';
                old.detail = `${retired.retirement.reason} Original run remains ${retired.status}; no completion or retry was claimed. Original error: ${retired.error}`;
            }
            old.status = 'resolved';
            old.updatedAt = now;
        }
    }
    return outbox;
}

/** A pending or deferred inventory check cannot replace the first mailbox failure. */
function firstGitHubMailbox(state: OfficeSnapshot, at: Date) {
    const { project, intake } = state, failure = intake.githubFailure;
    if (!project || !pendingGitHubMailbox(state, at.getTime())) return;
    const check = providerRefresh(state, project, at);
    const quota = Date.parse(failure?.quotaUntil || '') > at.getTime() ? failure?.quotaUntil : check.quotaUntil;
    const activity = githubCheckActivity(state);
    const nextAction = activity === 'queued' ? 'A GitHub check is queued.' :
        activity === 'working' ? 'A GitHub check is in progress.' :
            quota ? 'GitHub quota is on hold until ' + officeTime(quota, 'second') + '.' : undefined;
    return { status: nextAction ? 'watching' as const : 'open' as const, nextAction,
        binding: { project: project.id, repository: project.repository } };
}
/** Keep withheld observations on the durable tray with their original identity and status. */
export function retainProviderHistory(state: OfficeSnapshot, outbox: HumanAction[]) {
    return [...outbox, ...(state.outbox || []).filter(action => !actionMatchesProject(action, state.project))];
}
export function syncOutbox(state: OfficeSnapshot) { state.outbox = retainProviderHistory(state, projectOutbox(state)); }
export function openActions(state: OfficeSnapshot): HumanAction[] {
    return state.outbox.filter(a => a.status === 'open' && actionMatchesProject(a, state.project));
}
