import type { TicketJob } from '../../../src/shared';
import { assessDeliveryEligibility } from '../../delivery/harness/delivery-authority';
import { metadataParkRecheck, parkLease, reassessmentId, suggestionReceipt } from '../../delivery/parking/metadata-park-recheck';
import { deliveryEffectsSettled } from '../../delivery/recovery/delivery-effects-settled';
import type { Store } from '../../store/store';
import { descriptionContext, reviewCopy } from '../../delivery/parking/description-context';
import { descriptionSuggestion, type DescriptionSuggestion } from './description';
import { digest } from '../repair-case';

/** One assessment per published decision. The model can propose text but cannot authorize a write. */
export function reassessment(store: Store, job: TicketJob) {
    if (!job.parked?.published || job.status !== 'blocked' || job.mergeAttempt || job.mergeCommit ||
        job.mergeIntentId || job.mergeApprovalRequired || job.prMetadataRepair || job.parked.metadata?.recheck) return;
    const ordinary = metadataParkRecheck(store, job);
    const draft = metadataParkRecheck(store, job, true);
    const saved = ordinary ?? draft;
    if (!saved?.binding.verified || !job.reviewContext?.issueUpdatedAt || job.reviewContext.step !== saved.binding.step ||
        saved.binding.route.pickup.option === saved.binding.route.review.id ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id)) return;
    const receipt = reassessmentId(job, saved.park);
    if (store.db.prepare("SELECT 1 FROM investigation_log WHERE substr(json_extract(body,'$.intervention.receipt'),1,?)=? LIMIT 1")
        .get(receipt.length, receipt)) return;
    const copy = draft && descriptionContext(store, job);
    if (!ordinary && !copy) return;
    const context = copy && { ...copy, required: !ordinary };
    const revision = digest([receipt, parkLease(saved.park), job.reviewContext, job.steps, job.decisions, context ?? null]);
    return { receipt, revision, context };
}

/** Validate the proposed body before admitting any work. */
export function checkReassessmentDraft(current: NonNullable<ReturnType<typeof reassessment>>, description?: DescriptionSuggestion) {
    const context = current.context;
    const parsed = description && descriptionSuggestion.safeParse(description);
    if (parsed && !parsed.success || context?.required && !parsed)
        return { refusal: 'A complete description draft with cited checks is required' };
    const suggestion = parsed?.data;
    if (suggestion && (!context || !reviewCopy({ title: context.title, body: suggestion.body }) ||
        !suggestion.body.trim() || suggestion.body === context.body || new Set(suggestion.evidence).size !== suggestion.evidence.length ||
        suggestion.evidence.some(id => !context.checks.some(check => check.id === id))))
        return { refusal: 'The proposed description must cite available current-head checks and change only the body' };
    return { suggestion };
}

/** The delivery scheduler claims the same blocked review and verifies the live PR before any action. */
export function queueReassessment(store: Store, job: TicketJob, expected: NonNullable<ReturnType<typeof reassessment>>, description?: DescriptionSuggestion) {
    const current = reassessment(store, job);
    if (!current || current.revision !== expected.revision) throw Error('PR assessment evidence changed');
    const checked = checkReassessmentDraft(current, description);
    if (checked.refusal) throw Error(checked.refusal);
    const park = job.parked!, suggestion = checked.suggestion;
    const receipt = suggestionReceipt(job, park, suggestion);
    park.metadata!.recheck = { actor: 'overlord', receipt, head: job.head, ...(suggestion && { suggestion }),
        parkSha256: parkLease(park), requestedAt: store.clock.now().toISOString() };
    job.status = 'queued';
    job.detail = 'Overlord requested a fresh assessment of the saved PR description and review. The Office will verify the original decision.';
    store.save();
    return receipt;
}
