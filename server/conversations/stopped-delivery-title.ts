import { DELIVERY_STAGE_NAMES } from '../../src/work/work-summary';
import { WRITER_STAGES } from '../delivery/attempts/restart-writer';
import { pairedQASummary } from '../delivery/readiness/major-upgrades/qa-stop';
import { MISSING_NATIVE_LINK } from '../delivery/intake/dependency-bots/resume-linked-delivery';
import { stopCause } from '../scheduling/stop-cause';
import type { TicketJob } from '../../src/shared';

type Stopped = Pick<TicketJob, 'key' | 'stage' | 'parked' | 'stop'> &
    Partial<Pick<TicketJob, 'id' | 'pr' | 'detail' | 'head' | 'status'>>;

function failedLookup(job: Stopped) {
    const failure = job.stop?.githubFailure;
    return job.id && failure?.declaredReadOnly && failure.job === job.id && failure.stage === job.stage && failure.head === job.head;
}

/** A worker exit alone cannot identify an attempted provider change. */
export function stoppedDeliveryTitle(job: Stopped, change?: string): string {
    const cause = stopCause(job);
    if (cause === 'needs-decision') return `${job.key} needs your decision`;
    if (change) return 'GitHub hasn’t confirmed ' + change;
    if (job.stop?.kind === 'local-qa' && job.stop.localQA) return `${job.key} · ${pairedQASummary(job.stop.localQA)}`;
    if (job.detail === MISSING_NATIVE_LINK && job.pr) return 'PR #' + job.pr + ' is missing its link to ' + job.key;
    if (failedLookup(job))
        return 'GitHub lookup failed for ' + job.key;
    if (job.stage === 'validate' && (cause === 'unconfirmed' || job.status === 'interrupted')) return job.key + ' · The Office couldn’t finish checking this change';
    return `${job.key} delivery stopped at ${DELIVERY_STAGE_NAMES[job.stage] || job.stage}`;
}

export function stopInstruction(job: TicketJob, change?: string) {
    if (stopCause(job) === 'needs-decision') return;
    if (change) return 'Check the original change in GitHub before continuing. The Office won’t send it again.';
    if (job.detail === MISSING_NATIVE_LINK)
        return 'GitHub needs to list this issue under the pull request’s linked issues before delivery can continue.';
    if (failedLookup(job)) return 'Check the GitHub error details before trying again.';
    // Keep a recorded writer refusal or verdict visible when no recovery view applies.
    if (WRITER_STAGES.includes(job.stage) && job.detail?.trim()) return;
    if (job.stop?.kind === 'uncertain-effect' || job.status === 'interrupted' && job.stage === 'validate')
        return 'No one is assigned to check where the run stopped.';
}
