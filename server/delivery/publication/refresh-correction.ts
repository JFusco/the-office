import { handsOff } from '../harness/scope';
import type { TicketJob } from '../../../src/shared';
import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { digest } from '../../store/readback-evidence';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { deliveryEffectsSettled } from '../recovery/delivery-effects-settled';
import { activeEffectId } from '../harness/effect';
import { assertMetadataBinding } from './metadata-context';
import { savedMetadataAssessment } from './metadata-assessment';

type Selection = NonNullable<PRMetadataRepair['correction']>;

/** One explicit operator selection after a corrected PR conflicted before its first independent verdict. */
export function queueConflictCorrection(delivery: GitHubDelivery, job: TicketJob, selection: Selection) {
    const { store } = delivery, r = job.prMetadataRepair;
    const history = r?.refresh ? [...(r.refreshHistory ?? []), r.refresh] : [];
    const index = r?.publishedAfterStep === undefined ? undefined : r.publishedAfterStep + 3 * history.length;
    if (!r?.correction || r.refreshHistory && !r.refresh || r.origin !== 'lead-pr' || r.original || r.binding.attestation || r.binding.publishedPark ||
        r.phase !== 'review' || r.review || r.reviewedAfterStep !== undefined || r.binding.head === job.head ||
        index === undefined || index !== job.steps.length - 2 || job.stage !== 'draft' || job.status !== 'blocked' ||
        job.parked || job.mergeIntentId || job.repairReason !== 'conflicts' || job.repairCycle?.pendingFindingIds?.length ||
        selection.jobId !== job.id || selection.repairId !== r.id || r.correction.jobId !== job.id || r.correction.repairId !== r.id ||
        delivery.jobs.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id) ||
        store.getEffect('harness:' + job.id + ':pr-metadata:' + r.id) ||
        store.getEffect(activeEffectId(store, 'harness:' + job.id + ':push:' + job.head)))
        throw Error('Only an unattempted conflict draft after a verified correction can be selected');
    const prepared = job.steps[index], update = job.steps[index + 1], result = update.result;
    if (digest(r.binding) !== r.bindingSha256 || prepared.stage !== 'prepare-pr' || prepared.result.commit !== r.binding.head ||
        prepared.result.prId !== job.pr || prepared.result.outcome !== 'passed' || update.stage !== 'update-base' ||
        result.outcome !== 'passed' || result.commit !== job.head || result.prId !== job.pr || result.branch !== job.branch ||
        result.worktree !== job.worktree || result.receipts.some(x => !x.verified || x.uncertain) ||
        !result.evidence.some(e => e.kind === 'checks' && e.commit === job.head) ||
        result.findings.some(f => f.status === 'open' && !r.binding.findingIds.includes(f.id) && !(f.advisory && handsOff(store))))
        throw Error('Accepted checked conflict update and original correction are required');
    store.transaction(() => {
        const binding = { ...r.binding, head: job.head };
        const refresh = { previous: r.binding, previousSha256: r.bindingSha256, selection: r.correction!, updateSha256: digest(update) };
        job.prMetadataRepair = { ...r, binding, bindingSha256: digest(binding), correction: selection, refresh,
            ...(history.length && { refreshHistory: history }) };
        assertMetadataBinding(delivery, job);
        const saved = savedMetadataAssessment(delivery, job);
        if (saved.outcome !== 'repair' || [binding.beforeSha256, saved.proposalSha256].includes(selection.contentSha256))
            throw Error('The operator selection must differ from both rejected descriptions');
        job.status = 'queued';
        delete job.stop;
        delete job.reviewContext;
        delete job.reviewInputSha256;
        delete job.lastPRFingerprint;
        job.detail = 'Recheck the selected correction and accepted conflict update before publishing the same branch.';
        store.emit('pr-correction-requested', job.detail, 'pm', job.key);
    });
}
