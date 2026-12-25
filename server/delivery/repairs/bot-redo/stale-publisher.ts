import { holdReason } from '../../../office/project-holds';
import { outstandingBodyEdit } from '../../intake/dependency-bots/relink-pin-courier';
import { currentHeadChecks } from '../../readiness/github-check-selection';
import { stalePublisher } from '../../readiness/publisher-target';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { DependabotAdoption, TicketJob } from '../../../../src/shared';
import { adoptionFor } from './ledger';

/** Additional recovery reason only for Pin Courier. No new merge route or write allowance. */
export async function stalePinCourier(delivery: GitHubDelivery, job: TicketJob, pr: any, record: DependabotAdoption) {
    if (record.bot !== 'pin-courier' || job.stage !== 'merge' || job.reviewContext || job.reviewInputSha256 || pr.mergeable !== true ||
        pr.mergeable_state !== 'clean' || job.branch !== pr.head?.ref || job.head !== pr.head.sha) return;
    const proof = await stalePublisher(delivery, job, pr);
    if (!proof) return;
    await currentHeadChecks(delivery, job, pr);
    assertRefreshOwner(delivery, job, record);
    return proof;
}

export function assertRefreshOwner({ store }: GitHubDelivery, job: TicketJob, record: DependabotAdoption) {
    if (adoptionFor(store, job) !== record || record.bot !== 'pin-courier' || record.relinkError ||
        outstandingBodyEdit(store, record) || job.mergeAttempt || job.mergeCommit || store.state.paused ||
        store.state.draining || holdReason(store.project, job.key) || holdReason(store.project, `GH-${job.pr}`))
        throw Error('Pin Courier refresh requires an unheld adoption with settled tracker edits');
}
