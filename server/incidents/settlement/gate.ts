/**
 * Whether the Office may settle stale state for the repair runner (Overseer phase 8). The shipped
 * gate is closed: Joe has not authorized live settlement, so both settlement routes refuse before
 * they read anything, and the housekeeping lapse is not run. Opening it is a separate go-ahead from
 * Joe and a change to this file; no request, environment variable or configuration opens it.
 * Tests supply their own gate.
 */
export const SETTLEMENT_STATUS = { reason: 'Live stale-state settlement is not authorized: Overseer phase 8 ships it disabled until Joe gives a separate go-ahead' } as const;

export type SettlementGate = () => { open: boolean; reason: string };

export function staleStateSettlementGate(): { open: false; reason: string } {
    return { open: false, reason: SETTLEMENT_STATUS.reason };
}
