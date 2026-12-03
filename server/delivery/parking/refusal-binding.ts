import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { unsettledFor } from '../attempts/draft-retry';
import { dependencyEligibility, type DependencyStores } from '../pipeline/dependencies';
import { dependencyKey, refusalPrerequisites } from '../pipeline/refusal-prerequisites';
import { checkoutIdentity } from '../pipeline/technical-review/checkout';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';

export type Refusal = NonNullable<TicketJob['steps'][number]['implementRefusal']>;

export function candidateMatches(job: TicketJob, original: Refusal['candidate']) {
    return original.id === job.id && original.stage === job.stage && original.head === job.head &&
        original.candidateBase === job.candidateBase && original.branch === job.branch && original.worktree === job.worktree;
}

export function assertRefusalInputs(store: Store, job: TicketJob, refusal: Refusal) {
    if (!candidateMatches(job, refusal.candidate) || deliveryInputSha256(store, job.key) !== refusal.inputSha256)
        throw new Error('The candidate or authenticated delivery input changed');
    if (!refusal.candidate.checkoutSha256 || checkoutIdentity(job.worktree) !== refusal.candidate.checkoutSha256)
        throw new Error('The original implementation checkout changed');
    if (job.steps.some(step => hasUncertainEffects(step.stage, step.result)) ||
        job.boardUpdates?.some(update => update.status !== 'verified') || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('A delivery write is uncertain and requires original read-back');
}

/** Recheck the exact saved step and all of its accepted conditions against the current graph. */
export function assertRefusalBinding(store: Store, job: TicketJob, index: number, stores: DependencyStores, completion?: Date) {
    const step = job.steps[index], refusal = step?.implementRefusal, accepted = refusal?.accepted;
    if (!refusal || index !== job.steps.length - 1 || !accepted?.length || !isDeepStrictEqual(job.prerequisites, accepted) ||
        step.stage !== 'implement' || digest(step.result) !== refusal.resultSha256) throw new Error('The saved prerequisite decision changed');
    assertRefusalInputs(store, job, refusal);
    refusalPrerequisites(store, job, [], accepted, stores);
    if (!isDeepStrictEqual(refusal.dependencyKeys, accepted.map(dep => dependencyKey(dep, stores))))
        throw new Error('The accepted prerequisite target changed');
    if (!completion) return;
    const pending = dependencyEligibility(accepted, stores, completion);
    if (pending) throw new Error(pending.reason);
    for (const dep of accepted) {
        const target = stores.get(dep.target.projectId)!;
        if (dep.condition === 'job-completed') continue;
        const read = target.state.coordination?.dependencyObservations?.find(o => isDeepStrictEqual(o.target, dep.target) && o.condition === dep.condition);
        const age = completion.getTime() - Date.parse(read?.observedAt || '');
        if (!read?.version || !Number.isFinite(age) || age < 0 || age > 150000 ||
            (target.project.provider === 'github' && dep.condition === 'issue-closed' && !read.githubIssue))
            throw new Error('A fresh provider observation of the requested kind is required');
    }
}
