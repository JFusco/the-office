import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { harnessDelivers } from '../harness/scope';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { conflictMetadataAdvisories } from '../publication/conflict-metadata-advisories';
import { METADATA_FINDING } from '../publication/metadata-admission';
import { decisionMarker } from './decision-marker';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

type Park = NonNullable<TicketJob['parked']>;

function parkLease(park: Park): string {
    const { recheck, ...metadata } = park.metadata!;
    return digest({ ...park, metadata });
}

/** The retained blocked result can be reconsidered only for the specific misclassified conflict advisory. */
export function metadataParkRecheck(store: Store, job: TicketJob) {
    const park = job.parked, binding = park?.metadata, step = job.steps.at(-1);
    if (!binding || !park.instruction || park.marker !== decisionMarker(job) || park.stage !== 'lead-pr' || job.stage !== 'lead-pr' ||
        park.refusalStep !== undefined || park.technicalReview || park.release || !harnessDelivers(store, job) ||
        !store.state.coordination?.enabled || store.state.paused || store.state.draining || !step || step.stage !== 'lead-pr' ||
        binding.step !== job.steps.length - 1 || binding.resultSha256 !== digest(step.result) ||
        binding.inputSha256 !== job.reviewInputSha256 || binding.inputSha256 !== deliveryInputSha256(store, job.key) ||
        binding.pr.head !== job.head || binding.pr.number !== job.pr || binding.pr.url !== job.prUrl || binding.pr.branch !== job.branch ||
        job.steps.some(saved => hasUncertainEffects(saved.stage, saved.result))) return;

    const findings = step.result.findings, open = findings.filter(finding => finding.status === 'open');
    const companions = open.filter(finding => finding.id !== METADATA_FINDING);
    if (new Set(findings.map(finding => finding.id)).size !== findings.length ||
        !open.some(finding => finding.id === METADATA_FINDING && finding.advisory !== true) ||
        !companions.length || conflictMetadataAdvisories(store, job, companions).size !== companions.length) return;
    return { park, binding, companions };
}

/** The explicit operator recheck applies to one published park and head. Polls and repair resumes use the default gate. */
export function requestPublishedMetadataRecheck(store: Store, job: TicketJob, head: string): boolean {
    const saved = metadataParkRecheck(store, job);
    if (!saved?.park.published || !saved.binding.verified || saved.binding.route.pickup.option === saved.binding.route.review.id || head !== job.head || !['blocked', 'interrupted'].includes(job.status)) return false;
    saved.binding.recheck = { head, parkSha256: parkLease(saved.park), requestedAt: store.clock.now().toISOString(), actor: 'operator' };
    return true;
}

export function publishedMetadataRecheckCurrent(job: TicketJob, park: Park): boolean {
    const recheck = park.metadata?.recheck;
    return !!recheck && recheck.actor === 'operator' && recheck.head === job.head && recheck.parkSha256 === parkLease(park);
}
