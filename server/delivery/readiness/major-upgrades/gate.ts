import { assertDeliveryMayMutate } from '../../harness/guards';
import { assertAutomationEffects } from '../automation-effects';
import { majorCandidate, majorOwner } from './candidate';
import { majorNext } from './evidence';
import { assessMajor } from './assignment';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** The first lead slot only enrolls a major. Observation owns pending checks and bot rebases. */
export async function routeMajor(delivery: GitHubDelivery, job: TicketJob, pr: any, stores?: () => import('../../pipeline/dependencies').DependencyStores) {
    const { store, jobs } = delivery, head = job.head;
    assertAutomationEffects(store, job);
    if (job.stage === 'validate' || job.steps.some(step => step.major)) {
        if (pr.mergeable === true && pr.state === 'open' && !pr.draft) {
            const input = await majorCandidate(delivery, job, pr);
            assertDeliveryMayMutate(store, jobs, job, head);
            if (job.stage === majorNext(store, job, input)) {
                await assessMajor(delivery, job, input, stores);
                return true;
            }
        }
    }
    job.stage = 'merge';
    job.status = 'watching';
    job.detail = 'Waiting for major upgrade checks before paired tests and independent review.';
    return true;
}

/** Used after hosted checks and again at the write boundary. No team-review or ordinary bot waiver applies. */
export async function majorGate(delivery: GitHubDelivery, job: TicketJob, pr: any, bot: string | null, preflight = false) {
    if (!majorOwner(delivery, job, pr, bot)) return false;
    const head = job.head, input = await majorCandidate(delivery, job, pr);
    assertDeliveryMayMutate(delivery.store, delivery.jobs, job, head);
    const next = majorNext(delivery.store, job, input);
    if (next === 'merge') return false;
    if (preflight) throw Error('Major upgrade evidence is stale at merge preflight');
    job.stage = next;
    job.status = 'queued';
    job.detail = next === 'validate' ? 'Major upgrade needs paired regression checks.' : 'Major upgrade needs independent review.';
    return true;
}
