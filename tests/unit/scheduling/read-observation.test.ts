import { expect, test } from 'vitest';
import { readObservation } from '../../../server/scheduling/read-observation';
import type { HarnessRequest, WorkClaim } from '../../../src/contracts/work';

const prior = '2026-12-12T18:33:00Z', at = '2026-12-12T18:36:00Z';
const request: HarnessRequest = { id: 'refresh-1', key: '', action: 'refresh', head: '', requestedAt: at, status: 'completed', detail: '', lane: 'operations' };
const claim: WorkClaim = { id: 'claim-1', owner: 'scheduler', lane: 'operations', work: { projectId: 'project', kind: 'reconciliation', id: request.id },
    stage: request.action, status: 'running', claimedAt: at, endedAt: '' };

test('freshness needs an explicit, newer read during this attempt and its current claim', () => {
    const read = (claims: WorkClaim[], observedAt = at) => readObservation(request, 'project', claim, claims, prior, { read: 'fresh', observedAt }, false);
    expect(read([claim])).toMatchObject({ request: request.id, claim: claim.id, outcome: 'fresh', observedAt: at, prior });
    for (const claims of [[], [{ ...claim, id: 'replacement' }], [{ ...claim, owner: 'other' }],
        [{ ...claim, work: { ...claim.work, id: 'other' } }], [{ ...claim, status: 'stopping' as const }]])
        expect(read(claims)).toMatchObject({ outcome: 'unknown', observedAt: null });
    for (const stamp of [prior, '2026-12-12T18:35:59Z', 'invalid'])
        expect(read([claim], stamp)).toMatchObject({ outcome: 'unknown', observedAt: null });
    expect(readObservation(request, 'project', claim, [claim], prior, {}, false).outcome).toBe('unknown');
    expect(readObservation(request, 'project', claim, [claim], prior, { read: 'partial', observedAt: at }, false).outcome).toBe('partial');
});

test('poll coverage reports reached handlers independently, never a successful side effect', () => {
    const poll = { ...request, action: 'poll' }, owner = { ...claim, stage: 'poll' };
    const result = readObservation(poll, 'project', owner, [owner], prior,
        { read: 'fresh', observedAt: at, adoptions: 'returned', publication: 'started' }, false);
    expect(result.coverage).toEqual({ intake: 'fresh', adoptions: 'returned', publication: 'interrupted' });
    expect(readObservation(poll, 'project', owner, [owner], prior, {}, true).coverage)
        .toEqual({ intake: 'deferred', adoptions: 'unknown', publication: 'unknown' });
    expect(readObservation(poll, 'project', owner, [], prior, { read: 'deferred', publication: 'returned' }, true))
        .toMatchObject({ claim: null, observedAt: null, coverage: { intake: 'unknown', adoptions: 'unknown', publication: 'unknown' } });
});
