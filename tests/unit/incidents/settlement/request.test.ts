import { expect, test } from 'vitest';
import type { SettlementProposal } from '../../../../src/contracts/stale-state';
import { sameActor, settlementActor, settlementDigest, settlementRequest } from '../../../../server/incidents/settlement/request';

const proposal: SettlementProposal = {
    eventId: 'inc-settlement:00000000-0000-4000-8000-000000000001', expectedRevision: 3, packet: 'b'.repeat(64),
    reason: 'First line of the explanation.\nSecond line with token=ghp_' + 'A'.repeat(36),
    basis: { inputIdentity: 'd'.repeat(64), reservations: ['r-1', 'r-2'], release: { commit: 'c'.repeat(40), manifestDigest: 'e'.repeat(64) } },
    settlements: [{ subject: 'brain/maintenance/run', digest: 'a'.repeat(64), mapping: 'retire-incomplete-history', records: { disposition: 'incomplete-history', target: { kind: 'maintenance', id: 'run', sha256: 'f'.repeat(64) } } }],
};

test('the recorded request keeps the reason in stored form with the digest of what was sent', () => {
    const request = settlementRequest(proposal);
    expect(request.reason).toBe('First line of the explanation.');
    expect(request.reasonDigest).toMatch(/^[0-9a-f]{64}$/);
    expect(request).not.toHaveProperty('eventId');
    expect(request).not.toHaveProperty('expectedRevision');
});

test('the settlement digest binds the route incident and every field of the proposal, the full reason included', () => {
    const base = settlementDigest('inc-0000000000000001', proposal);
    expect(settlementDigest('inc-0000000000000001', structuredClone(proposal))).toBe(base);
    for (const changed of [{ ...proposal, reason: `${proposal.reason} more` }, { ...proposal, expectedRevision: 4 }, { ...proposal, eventId: 'inc-settlement:00000000-0000-4000-8000-000000000002' }, { ...proposal, basis: { ...proposal.basis, reservations: ['r-2', 'r-1'] as [string, string] } }])
        expect(settlementDigest('inc-0000000000000001', changed)).not.toBe(base);
    expect(settlementDigest('inc-0000000000000002', proposal)).not.toBe(base);
    const actor = settlementActor('inc-0000000000000001', proposal);
    expect(actor).toEqual({ kind: 'overseer', incident: 'inc-0000000000000001', event: proposal.eventId, settlement: base });
    expect(sameActor(actor, actor)).toBe(true);
    expect(sameActor({ ...actor, settlement: 'x' }, actor)).toBe(false);
    expect(sameActor(undefined, actor)).toBe(false);
});
