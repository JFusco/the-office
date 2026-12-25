import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { pendingQuotaWriter } from '../../attempts/quota/pending-writer';
import { incompleteDeliveryWriters } from '../../harness/delivery-authority';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { protectedPlanning } from '../../pipeline/planning-reroute';
import { writeReasons } from './settled-writes';
import { retirable } from './observe';
import { retirementReasons } from './retirement-hold';

/** Additional restrictions on the explicit, checkout-retaining decision only. */
export function* decisionReasons(store: Store, job: TicketJob) {
    if (!['implement', 'review', 'validate'].includes(job.stage)) yield 'unsupported-stage';
    if (job.steps.some(s => s.result.prId)) yield 'result-names-pr';
    if (job.repairCycle) yield 'repair-cycle';
    if (job.implementationContinuation) yield 'implementation-continuation';
    if (job.parked?.metadata) yield 'metadata-park';
    if (job.parked?.unconfirmed?.length) yield 'unconfirmed-park-write';
    if (job.parked?.readBackQueued || job.parked?.continuationQueued) yield 'pending-park';
    if (job.candidateCleanup) yield 'candidate-cleanup';
    if (pendingQuotaWriter(store, job)) yield 'quota-writer';
    if (incompleteDeliveryWriters(store, job).length) yield 'incomplete-writer';
}

/** An inventory of local blockers for one stop. Never a preview, authorization or closure verdict. */
export function explainRetirement(delivery: GitHubDelivery, key: string, stores: () => DependencyStores, fenced: boolean) {
    const { store } = delivery;
    if (store.project.provider !== 'github' || typeof key !== 'string' || !/^GH-[1-9]\d*$/.test(key) ||
        !Number.isSafeInteger(Number(key.slice(3)))) throw Error('An exact GitHub ticket is required');
    const jobs = store.state.coordination?.jobs
        ? delivery.observableJobs().filter(j => j.key === key && ['blocked', 'interrupted'].includes(j.status)) : [];
    if (jobs.length !== 1) return { key, scope: 'local-only', reason: jobs.length ? 'ambiguous-stop' : 'no-visible-stop' };
    const job = jobs[0];
    const common = [];
    if (store.state.paused) common.push('paused');
    if (store.state.draining) common.push('draining');
    if (!retirable(job)) common.push('publication-or-merge');
    const writes = writeReasons(store, job);
    const reasons = (mode?: 'retain-checkout') => [...retirementReasons(delivery, job, stores, mode)].map(r => r.code);
    return {
        key, scope: 'local-only', stage: job.stage,
        automatic: [...common, ...reasons(), ...writes],
        explicit: [...common, ...(fenced ? ['deployment-fence'] : []), ...decisionReasons(store, job), ...reasons('retain-checkout'), ...writes],
        unchecked: ['provider-closure', ...(protectedPlanning(job) ? ['planning-ownership'] : [])],
    };
}
