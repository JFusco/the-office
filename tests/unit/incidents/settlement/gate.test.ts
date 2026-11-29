import { expect, expectTypeOf, test } from 'vitest';
import { SETTLEMENT_STATUS, staleStateSettlementGate } from '../../../../server/incidents/settlement/gate';
import { modelDispatchGate } from '../../../../server/overseer/sandbox-qualification';

test('the shipped settlement gate and the reader dispatch gate are closed by their types', () => {
    expect(staleStateSettlementGate()).toEqual({ open: false, reason: SETTLEMENT_STATUS.reason });
    expect(SETTLEMENT_STATUS.reason).toContain('separate go-ahead');
    expectTypeOf(staleStateSettlementGate).returns.toEqualTypeOf<{ open: false; reason: string }>();
    expect(modelDispatchGate().open).toBe(false);
    expectTypeOf(modelDispatchGate).returns.toEqualTypeOf<{ open: false; reason: string }>();
});

test('no environment variable opens the gate', () => {
    const saved = { ...process.env };
    try {
        Object.assign(process.env, { OFFICE_SETTLEMENT: '1', OVERSEER_SETTLEMENT: 'open', SETTLEMENT_GATE: 'open' });
        expect(staleStateSettlementGate().open).toBe(false);
    } finally { process.env = saved; }
});
