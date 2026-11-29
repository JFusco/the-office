import { afterEach, expect, test } from 'vitest';
import { settlementReceipts } from '../../../../server/incidents/settlement/receipts';
import { humanMessage, settlementWorld, slackScenario, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
const actor = (event: string) => ({ kind: 'overseer' as const, incident: 'inc-0000000000000001', event, settlement: 'a'.repeat(64) });

test('receipts are found in every project, active and kept in history, whatever a proposal names', () => {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    const brain = w.stores.get('brain')!, cec = w.stores.get('cec')!, s = slackScenario(brain);
    s.original.supersededBy = { projectId: 'brain', replacementDeliveryId: 'x', originalFingerprint: '', replacementFingerprint: '', contextFingerprint: '', reason: '', at: '', actor: actor('e-active') };
    s.original.supersessionHistory = [{ ...s.original.supersededBy, actor: actor('e-old') }, { ...s.original.supersededBy, actor: undefined }];
    cec.state.messages.push(humanMessage({ id: 'gone', status: 'failed', resolvedBy: { messageId: 'r', project: 'cec', verifiedAt: '' }, resolutionHistory: [{ messageId: 'r0', project: 'cec', verifiedAt: '', actor: actor('e-archived') }] }));
    brain.state.maintenance = { runs: [{ id: 'run', retirement: { kind: 'incomplete-history', at: '', recordSha256: '', reason: '', actor: actor('e-run') } } as never], ledger: '', lastDaily: '', lastWeekly: '' };
    brain.state.it!.investigations = [{ id: 'case', retirement: { kind: 'incomplete-history', at: '', recordSha256: '', reason: '', requestId: 'joe' } } as never];
    expect(settlementReceipts(w.stores).map(({ projectId, kind, id, actor, active }) => [projectId, kind, id, actor.event, active])).toEqual([
        ['brain', 'slack-delivery', 'delivery', 'e-active', true],
        ['brain', 'slack-delivery', 'delivery', 'e-old', false],
        ['brain', 'maintenance', 'run', 'e-run', true],
        ['cec', 'message', 'gone', 'e-archived', false],
    ]);
});
