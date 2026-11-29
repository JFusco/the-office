import { expect, test } from 'vitest';
import { SETTLEMENT_EVENT_ID, SettlementCandidatesSchema, SettlementProposalSchema } from '../../../src/contracts/stale-state';

const slack = { subject: 'brain/slack-delivery/ask', digest: 'a'.repeat(64), mapping: 'supersede-slack-delivery', records: { supersessions: [{ original: { id: 'delivery', fingerprint: 'b'.repeat(64) }, replacement: { id: 'replacement', fingerprint: 'c'.repeat(64) }, request: { id: 'replace' }, context: 'd'.repeat(64) }] } };
const proposal = {
    eventId: 'inc-settlement:00000000-0000-4000-8000-000000000001', expectedRevision: 2, packet: 'e'.repeat(64), reason: 'Stale.',
    basis: { inputIdentity: 'f'.repeat(64), reservations: ['r-1', 'r-2'], release: { commit: '1'.repeat(40), manifestDigest: '2'.repeat(64) } }, settlements: [slack],
};

test('a proposal is strict, bounded and ordered', () => {
    expect(SettlementProposalSchema.parse(proposal)).toEqual(proposal);
    const refused = [
        { ...proposal, extra: true },
        { ...proposal, eventId: 'overseer-settle-1' },
        { ...proposal, reason: '   ' },
        { ...proposal, reason: 'x'.repeat(4001) },
        { ...proposal, basis: { ...proposal.basis, reservations: ['r-1', 'r-1'] } },
        { ...proposal, settlements: [] },
        { ...proposal, settlements: [slack, slack] },
        { ...proposal, settlements: [{ ...slack, subject: 'z' }, { ...slack, subject: 'a' }] },
        { ...proposal, settlements: Array.from({ length: 51 }, (_, index) => ({ ...slack, subject: `s${String(index).padStart(3, '0')}` })) },
        { ...proposal, settlements: [{ ...slack, mapping: 'delete-row' }] },
        { ...proposal, settlements: [{ ...slack, records: { supersessions: [slack.records.supersessions[0], { ...slack.records.supersessions[0], original: { id: 'a', fingerprint: 'b'.repeat(64) } }] } }] },
        { ...proposal, settlements: [{ ...slack, digest: 'A'.repeat(64) }] },
    ];
    for (const value of refused) expect(SettlementProposalSchema.safeParse(value).success, JSON.stringify(value).slice(0, 120)).toBe(false);
});

test('settlement event IDs are reserved to their own form', () => {
    expect(SETTLEMENT_EVENT_ID.test('inc-settlement:00000000-0000-4000-8000-000000000001')).toBe(true);
    for (const id of ['inc-settlement:', 'inc-0123456789abcdef:subject-observed', 'joe-dismiss-1', 'inc-settlement:00000000-0000-4000-8000-00000000000Z']) expect(SETTLEMENT_EVENT_ID.test(id), id).toBe(false);
});

test('a candidate reading carries supported records or an unsupported reason per subject, in key order', () => {
    const reading = { incident: 'inc-0123456789abcdef', revision: 2, packet: 'e'.repeat(64), subjects: [slack, { subject: 'brain/zz', digest: 'a'.repeat(64), unsupported: 'held' }] };
    expect(SettlementCandidatesSchema.parse(reading)).toEqual(reading);
    expect(SettlementCandidatesSchema.safeParse({ ...reading, subjects: [...reading.subjects].reverse() }).success).toBe(false);
    expect(SettlementCandidatesSchema.safeParse({ ...reading, subjects: [{ subject: 'x', digest: 'a'.repeat(64) }] }).success).toBe(false);
});
