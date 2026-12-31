import { recheckDue } from '../../readiness/major-upgrades/recheck';
import { stoppedAt } from '../../stopped-card/eligible';
import { majorBranch, majorTurn } from '../../intake/dependency-bots/major-lane';
import { openJobOwner } from '../../intake/open-job-owner';
import { assertDraftLane } from '../../stopped-card/lane-receipt';
import { holdReason } from '../../../office/project-holds';
import { outstandingBodyEdit } from '../../intake/dependency-bots/relink-pin-courier';
import { currentHeadChecks } from '../../readiness/github-check-selection';
import { stalePublisher } from '../../readiness/publisher-target';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { DependabotAdoption, TicketJob } from '../../../../src/shared';
import { adoptionFor } from './ledger';

export function currentHumanStop(job: TicketJob) {
    return job.stoppedCard?.humanMoved && ['blocked', 'interrupted'].includes(job.status) &&
        job.stoppedCard.stop === stoppedAt(job);
}

/** Additional recovery reason only for Pin Courier. No new merge route or write allowance. */
export async function stalePinCourier(delivery: GitHubDelivery, job: TicketJob, pr: any, record: DependabotAdoption) {
    if (record.bot !== 'pin-courier' || job.stage !== 'merge' || job.reviewContext || job.reviewInputSha256 || pr.mergeable !== true ||
        pr.mergeable_state !== 'clean' || job.branch !== pr.head?.ref || job.head !== pr.head.sha) return;
    const major = majorBranch(job.branch);
    if (major && (!majorRefreshOwner(delivery, job, record) || !recheckDue(job, pr, delivery.store.clock.now()))) return;
    // Optional refresh evidence cannot replace the normal parent comparison and its paced stop.
    const proof = major ? await stalePublisher(delivery, job, pr, true).catch(() => undefined)
        : await stalePublisher(delivery, job, pr);
    if (!proof) return;
    await currentHeadChecks(delivery, job, pr);
    if (major) {
        if (!await openJobOwner(delivery.store, delivery.execute, job, true)) throw Error('Major upgrade owner changed');
        const card = job.stoppedCard;
        if (card && !card.humanMoved) await assertDraftLane(delivery.store, job, delivery.execute, card.phase === 'released');
    }
    assertRefreshOwner(delivery, job, record);
    return proof;
}

function majorRefreshOwner({ store, jobs }: GitHubDelivery, job: TicketJob, record: DependabotAdoption) {
    return record.majorBranch === job.branch && !job.mergeIntentId && !currentHumanStop(job) &&
        majorTurn(store.state.coordination!.adoptions!, jobs, job.pr);
}

export function assertRefreshOwner(delivery: GitHubDelivery, job: TicketJob, record: DependabotAdoption) {
    const { store } = delivery;
    if (majorBranch(job.branch) && !majorRefreshOwner(delivery, job, record)) throw Error('Major upgrade ownership changed');
    if (adoptionFor(store, job) !== record || record.bot !== 'pin-courier' || record.relinkError ||
        outstandingBodyEdit(store, record) || job.mergeAttempt || job.mergeCommit || store.state.paused ||
        store.state.draining || holdReason(store.project, job.key) || holdReason(store.project, `GH-${job.pr}`))
        throw Error('Pin Courier refresh requires an unheld adoption with settled tracker edits');
}
