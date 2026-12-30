import { RETROSPECTIVE_RETRY, RETROSPECTIVE_RETRY_LOST, RETROSPECTIVE_RESOLUTION_LOST, retrospectiveAttempt, retrospectiveRetry, savedRetry } from './retrospective-retry';
import { captureLearning } from '../../knowledge/learning-events';
import { dropPendingLessons } from '../../knowledge/drop-pending-lessons';
import { requeueInvestigationEvidence } from './requeue-evidence';
import { supersedingDelivery } from '../../conversations/slack/supersession-proof';
import { slackMessageUrl } from '../../../src/shared';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import { completedExecution } from '../../workers/worker-completion';
import { APPROVED_REFUSAL, approvedRefusalResolution } from './approved-refusal-resolution';
import { investigationCandidates, investigationId } from './candidates';
import { notifyHelperResolution } from './notify-helper-survivor';
import { retriedReadResolution } from './retried-read';
import { acceptedCompletionResolution } from './accepted-completion-resolution';
import { finishedSubjectResolution } from './finished-subject-resolution';
import { interruptedQARerunResolution } from './interrupted-qa-rerun-resolution';
import type { Store } from '../../store/store';
import { ctoReplacementResolution } from './cto-replacement-resolution';
import { implementationReplacementResolution } from './implementation-replacement-resolution';
import { investigatesLimitRefusal, PROVIDER_RECOVERED, providerLimitResolution } from './provider-limit-resolution';
import { FOLLOW_UP_SOURCE, followUpSourceResolution, investigatesFollowUp } from './follow-up-source-resolution';
import { MOVED_ON_HANDOFF, movedOnHandoffResolution } from './moved-on-handoff-resolution';

