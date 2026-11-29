import { afterEach, expect, test } from 'vitest';
import { matchingRetry, reconcileConversation } from '../../../server/conversations/reconcile-conversation';
import { conversationScenario, humanMessage, settlementWorld, type SettlementWorld } from '../incidents/settlement/settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
function setup() {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    const brain = w.stores.get('brain')!, cec = w.stores.get('cec')!;
    return { w, brain, cec, ...conversationScenario(brain, cec) };
}
const actor = { kind: 'overseer' as const, incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'a'.repeat(64) };
const input = { id: 'old', replacementProject: 'cec', replacementId: 'retry' };

test("Joe's command records the retry he names across projects, with the substring match and an empty receipt list, as before", () => {
    const f = setup();
    expect(matchingRetry(f.brain, f.cec, input)).toMatchObject({ original: { id: 'old' }, retry: { id: 'retry' }, reply: { id: 'reply' } });
    reconcileConversation(f.brain, f.cec, input, f.w.now());
    expect(f.original).toMatchObject({ status: 'failed', error: 'Old schema failure', resolvedBy: { messageId: 'retry', project: 'cec', verifiedAt: f.w.now().toISOString() } });
    expect(f.original.resolvedBy).not.toHaveProperty('actor');
    expect(f.brain.replay(0).at(-1)?.message).toBe('Earlier failed conversation has a verified completed retry. Original failure retained in history.');
    expect(() => reconcileConversation(f.brain, f.cec, { ...input, replacementId: 'missing' }, f.w.now())).toThrow('A matching completed retry and certain reply are required');
});

test('the Overseer records itself and its proof, refuses a resolution already there, and an identical operator call keeps its receipt', () => {
    const f = setup(), proof = { original: { project: 'brain', id: 'old', digest: 'a'.repeat(64) }, retry: { project: 'cec', id: 'retry', digest: 'b'.repeat(64) }, reply: { project: 'cec', id: 'reply', digest: 'c'.repeat(64) } };
    reconcileConversation(f.brain, f.cec, input, f.w.now(), { actor, proof });
    expect(f.original.resolvedBy).toMatchObject({ messageId: 'retry', actor, proof });
    expect(f.brain.replay(0).at(-1)?.message).toContain('the Overseer recorded it for incident inc-0000000000000001');
    expect(() => reconcileConversation(f.brain, f.cec, input, f.w.now(), { actor, proof })).toThrow('already resolved');
    reconcileConversation(f.brain, f.cec, input, f.w.now());
    expect(f.original.resolvedBy).toMatchObject({ messageId: 'retry', actor, proof });
    expect(f.original.resolutionHistory).toBeUndefined();
});

test("Joe choosing another retry makes his choice active and keeps the Overseer's resolution in history, in one transaction", () => {
    const f = setup();
    reconcileConversation(f.brain, f.cec, input, f.w.now(), { actor, proof: { original: { project: 'brain', id: 'old', digest: 'a'.repeat(64) }, retry: { project: 'cec', id: 'retry', digest: 'b'.repeat(64) }, reply: { project: 'cec', id: 'reply', digest: 'c'.repeat(64) } } });
    f.cec.state.messages.push(humanMessage({ id: 'retry-joe', body: 'Joe: Discuss CEC goals', createdAt: '2026-11-20T12:00:00.000Z' }), humanMessage({ id: 'reply-joe', requestId: 'retry-joe', from: 'pm', to: 'human' as never }));
    reconcileConversation(f.brain, f.cec, { ...input, replacementId: 'retry-joe' }, f.w.now());
    expect(f.original.resolvedBy).toEqual({ messageId: 'retry-joe', project: 'cec', verifiedAt: f.w.now().toISOString() });
    expect(f.original.resolutionHistory).toEqual([expect.objectContaining({ messageId: 'retry', actor })]);
});
