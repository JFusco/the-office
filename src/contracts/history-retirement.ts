import type { SettlementActor } from './stale-state';

/**
 * Explicit disposition of an incomplete historical record, never proof of success or a corrected
 * cause. Joe's operator request carries its request ID; the Overseer's stale-state settlement
 * (Overseer phase 8) carries its actor, naming the incident and event instead. A record written
 * before the Overseer could settle anything is always Joe's.
 */
export type HistoryRetirement = {
    kind: 'incomplete-history';
    at: string;
    recordSha256: string;
    reason: string;
} & ({ requestId: string; actor?: never } | { actor: SettlementActor; requestId?: never });
export interface HistoryRetirementIntent {
    acceptIncompleteHistory: true;
    reason: string;
    targets: { kind: 'maintenance' | 'investigation'; id: string; sha256: string }[];
}
