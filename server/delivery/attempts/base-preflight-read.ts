import type { BasePreflightRead, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import type { Execute } from '../board/project-graphql';
import { basePreflightClaim } from './base-preflight-claim';
import { activeRetry } from './retry-binding';
import { basePreflightBlock, basePreflightIdentity, ordinaryBaseUpdate } from './base-preflight-admission';

/** Witness only the trusted issue, PR and pre-write board reads before the ordinary update-base worker. */
export function basePreflightReads(store: Store, job: TicketJob, execute: Execute) {
    const claim = currentAssignment()?.claim;
    const identity = ordinaryBaseUpdate(store, job) && claim?.stage === 'update-base' && claim.work.kind === 'delivery'
        && claim.work.projectId === store.project.id && claim.work.id === job.id && !job.boardUpdates?.some(u => u.status !== 'verified')
        ? basePreflightIdentity(store, job) : undefined;
    const binding = activeRetry(job);
    const ownsRetry = binding?.mode === 'base-preflight' ? basePreflightClaim(store, job, binding) : undefined;
    const retry = binding?.preflight;
    let wrote = false;
    let failure: { error: unknown; proof: BasePreflightRead } | undefined;
    const read = async <T>(kind: BasePreflightRead['kind'], fn: () => Promise<T>, item?: string): Promise<T> => {
        try { return await fn(); }
        catch (error) {
            if (identity && claim && !wrote) failure = { error, proof: { identity, claim: claim.id, kind, ...(item ? { item } : {}) } };
            throw error;
        }
    };
    const lane: Execute = (program, args, options) => {
        if (options?.readOnly !== true) wrote = true;
        if (options?.readOnly !== true || wrote || !identity || program !== 'gh' || args.join(' ') !== 'api graphql --input -') return execute(program, args, options);
        const input = JSON.parse(options.input!);
        return read('board', () => execute(program, args, options), input.variables?.item);
    };
    const ownsJob = () => job.status === 'working' && store.state.coordination?.jobs?.find(j => j.id === job.id) === job
        && store.activeClaims().some(c => c.id === claim?.id && c.status === 'running');
    return {
        read, lane,
        displaced: (error: unknown) => ownsRetry ? !ownsRetry() : !!failure && failure.error === error && !ownsJob(),
        evidence: (error: unknown) => failure && failure.error === error && basePreflightIdentity(store, job) === identity ? failure.proof : undefined,
        guard() {
            if (!ownsRetry) return;
            if (!ownsRetry() || !retry) throw new Error('The claimed base-update retry changed before dispatch');
            const reason = basePreflightBlock(store, job, retry);
            if (reason) throw new Error(reason);
        },
    };
}

/** The read allowance was spent when the claim was queued. Keep the second failure with its own stop. */
export function exhaustBasePreflight(job: TicketJob) {
    if (!job.retry || job.retry.binding?.mode !== 'base-preflight' || job.stop?.kind !== 'transient') return;
    job.retry.exhausted = true;
    job.retry.latest = { at: job.stop.at, detail: job.detail };
    job.detail += '\nBase-update preflight read retry exhausted; team follow-up required.';
}
