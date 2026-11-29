import { createHash } from 'node:crypto';
import type { SettlementActor, SettlementProposal } from '../../../src/contracts/stale-state';
import { canonical } from '../canonical-json';
import { storedReason } from '../dismissal';

/** A proposal as it is recorded and compared: its reason kept in stored form, with the digest of what was sent. */
export type SettlementRequest = Omit<SettlementProposal, 'eventId' | 'expectedRevision' | 'reason'> & { reason: string; reasonDigest: string };

const sha = (text: string) => createHash('sha256').update(text).digest('hex');

/** The request a settlement is recorded and replayed as. The reason is kept as evidence only, in its stored form. */
export function settlementRequest(proposal: SettlementProposal): SettlementRequest {
    const { reason, packet, basis, settlements } = proposal;
    return { reason: storedReason(reason), reasonDigest: sha(reason), packet, basis, settlements };
}

/**
 * The digest every settled record carries: SHA-256 of the canonical route incident and the whole
 * proposal as it was sent, event ID, original revision and full reason included. A record bearing
 * it was written for exactly this request.
 */
export function settlementDigest(incident: string, proposal: SettlementProposal): string {
    return sha(canonical({ incident, proposal }));
}

/** The receipt the Office itself constructs and binds to each disposition it writes. */
export const settlementActor = (incident: string, proposal: SettlementProposal): SettlementActor =>
    ({ kind: 'overseer', incident, event: proposal.eventId, settlement: settlementDigest(incident, proposal) });

/** Two receipts are the same settlement. */
export const sameActor = (a: SettlementActor | undefined, b: Pick<SettlementActor, 'incident' | 'event' | 'settlement'>) =>
    !!a && a.kind === 'overseer' && a.incident === b.incident && a.event === b.event && a.settlement === b.settlement;
