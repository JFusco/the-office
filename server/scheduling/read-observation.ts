import type { HarnessRequest, ReadObservation, WorkClaim } from '../../src/contracts/work';

/** A private receipt for this invocation. Background and concurrent readers never share it. */
export interface ReadAttempt {
    requestId?: string;
    read?: 'fresh' | 'failed' | 'partial' | 'deferred';
    observedAt?: string;
    adoptions?: 'started' | 'returned';
    publication?: 'started' | 'returned';
}

/** Only the owner of this exact request can attest to a read. A returned handler says
 * nothing about the disposition of the individual actions or Effects it encountered. */
export function readObservation(request: HarnessRequest, project: string, claim: WorkClaim | undefined,
    active: readonly WorkClaim[], prior: string, attempt: ReadAttempt, deferred: boolean): ReadObservation {
    const owns = (row: WorkClaim) => row.status === 'running' && !row.endedAt && row.stage === request.action &&
        row.work.kind === 'reconciliation' && row.work.projectId === project && row.work.id === request.id;
    const owned = !!claim && owns(claim) && active.some(saved => owns(saved) && saved.id === claim.id &&
        saved.claimedAt === claim.claimedAt && saved.owner === claim.owner);
    const observedAt = attempt.observedAt ?? '';
    const newer = claim && Date.parse(observedAt) >= Math.max(Date.parse(request.requestedAt), Date.parse(claim.claimedAt)) && (!prior || Date.parse(observedAt) > Date.parse(prior));
    const read = deferred ? 'deferred' : attempt.read;
    const outcome = !owned ? 'unknown' : read === 'deferred' || read === 'failed' ? read
        : newer && read ? read : 'unknown';
    const coverage = (stage: ReadAttempt['publication']): NonNullable<ReadObservation['coverage']>['publication'] =>
        !owned ? 'unknown' : stage === 'started' ? 'interrupted' : stage ?? (outcome === 'deferred' ? 'unknown' : 'not-run');
    return {
        request: request.id, claim: owned ? claim.id : null, outcome, prior: prior || null,
        observedAt: outcome === 'fresh' || outcome === 'partial' ? observedAt : null,
        ...(request.action === 'poll' ? { coverage: { intake: outcome, adoptions: coverage(attempt.adoptions), publication: coverage(attempt.publication) } } : {}),
    };
}
