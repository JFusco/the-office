import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';

/** A returned quota writer stays with its original acceptance or recovery even after the account hold expires. */
export function pendingQuotaWriter(store: Store, job: TicketJob, ignoreWorkerId?: string) {
    return store.state.workLog?.find(work => {
        if (!work.quotaWriter || work.requestId !== job.id || work.id === ignoreWorkerId) return false;
        if (work.failure?.dispatched === false && !work.executionStatus && ['failed','interrupted'].includes(work.status)) return false;
        // The release-marker harness can accept the original result into its dedicated, bounded correction.
        const returned = job.releaseMarkerReturns?.[work.id], step = returned && job.steps[returned.step];
        if (returned?.workId === work.id && returned.originalWorkId === work.id && returned.claimId === work.claimId &&
            step?.stage === 'release-marker-return' && step.workerId === work.id && step.result.commit === returned.refusedHead) return false;
        return !job.steps.some((step, index) => {
            if (!step.quotaWriter || step.workerId !== work.id || !step.nativeResultSha256 || !step.boundWriterSha256 ||
                step.boundWriterSha256 !== work.writerRouteSha256) return false;
            if (step.stage !== 'plan') return 'github-' + step.stage === work.stage;
            // A sealed pre-work plan belongs to its implement claim. The Lead has a separate claim.
            return index === 0 && work.stage === 'github-implement' && work.role === 'developer' && work.ticket === job.key &&
                work.executionStatus === 'completed' && step.result.outcome === 'reroute' && step.result.approach?.plan === 'reviewed' &&
                !!step.planningSha256 && /^[a-f0-9]{64}$/.test(step.planningSha256) &&
                /^[a-f0-9]{64}$/.test(step.boundWriterSha256) && step.nativeResultSha256 === digest(step.result);
        });
    });
}
