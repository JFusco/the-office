import { queuedCardRead } from '../../initiative/draft-card';
import { employeeAuthorityBlock } from '../../initiative/candidate';
import { assessDeliveryEligibility, resolveDeliveryWork } from './delivery-authority';
import { handsOff, harnessDelivers } from './scope';
import type { Store } from '../../store/store';
import type { ScheduledWork } from '../../scheduling/scheduler';

/** Project the same synchronous gate that is repeated inside the scheduler transaction. */
export function gateRegisteredDelivery(store: Store, items: ScheduledWork[]): ScheduledWork[] {
    if (!handsOff(store)) return items;
    return items.map(item => {
        const subject = resolveDeliveryWork(store, item.work);
        if (subject.kind !== 'job' || !harnessDelivers(store, subject.job) || subject.request && !['reconcile-stopped-card', 'reconcile-pr-metadata'].includes(subject.request.action)) return item;
        const prior = item.claimEligible;
        const assess = () => {
            const result=assessDeliveryEligibility(store,subject.job,{request:subject.request});
            if (item.work.kind==='delivery' && item.work.id===subject.job.id && item.stage==='draft' &&
                result.blockers.length===1 && result.blockers[0]===employeeAuthorityBlock && queuedCardRead(store,subject.job))
                return {...result,eligible:true};
            return result;
        };
        // Inactive rows keep their existing reason. The claim callback still checks current authority.
        const assessment = item.eligibility.state === 'runnable' ? assess() : undefined;
        return { ...item, claimEligible: () => (!prior || prior()) && assess().eligible,
            eligibility: assessment && !assessment.eligible
                ? { state: 'blocked', reason: assessment.blockers.join('; '), owner: 'Morgan', nextCheckAt: null } : item.eligibility };
    });
}

export function deliveryIntakeBlocker(store: Store, key: string): string | undefined {
    for (const claim of store.activeClaims()) {
        const subject = resolveDeliveryWork(store, claim.work);
        if (subject.kind === 'unresolved') return subject.reason;
        if (subject.kind === 'job' && subject.job.key === key) return `Existing Office claim ${claim.id} owns this delivery`;
    }
    if (store.state.workLog?.some(w => w.ticket === key && ['running', 'stopping'].includes(w.status))) return 'An original Office worker still owns this ticket';
}
