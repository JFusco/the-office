import { expect, test } from 'vitest';
import { PairedQAError } from '../../../../../server/delivery/readiness/major-upgrades/qa-stop';
import { stopReason } from '../../../../../server/delivery/pipeline/stop-reason';
import { stoppedDeliveryTitle } from '../../../../../server/conversations/stopped-delivery-title';
import { stopCause } from '../../../../../server/scheduling/stop-cause';
import type { LocalQAStop } from '../../../../../src/contracts/work';

test.each([
    ['before', 'install', 'failed', 'Dependency installation failed (exit 1) before', 'failed'],
    ['after', 'test', 'failed', 'Tests failed (exit 1) after', 'failed'],
    ['after', 'install', 'timeout', 'Dependency installation timed out after', 'interrupted'],
    ['before', 'test', 'interrupted', 'Tests interrupted (SIGTERM) before', 'interrupted'],
    ['before', 'test', 'surviving-helpers', 'Tests stopped because helpers outlived the runner before', 'interrupted'],
] as const)('the outbox names the %s %s %s without publishing its logs', (side, step, outcome, expected, cause) => {
    const detail: LocalQAStop = { side, step, outcome, diagnostic: 'private.json', exit: outcome === 'failed' ? 1 : null,
        signal: outcome === 'interrupted' ? 'SIGTERM' : null };
    const stop = stopReason(new PairedQAError(detail), false, new Date());
    expect(stop).toMatchObject({ kind: 'local-qa', localQA: detail });
    expect(stopCause({ stop })).toBe(cause);
    expect(stoppedDeliveryTitle({ key: 'GH-7', stage: 'validate', stop })).toBe('GH-7 · ' + expected + ' the major upgrade');
});
