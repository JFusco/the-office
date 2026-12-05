import { officeTime } from '../../../src/contracts/office-time';
import type { WorkEligibility } from '../../../src/contracts/work';
import type { WriterRecoveryView } from '../../../src/contracts/writer-restart';
import type { TicketJob } from '../../../src/shared';
import { ownerCompletionDetail } from '../../../src/work/owner-completion-detail';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { holdReason } from '../../office/project-holds';
import type { Store } from '../../store/store';
import { quotaSetting } from '../../workers/quota/routing';
import { originalWriterStage } from '../../workers/writer-route-config';
import { harnessDelivers } from '../harness/scope';
import { quotaReplayBlocker } from './quota/restart-readiness';
import { ordinaryWriterRestart, stoppedWriter, stoppedWriterRun, writerRestartCandidate, WRITER_STAGES } from './restart-writer';
import { writerReleaseEvidence } from './writer-release-evidence';

interface WriterEvidence {
    eligibility?: WorkEligibility;
    sessionOwnership?: () => string | undefined;
}

export function writerRecoveryView(store: Store, job: TicketJob, now: Date, evidence: WriterEvidence = {}): WriterRecoveryView | undefined {
    const { eligibility } = evidence;
    const held = holdReason(store.project, job.key) || (job.pr && holdReason(store.project, `GH-${job.pr}`));
    if (store.state.paused || store.state.draining || held || job.parked || job.mergeApprovalRequired ||
        job.dependsOnPR || job.ciFollowupKey || eligibility?.state === 'running' || eligibility?.cause === 'dependency') return;
    if (job.status === 'queued' && eligibility?.state === 'waiting' && eligibility.writerQuotaWait && eligibility.nextCheckAt) {
        return {
            phase: 'Queued · waiting for an eligible writer',
            detail: eligibility.reason,
            owner: 'Alex', queuedWait: true,
            next: `Office rechecks the writer route at ${officeTime(eligibility.nextCheckAt, 'second')}. Morgan tracks the wait. The operator owns changes to route authority.`,
        };
    }

    if (!harnessDelivers(store, job) || !WRITER_STAGES.includes(job.stage) || !['blocked', 'interrupted'].includes(job.status) ||
        eligibility?.state === 'waiting' || job.ownerCompletionWait?.stopAt && job.ownerCompletionWait.stopAt === job.stop?.at) return;
    const work = stoppedWriterRun(store, job), accepted = job.head || job.candidateBase;
    if (!work || !accepted) return;
    const ordinary = ordinaryWriterRestart(job, work, accepted);
    if (!ordinary) return;
    const ref = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const reads = freezeReads(store, now);
    if ((!eligibility && job.prerequisites?.length && reads.gated(ref, job.prerequisites)) ||
        repairFreeze(store.state, ref, now, reads)) return;

    const { attempts, limit, deadline, due, releaseDue } = ordinary;
    const expired = now.getTime() > deadline.getTime();
    const grant = writerReleaseEvidence(store, job, work, accepted);
    const quota = !!(work.quotaRefusal || work.quotaWriter) && !originalWriterStage(job.id, job.stage);
    const quotaBlocker = quota ? quotaReplayBlocker(store, job, work) : undefined;
    const session = evidence.sessionOwnership?.();
    const ownership = session === 'clear' ? 'The current session inventory is clear for this ticket. Issue ownership still needs read-back.'
        : session === 'owned' ? 'The current session inventory shows a competing owner.' : 'Current session and issue ownership are unverified.';
    const fallback = quota ? quotaSetting(store, job) : undefined;
    const route = quota ? [
        fallback ? `Configured quota fallback: ${fallback.provider} ${fallback.model} (${fallback.effort}).` : 'No quota fallback is configured for this job.',
        'The active account and route authorization still need read-back.',
    ].join(' ') : 'Current writer route authorization still needs read-back.';
    const savedDecline = job.writerRestartDeclined;
    const decline = savedDecline?.workId === work.id ? savedDecline.reason : undefined;
    const checking = session === 'clear' && !decline && !job.writerRestartReadError && !quota && !!stoppedWriter(store, job);
    const released = grant && checking && writerRestartCandidate(store, job, now)?.released;
    const open = !expired && !!due;
    const releaseBackoff = !open && !!grant && checking && now < releaseDue;
    const phase = released || releaseBackoff ? 'Stopped · repair restart granted' : expired ? 'Stopped · ordinary restart window expired'
        : open ? 'Stopped · ordinary restart window open' : 'Stopped · ordinary restart allowance spent';
    const window = `The ordinary restart window ${expired ? 'expired' : 'ends'} at ${officeTime(deadline, 'second')}. Restarts recorded for this stage and accepted head: ${attempts}. Ordinary limit: ${limit}.`;
    const funding = grant ? 'A verified repair release granted one restart for this exact run, stage and head.' : 'There is no verified, unspent repair release for this run.';
    const next = released ? 'Office runs the ownership, candidate and publication checks for the repair restart.'
        : releaseBackoff ? `Office rechecks the repair restart from ${officeTime(releaseDue, 'second')}.`
        : open && checking ? (now < due ? `Office rechecks the stopped writer from ${officeTime(due, 'second')} while the ordinary window is open.`
            : 'Office rechecks ownership and the retained candidate within the ordinary window.')
        : `Morgan reads back the original job’s ownership, candidate and Effects. ${open ? 'The operator owns decisions about unresolved authority or writer routing.'
            : 'The operator decides any separate recovery. A route change alone cannot reopen the ordinary allowance.'}`;
    return {
        phase, owner: released || releaseBackoff || open && checking ? 'Office' : 'Morgan', next,
        detail: [window, ownership, route, funding, quotaBlocker,
            decline && `Saved restart decline. ${decline}`,
            job.writerRestartReadError && `Saved restart check. ${job.writerRestartReadError}`,
            `Original stop. ${ownerCompletionDetail(job)}`].filter(Boolean).join('\n'),
    };
}
