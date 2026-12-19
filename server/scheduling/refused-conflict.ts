import { workKey, type HarnessRequest, type TicketJob } from '../../src/shared';
import { unsettledFor } from '../delivery/attempts/draft-retry';
import { resolveDeliveryWork } from '../delivery/harness/delivery-subject';
import { retiredStageClaim } from '../delivery/harness/retired-stage-claim';
import { completedBaseRequestClaim } from '../delivery/recovery/board-block-history';
import { hasUncertainEffects } from '../delivery/pipeline/uncertain-effects';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { Store } from '../store/store';
import { canonical } from '../incidents/canonical-json';
import { sha } from '../store/readback-evidence';

/** The historical target comparison stopped before local salvage or dispatch. Its words alone prove nothing. */
export function refusedConflict(store: Store, job: TicketJob, prior: HarnessRequest) {
    if (prior.action !== 'reconcile-base-update' || prior.lane !== 'delivery' || prior.status !== 'blocked' ||
        prior.stop?.kind !== 'unclassified' || prior.boardPreflightId || prior.repairResume || prior.supervisedWriter ||
        prior.detail !== 'Error: The open PR or its target changed during read-back' || !job.stop ||
        job.boardUpdates?.some(move => move.status !== 'verified' || move.readBack) ||
        job.steps.some(step => hasUncertainEffects(step.stage, step.result))) return;
    const work = { projectId: store.project.id, kind: 'reconciliation' as const, id: prior.id };
    const subject = resolveDeliveryWork(store, work);
    if (subject.kind !== 'job' || subject.job !== job || subject.request !== prior) return;
    const worker = store.state.workLog?.find(w => w.id === prior.head);
    if (!worker?.endedAt || worker.requestId !== job.id || worker.stage !== 'github-update-base') return;
    try {
        const writer = retiredStageClaim(store, job, 'update-base', worker.claimId);
        const claim = completedBaseRequestClaim(store, prior.id);
        const times = [worker.endedAt, job.stop.at, writer.endedAt, prior.requestedAt, claim.claimedAt, prior.stop.at, claim.endedAt].map(Date.parse);
        if (writer.status !== 'completed' || !times.every((time, i) => Number.isFinite(time) && (!i || time >= times[i - 1]))) return;
        const admissions = store.db.prepare('SELECT kind,ref,at FROM admissions WHERE ref IN (?,?) ORDER BY seq').all(prior.id, claim.id);
        const [request, admitted] = admissions;
        if (admissions.length !== 2 || request.kind !== 'request' || request.ref !== prior.id || request.at !== prior.requestedAt ||
            admitted.kind !== 'claim' || admitted.ref !== claim.id || admitted.at !== claim.claimedAt) return;
        if (store.db.prepare('SELECT 1 FROM effects WHERE work_key=?').get(workKey(work)) ||
            unsettledFor(store, job, unsettledEffects(store))) return;
        return sha(canonical([prior, claim, writer, worker.endedAt, job.stop, job.pr, job.head, job.branch, job.worktree, job.steps.at(-1)]));
    } catch { return; } // Missing or ambiguous historical claims cannot authorize a revisit.
}
