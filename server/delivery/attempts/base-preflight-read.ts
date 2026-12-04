import type { BasePreflightRead, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { unsettledFor } from './draft-retry';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { basePreflightLane, settledBasePreflightWrite, type BasePreflightBoardRetry } from './base-preflight-board';
import type { Execute } from '../board/project-graphql';
import type { LaneOperation } from '../board/lane-effect';
import { basePreflightClaim, liveBasePreflightClaim } from './base-preflight-claim';
import { activeRetry } from './retry-binding';
import { basePreflightBlock, basePreflightIdentity, basePreflightProofIdentity, ordinaryBaseUpdate } from './base-preflight-admission';

/** Witness only the trusted issue, PR and board reads before the ordinary update-base worker. */
export function basePreflightReads(store: Store, job: TicketJob, execute: Execute, boardRetry?: BasePreflightBoardRetry) {
    const claim = liveBasePreflightClaim(store, job);
    const identity = ordinaryBaseUpdate(store, job) && claim && !job.boardUpdates?.some(u => u.status !== 'verified')
        ? basePreflightIdentity(store, job) : undefined;
    const binding = activeRetry(job);
    const ownsRetry = binding?.mode === 'base-preflight' ? basePreflightClaim(store, job, binding) : undefined;
    const retry = binding?.preflight;
    let writes = 0;
    let failure: { error: unknown; proof: BasePreflightRead } | undefined;
    const read = async <T>(kind: BasePreflightRead['kind'], fn: () => Promise<T>, item?: string): Promise<T> => {
        try { return await fn(); }
        catch (error) {
            if (identity && claim && !writes) failure = { error, proof: { identity, claim: claim.id, kind, ...(item ? { item } : {}) } };
            throw error;
        }
    };
    const lane: Execute = (program, args, options) => {
        if (options?.readOnly !== true) writes++;
        if (options?.readOnly !== true || writes || !identity || program !== 'gh' || args.join(' ') !== 'api graphql --input -') return execute(program, args, options);
        const input = JSON.parse(options.input!);
        return read('board', () => execute(program, args, options), input.variables?.item);
    };
    const operation: LaneOperation | undefined = identity && claim && !retry?.settledBoard ? {
        ...basePreflightLane(claim.id),
        async readCardStatus(card, cards, field, readStatus) {
            const issue = cards.find(candidate => candidate.kind === 'Issue');
            const settledBoard = writes === 1 && cards.length === 2 && card.kind === 'PullRequest' && issue
                && settledBasePreflightWrite(store, job, claim.id, issue.id);
            try { return await readStatus(); }
            catch (error) {
                if (settledBoard && writes === 1 && settledBoard.project === field.projectId && settledBoard.field === field.fieldId &&
                    !job.boardUpdates?.some(update => update.status !== 'verified' || update.readBack) &&
                    !job.steps.some(step => hasUncertainEffects(step.stage, step.result)) &&
                    !unsettledFor(store, job, unsettledEffects(store))) failure = { error, proof: {
                    identity: basePreflightProofIdentity(identity, settledBoard, card.id),
                    claim: claim.id, kind: 'board', item: card.id, settledBoard,
                } };
                throw error;
            }
        },
    } : undefined;
    const ownsJob = () => job.status === 'working' && store.state.coordination?.jobs?.find(j => j.id === job.id) === job
        && store.activeClaims().some(c => c.id === claim?.id && c.status === 'running');
    function guardClaim() {
        if (ownsRetry && !ownsRetry()) throw new Error('The claimed base-update retry changed before dispatch');
    }
    return {
        read, lane,
        get operation() {
            if (retry?.settledBoard && !boardRetry) throw new Error('The settled board retry requires the claimed provider read-back');
            return boardRetry?.operation ?? operation;
        },
        displaced: (error: unknown) => ownsRetry ? !ownsRetry() : !!failure && failure.error === error && !ownsJob(),
        evidence: (error: unknown) => failure && failure.error === error && basePreflightIdentity(store, job) === identity ? failure.proof : undefined,
        guardClaim,
        guard() {
            if (!ownsRetry) return;
            guardClaim();
            if (!retry) throw new Error('The claimed base-update retry changed before dispatch');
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
