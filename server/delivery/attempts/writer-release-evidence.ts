import type { TicketJob, WorkTime } from '../../../src/shared';
import { canonical } from '../../incidents/canonical-json';
import { boundResume } from '../../incidents/repair/resume-binding';
import { ActiveRelease } from '../../release/active-release';
import { sha } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { releaseFunds } from './restart-writer';

const ReleasedBy = ActiveRelease.pick({ commit: true, operation: true });

/** Read the admission receipt alongside the grant. This is presentation evidence only. */
export function writerReleaseEvidence(store: Store, job: TicketJob, run: WorkTime, accepted: string) {
    const grant = job.repairRelease;
    if (!grant || !releaseFunds(store, job, run.id, accepted)) return;
    const request = boundResume(store.state, grant.id), receipt = request?.repairResume;
    if (!receipt || request.action !== 'release-writer' || request.key !== job.key || request.status !== 'completed' ||
        receipt.action !== request.action || receipt.incident !== grant.incident || receipt.subject !== grant.subject ||
        receipt.fix !== grant.fix || receipt.commit !== grant.commit || receipt.admittedAt !== grant.grantedAt ||
        receipt.stood?.stage !== job.stage || !ReleasedBy.safeParse(receipt.release).success ||
        receipt.payload !== sha(canonical({ key: job.key, head: run.id }))) return;
    return grant;
}