/** These saved receipts are populated by existing read-back contracts, never by Ellis's verdict. */
export function investigationResolution(store: Store, entry: ITInvestigation) {
    const refusal = approvedRefusalResolution(store, entry);
    if (refusal) return refusal;
    if (entry.resolution?.receipt.startsWith(APPROVED_REFUSAL) ||
        store.state.it?.approvedRefusalReceipts?.[entry.id] !== undefined) return finishedSubjectResolution(store, entry);
    if (entry.source.kind === 'slack') {
        const delivery = store.state.slackDeliveries?.find(delivery => delivery.id === entry.source.id && delivery.requestId === entry.source.requestId && delivery.status === 'confirmed' && slackMessageUrl(delivery.permalink, delivery.channelId, delivery.messageTs));
        if (delivery) return { sourceId: delivery.id, receipt: delivery.permalink, kind: 'confirmed' as const };
        const original = store.state.slackDeliveries?.find(delivery => delivery.id === entry.source.id && delivery.requestId === entry.source.requestId);
        const replacement = original && supersedingDelivery(store.state, original);
        return replacement ? { sourceId: replacement.id, receipt: replacement.permalink, kind: 'superseded' as const } : undefined;
    }
    // A same-ticket completion or another model call cannot prove acceptance of Harper's report.
    if (retrospectiveAttempt(store, entry)) return retrospectiveRetry(store, entry) || providerLimitResolution(store, entry) || movedOnHandoffResolution(store, entry);
    // Delivery recovery alone does not prove the subprocess defect; only the known notify helper explains it.
    // Finished work and failed follow-ups about an investigation can be kept as history.
    if (entry.source.failureKind === 'surviving-subprocesses') return notifyHelperResolution(store, entry) || finishedSubjectResolution(store, entry) || followUpSourceResolution(store, entry) || movedOnHandoffResolution(store, entry);
    const replacement = ctoReplacementResolution(store, entry) || implementationReplacementResolution(store, entry);
    if (replacement) return replacement;
    const retried = retriedReadResolution(store, entry) || acceptedCompletionResolution(store, entry) || interruptedQARerunResolution(store, entry) || finishedSubjectResolution(store, entry) || providerLimitResolution(store, entry) || followUpSourceResolution(store, entry);
    if (retried) return retried;
    const recovery = store.state.workLog?.find(work => work.originalId === entry.source.id && work.requestId === entry.source.requestId && work.status === 'completed' && completedExecution(store, work));
    // Last, so that every investigation another rule already settles keeps its receipt.
    return recovery ? { kind: 'confirmed' as const, sourceId: recovery.id, receipt: `sessions/${recovery.id}/execution-completion.json` } : movedOnHandoffResolution(store, entry);
}
/** Admit once and settle only from the original delivery or an explicitly bound successful recovery. */
export function syncInvestigations(store: Store, now = store.clock.now()): void {
    const it = store.state.it;
    if (!it) return;
    const entries = it.investigations ??= [];
    for (const source of investigationCandidates(store.project.id, store.state)) {
        const id = investigationId(store.project.id, source);
        const existing = entries.find(entry => entry.id === id);
        if (existing) existing.source.workerIds = [...new Set([...existing.source.workerIds, ...source.workerIds])];
        else entries.push({ id, source, status: 'queued', createdAt: now.toISOString(), updatedAt: now.toISOString(), attempts: 0, nextAt: '', lastError: '' });
    }
    for (const entry of entries) {
        if (entry.retirement) continue;
        const previous = entry.resolution;
        if (entry.status === 'resolved' && previous?.kind === 'confirmed' && previous.receipt.startsWith(APPROVED_REFUSAL))
            (it.approvedRefusalReceipts ??= {})[entry.id] ??= previous.receipt;
        requeueInvestigationEvidence(store, entry);
        // Neither a provider's refusal at its usage limit nor a failed follow-up about another investigation says anything about the Office.
        const resolution = investigationResolution(store, entry), movedOn = !!resolution?.receipt.startsWith(MOVED_ON_HANDOFF);
        const approved = resolution?.receipt.startsWith(APPROVED_REFUSAL);
        const hasRefusalHistory = it.approvedRefusalReceipts?.[entry.id] !== undefined;
        const nothingToLearn = approved || hasRefusalHistory ||
            investigatesLimitRefusal(store, entry) || investigatesFollowUp(store, entry) || movedOn;
        if (resolution) {
            // What was queued to be learned from such a refusal is dropped, on every pass and whichever rule closed it,
            // before the resolution is saved.
            if (nothingToLearn) dropPendingLessons(store, { kind: 'investigation', id: entry.id });
            if (approved) (it.approvedRefusalReceipts ??= {})[entry.id] ??= resolution.receipt;
            // A changed receipt replaces only the proof. The same resolution is not another recovery.
            if (entry.status === 'resolved' && (retrospectiveAttempt(store, entry) || hasRefusalHistory || approved) &&
                (entry.resolution?.receipt !== resolution.receipt || entry.resolution.sourceId !== resolution.sourceId)) {
                entry.resolution = { ...resolution, at: now.toISOString() };
                entry.updatedAt = now.toISOString();
            }
            if (entry.status !== 'resolved') {
                entry.status = 'resolved'; entry.nextAt = ''; entry.updatedAt = now.toISOString();
                entry.resolution = { ...resolution, at: now.toISOString() };
                // Closing with a finished subject verifies nothing and replaces nothing, so it is neither recorded as a lesson nor described as one.
                const finished = /^(?:job|ticket):/.test(resolution.receipt), recovered = resolution.receipt.startsWith(PROVIDER_RECOVERED), followUp = resolution.receipt.startsWith(FOLLOW_UP_SOURCE);
                // Nor does a source there is nothing to learn from, however the investigation closed.
                if (!finished && !recovered && !nothingToLearn && !resolution.receipt.startsWith(RETROSPECTIVE_RETRY)) captureLearning(store, { kind: 'investigation', id: entry.id }, entry.source.ticket, 'recovery', resolution.sourceId, resolution, 'Source-bound operational resolution verified.', 'work', true);
                store.emit('it-investigation-resolved', finished ? 'Earlier warning kept as history: the work it concerned has finished. Its original outcome remains unknown.' : recovered ? 'Earlier warning kept as history: the provider that refused the run is working again. The refused run was not repeated.' : followUp ? 'Earlier warning kept as history: it concerned a failed follow-up about another investigation, which keeps its own record.' : movedOn ? 'Earlier warning kept as history: the follow-up this hand-off was sent for has moved on. The failed hand-off was not repeated.' : resolution.kind === 'superseded' ? 'Earlier warning closed by a verified replacement; original outcome remains unknown.' : 'Original operational failure reconciled against a verified receipt.', 'it', entry.source.ticket);
            }
        } else if (entry.status === 'resolved') {
            // A stale resolved flag cannot hide a reactivated source or lost receipt.
            if (retrospectiveAttempt(store, entry)) entry.lastError = savedRetry(store, entry) ? RETROSPECTIVE_RETRY_LOST : RETROSPECTIVE_RESOLUTION_LOST;
            else entry.lastError = 'Resolution receipt no longer matches the original source; Morgan must reconcile it.';
            entry.status = 'blocked'; entry.resolution = undefined;
        }
    }
}
