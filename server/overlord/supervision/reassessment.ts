import type { TicketJob } from '../../../src/shared';
import { assessDeliveryEligibility } from '../../delivery/harness/delivery-authority';
import { metadataParkRecheck, parkLease, reassessmentId } from '../../delivery/parking/metadata-park-recheck';
import { deliveryEffectsSettled } from '../../delivery/recovery/delivery-effects-settled';
import type { Store } from '../../store/store';
import { digest } from '../repair-case';

/** One assessment per published decision. The model selects evidence, never a provider payload. */
export function reassessment(store: Store, job: TicketJob) {
    if (!job.parked?.published || job.status !== 'blocked' || job.mergeAttempt || job.mergeCommit ||
        job.mergeIntentId || job.mergeApprovalRequired || job.prMetadataRepair || job.parked.metadata?.recheck) return;
    const saved = metadataParkRecheck(store, job);
    if (!saved?.binding.verified || !job.reviewContext?.issueUpdatedAt || job.reviewContext.step !== saved.binding.step ||
        saved.binding.route.pickup.option === saved.binding.route.review.id ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id)) return;
    const receipt = reassessmentId(job, saved.park);
    if (store.db.prepare("SELECT 1 FROM investigation_log WHERE json_extract(body,'$.intervention.receipt')=? LIMIT 1").get(receipt)) return;
    const revision = digest([receipt, parkLease(saved.park), job.reviewContext, job.steps, job.decisions]);
    return { receipt, revision };
}

/** The delivery scheduler claims the same blocked review and verifies the live PR before any action. */
export function queueReassessment(store: Store, job: TicketJob, expected: NonNullable<ReturnType<typeof reassessment>>) {
    const current = reassessment(store, job);
    if (!current || current.revision !== expected.revision) throw Error('PR assessment evidence changed');
    const park = job.parked!;
    park.metadata!.recheck = { actor: 'overlord', receipt: current.receipt, head: job.head,
        parkSha256: parkLease(park), requestedAt: store.clock.now().toISOString() };
    job.status = 'queued';
    job.detail = 'Overlord requested a fresh assessment of the saved PR description and review. The Office will verify the original decision.';
    store.save();
    return current.receipt;
}
