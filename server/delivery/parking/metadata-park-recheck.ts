import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { harnessDelivers } from '../harness/scope';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { conflictMetadataAdvisories } from '../publication/conflict-metadata-advisories';
import { METADATA_FINDING } from '../publication/metadata-admission';
import { reviewedDescription } from './reviewed-description';
import { decisionMarker } from './decision-marker';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

type Park = NonNullable<TicketJob['parked']>;

export function parkLease(park: Park): string {
    const { recheck, ...metadata } = park.metadata!;
    return digest({ ...park, metadata });
}

/** Keep ordinary rechecks narrow. A supervised draft must preserve every advisory in fresh review. */
export function metadataParkRecheck(store: Store, job: TicketJob, draft = false) {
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
        !open.some(finding => finding.id === METADATA_FINDING && finding.advisory !== true)) return;
    if (draft || binding.recheck?.actor === 'overlord' && binding.recheck.suggestion) {
        if (!reviewedDescription(job, companions)) return;
    } else if (!companions.length || conflictMetadataAdvisories(store, job, companions).size !== companions.length) return;
    return { park, binding, companions };
}

/** The explicit operator recheck applies to one published park and head. Polls and repair resumes use the default gate. */
export function requestPublishedMetadataRecheck(store: Store, job: TicketJob, head: string): boolean {
    const saved = metadataParkRecheck(store, job);
    if (saved?.binding.recheck?.actor === 'overlord' && saved.binding.recheck.suggestion) return false;
    if (!saved?.park.published || !saved.binding.verified || saved.binding.route.pickup.option === saved.binding.route.review.id || head !== job.head || !['blocked', 'interrupted'].includes(job.status)) return false;
    saved.binding.recheck = { head, parkSha256: parkLease(saved.park), requestedAt: store.clock.now().toISOString(), actor: 'operator' };
    return true;
}

export function reassessmentId(job: TicketJob, park: Park) {
    return 'pr-reassessment:' + digest([job.id, job.head, job.pr, park.at, park.metadata!.resultSha256, park.metadata!.pr.contentSha256]);
}

export function suggestionReceipt(job: TicketJob, park: Park, draft?: { body: string; evidence: string[] }) {
    const id = reassessmentId(job, park);
    return draft ? id + ':' + digest([draft, parkLease(park), job.reviewContext, job.steps, job.decisions]) : id;
}

export function publishedMetadataRecheckCurrent(job: TicketJob, park: Park, store: Store): boolean {
    const recheck = park.metadata?.recheck;
    if (!recheck || recheck.head !== job.head || recheck.parkSha256 !== parkLease(park)) return false;
    if (recheck.actor === 'operator') return true;
    return recheck.actor === 'overlord' && recheck.receipt === suggestionReceipt(job, park, recheck.suggestion) &&
        !!store.db.prepare(`SELECT 1 FROM investigation_log WHERE json_extract(body,'$.intervention.receipt')=?
            AND json_extract(body,'$.intervention.action')='reassess' AND json_extract(body,'$.work.id')=? LIMIT 1`)
            .get(recheck.receipt, job.id);
}
