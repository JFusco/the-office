import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../store/readback-evidence';
import { holdReason } from '../../office/project-holds';
import { harnessDelivers } from '../harness/scope';
import { attestedMetadataAdvisories } from './attested-metadata-advisories';
import { dispatchedMetadataEffect } from './metadata-effect';
import { supersededMetadataPublication } from './superseded-metadata-publication';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { AttestedMetadataRecheck, PRMetadataRepair } from '../../../src/contracts/pr-metadata';

export function currentAttestedRecheck(job: TicketJob): AttestedMetadataRecheck | undefined {
    const recheck = job.attestedMetadataRecheck;
    return recheck?.selection.head === job.head ? recheck : undefined;
}

export function attestedPredecessor(store: Store, job: TicketJob, prior: PRMetadataRepair, recheck: AttestedMetadataRecheck): boolean {
    const effect = dispatchedMetadataEffect(store, job, prior), b = prior.binding;
    return !!effect && recheck.actor === 'operator' && recheck.selection.jobId === job.id && recheck.selection.pr === job.pr &&
        recheck.selection.head === job.head && recheck.repository === store.project.repository && recheck.branch === job.branch &&
        recheck.base === store.project.target && recheck.priorHead === b.head && recheck.priorRepair === prior.id &&
        recheck.priorSha256 === digest(prior) && effect.id === recheck.selection.priorEffect &&
        b.jobId === job.id && b.projectId === store.project.id && b.repository === recheck.repository && b.key === job.key &&
        b.pr === job.pr && b.url === job.prUrl && b.branch === job.branch && b.base === recheck.base && b.worktree === job.worktree &&
        digest(b) === prior.bindingSha256 && digest(prior.assessment?.selected) === recheck.selection.titleBodySha256 &&
        supersededMetadataPublication(store, job, prior, effect, job.head);
}

export function assertAttestedSelection(store: Store, job: TicketJob, selectedRepair?: PRMetadataRepair): AttestedMetadataRecheck {
    const recheck = currentAttestedRecheck(job), b = selectedRepair?.binding;
    const prior = recheck?.consumedBy ? job.prMetadataRepairHistory?.at(-1) : job.prMetadataRepair;
    if (!recheck || !prior || !harnessDelivers(store, job) || job.parked || store.state.paused || store.state.draining ||
        !store.state.coordination?.enabled || job.prerequisites?.length || holdReason(store.project, job.key) ||
        holdReason(store.project, `GH-${job.pr}`) || !attestedPredecessor(store, job, prior, recheck) ||
        job.steps[recheck.stop.step]?.stage !== 'lead-pr' || digest(job.steps[recheck.stop.step]?.result) !== recheck.stop.resultSha256 ||
        job.steps[recheck.stop.step]?.result.commit !== job.head ||
        !isDeepStrictEqual(attestedMetadataAdvisories(store, job, prior, recheck.stop.step), recheck.advisoryIds) ||
        selectedRepair && (!b?.attestation || b.attestation.id !== recheck.id || !isDeepStrictEqual(b.attestation.advisoryIds, recheck.advisoryIds) ||
            recheck.consumedBy !== undefined && recheck.consumedBy !== selectedRepair.id ||
            b.staleDescription?.head !== recheck.priorHead || b.staleDescription?.source.kind !== 'effect' ||
            b.staleDescription.source.effectId !== recheck.selection.priorEffect || b.beforeSha256 !== recheck.selection.titleBodySha256 ||
            b.staleDescription.revision.sha256 !== recheck.selection.revisionSha256))
        throw new Error('The exact operator metadata selection or its saved evidence changed');
    return recheck;
}
