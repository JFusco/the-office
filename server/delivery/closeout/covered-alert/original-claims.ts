import { isDeepStrictEqual } from 'node:util';
import type { CoveredAlert } from '../../../../src/contracts/covered-alert';
import type { TicketJob, WorkClaim } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { originalAlertClaimRows, verifiedAlertAdmissionOnlyClaim } from '../../intake/dependabot/admission-only-claim';
import { retiredStageClaim } from '../../recovery/published-target/retired-claim';

type ClaimStore = Pick<Store, 'db' | 'project' | 'state'>;

export function originalClaimIds(store: ClaimStore, job: TicketJob) {
    return originalAlertClaimRows(store, job).map(row => row.id);
}

export function originalClaimEvidence(store: ClaimStore, job: TicketJob) {
    const rows = originalAlertClaimRows(store, job);
    return { ids: rows.map(row => row.id), digest: digest(rows) };
}

export function originalWorkers(store: ClaimStore, job: TicketJob, ids = originalClaimIds(store, job)) {
    return (store.state.workLog ?? []).filter(work => work.requestId === job.id || !!work.claimId && ids.includes(work.claimId));
}

export function originalClaims(store: ClaimStore, job: TicketJob) {
    const ids = originalClaimIds(store, job);
    const admissions: WorkClaim[] = [];
    let writerClaim: string | undefined;
    for (const id of ids) {
        if (verifiedAlertAdmissionOnlyClaim(store, job, id)) {
            if (writerClaim) throw new Error('An admission-only claim follows the original writer.');
            admissions.push(retiredStageClaim(store, job, 'implement', id));
        } else {
            if (writerClaim) throw new Error('Additional original attempts require reconciliation.');
            writerClaim = id;
        }
    }
    const workers = originalWorkers(store, job, ids);
    if (!writerClaim || workers.length !== 1 || workers[0].claimId !== writerClaim || job.writerRestarts?.length)
        throw new Error('Additional or missing original attempts require reconciliation.');
    const claim = retiredStageClaim(store, job, 'implement', writerClaim);
    if (admissions.some(prior => !(Date.parse(prior.endedAt) <= Date.parse(claim.claimedAt))))
        throw new Error('Admission and original writer claims overlap.');
    return { worker: workers[0], claim, admissions: admissions.length ? { ids: admissions.map(c => c.id), digest: digest(admissions) } : undefined };
}

export function assertOriginalClaims(store: ClaimStore, job: TicketJob,
    binding: Pick<CoveredAlert, 'worker' | 'claim' | 'session' | 'admissions'>) {
    const { worker, claim, admissions } = originalClaims(store, job);
    if (worker.id !== binding.worker || claim.id !== binding.claim || worker.sessionId !== binding.session ||
        !isDeepStrictEqual(admissions, binding.admissions))
        throw new Error('Persisted original claim evidence differs from the covered binding.');
}
