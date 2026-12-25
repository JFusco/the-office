import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';
import type { GitHubFailure } from '../../src/contracts/work';
import type { TicketJob } from '../../src/shared';
import { captureGitHubFailures } from './refusal-capture';

const steps = new AsyncLocalStorage<{ job: TicketJob; errors: WeakMap<Error, GitHubFailure | null> }>();

/** Each delivery step owns its own error identities. The existing quota capture keeps its independent rules. */
export function captureDeliveryFailures<T>(job: TicketJob, work: () => Promise<T>): Promise<T> {
    return steps.run({ job, errors: new WeakMap() }, () => captureGitHubFailures(work));
}

/** Snapshot the candidate before starting gh. The caller's read-only flag describes intent, never settlement. */
export function observeInvocation(family: string, readOnly: boolean | undefined) {
    const step = steps.getStore();
    if (!step || typeof family !== 'string') return;
    const { id: job, stage, head, pr } = step.job;
    return (error: unknown, spawned: boolean, status?: number) => {
        if (!(error instanceof Error)) return;
        const { errors } = step;
        errors.set(error, errors.has(error) ? null : {
            invocation: randomUUID(), failedAt: new Date().toISOString(), job, stage, head, pr, family,
            declaredReadOnly: readOnly === true, process: spawned ? 'spawned' : 'unobserved', providerDispatch: 'unknown',
            ...(spawned && status !== undefined ? { firstHeaderStatus: status } : {}),
        });
    };
}

/** A wrapper, text match, reused error or changed job cannot identify one invocation. */
export function failedInvocation(job: TicketJob, error: unknown): GitHubFailure | undefined {
    const step = steps.getStore();
    if (!step || step.job !== job || !(error instanceof Error)) return;
    const failure = step.errors.get(error);
    if (failure && failure.job === job.id && failure.stage === job.stage && failure.head === job.head && failure.pr === job.pr)
        return failure;
}
