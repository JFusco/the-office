import { expect, test } from 'vitest';
import { captureLearning } from '../../../server/knowledge/learning-events';
import { PACKET_LIMIT, type RetrospectivePacket } from '../../../server/knowledge/retrospective-facts';
import { deliveryMetrics } from '../../../server/knowledge/delivery-metrics';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { recordTrigger } from '../../../server/knowledge/record-trigger';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { job, knowledgeStore } from './knowledge-fixture';

const review = (prompts: string[]): KnowledgeRunner => (async (text: string) => {
    prompts.push(text);
    return { lessons: [], summary: 'Reviewed finding', unblock: { known: 'missing', decision: 'wait', next: 'check receipts' } };
}) as KnowledgeRunner;

test.each([true, false])('routine work plus a simultaneous change and completion cost one review in either order, direct first %s', async directFirst => {
    const { store, close } = knowledgeStore();
    try {
        const item = job({ status: 'completed', stage: 'closeout' }), k = store.state.knowledge!, prompts: string[] = [];
        const subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        if (directFirst) maintainLearning(store);
        captureLearning(store, subject, item.key, 'validate', 'verification', { verified: true, check: 'Fixture verification receipt' }, 'Verified');
        const materialRef = k.learningConsumed![0];
        for (let i = 0; i < 25; i++) captureLearning(store, subject, item.key, 'implement', String(i), { outcome: 'passed' }, 'Saved');
        maintainLearning(store);
        expect(k.pending).toHaveLength(1);
        const [batch] = k.pending;
        expect(batch.trigger).toBe('completed');
        expect(batch.eventIds).toHaveLength(27);
        expect(batch.omittedEvents).toBe(6);
        expect(k.consumed).not.toContain(item.id + ':completed');
        await runRetrospective(store, review(prompts), batch.id);
        maintainLearning(store);
        expect(prompts).toHaveLength(1);
        const facts = prompts[0].split('RETROSPECTIVE FACTS: ')[1];
        const packet = JSON.parse(facts) as RetrospectivePacket;
        expect(packet.catalog[materialRef].detail).toContain('Fixture verification receipt');
        expect(Object.values(packet.catalog).filter(proof => proof.kind === 'learning')).toHaveLength(8);
        expect(facts.length).toBeLessThanOrEqual(PACKET_LIMIT);
        expect(Buffer.byteLength(facts)).toBeLessThanOrEqual(65536);
        expect(k.consumed).toContain(item.id + ':completed');
        expect(k.retrospectives[0].eventIds).toHaveLength(27);
        expect(k.pending).toHaveLength(0);
        expect(deliveryMetrics(store, new Date('2026-01-01'), new Date('2027-01-01')).completed).toBe(1);
    } finally { close(); }
});

test('an unchanged stop keeps its brief across restart, then progress opens another episode and cancellation summarizes both', async () => {
    const { store, close } = knowledgeStore();
    try {
        const item = job({ status: 'blocked', stage: 'review' }), prompts: string[] = [];
        const subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        const stop = (index: number) => recordTrigger(store, { id: item.id + ':parked:' + index, jobId: item.id, key: item.key,
            trigger: 'parked', event: { stage: 'review', head: item.head, steps: index, reason: 'Read again ' + index } });
        stop(1);
        await runRetrospective(store, review(prompts), store.state.knowledge!.pending[0].id);
        const k = store.state.knowledge = structuredClone(store.state.knowledge!);
        const brief = structuredClone(k.unblockBriefs);
        stop(2);
        expect(k.pending).toEqual([]);
        expect(k.unblockBriefs).toEqual(brief);
        captureLearning(store, subject, item.key, 'implement', 'progress', { outcome: 'passed' }, 'Accepted');
        stop(3);
        expect(k.pending).toHaveLength(1);
        await runRetrospective(store, review(prompts), k.pending[0].id);
        expect(prompts).toHaveLength(2);
        item.status = 'cancelled';
        maintainLearning(store);
        await runRetrospective(store, review(prompts), k.pending[0].id);
        expect(prompts).toHaveLength(3);
        expect(prompts[2]).toContain('RETIRED FOCUS');
        expect(prompts[2]).toContain('Reviewed finding');
        expect(k.retrospectives.at(-1)?.trigger).toBe('retired');
    } finally { close(); }
});

test('repeated failed follow-up observations do not imply one retrospective per failed attempt', async () => {
    const { store, close } = knowledgeStore('cec');
    try {
        const subject = { kind: 'investigation' as const, id: 'one-incident' }, prompts: string[] = [];
        const k = store.state.knowledge!;
        for (let i = 0; i < 295; i++) {
            captureLearning(store, subject, '', 'recovery', 'observation-' + i, {
                disposition: 'needs-input', proof: { status: 'blocked', attempts: i },
            }, 'Readback ' + i);
            if (k.pending.length) await runRetrospective(store, review(prompts), k.pending[0].id);
        }
        expect(k.learningConsumed).toHaveLength(295);
        expect(prompts).toHaveLength(1);
        expect(k.retrospectives).toHaveLength(1);
    } finally { close(); }
});

test('two verified checks on the same head earn one review each across repeated reads', async () => {
    const { store, advance, close } = knowledgeStore();
    try {
        const item = job(), k = store.state.knowledge!, prompts: string[] = [];
        const subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        const observe = (check: string, identity: string) => captureLearning(store, subject, item.key, 'validate', identity,
            { outcome: 'passed', commit: item.head, verified: true, check, at: store.clock.now().toISOString(), summary: 'Read ' + identity }, 'Verified ' + identity);
        const run = review(prompts);
        for (const check of ['lint', 'integration']) {
            observe(check, 'first');
            const ready = scheduledRetrospectives(store, run);
            expect(ready.map(slot => slot.eligibility.state)).toEqual(['runnable']);
            expect(ready[0].claimEligible?.()).toBe(true);
            await ready[0].execute();
        }
        expect(k.retrospectives).toHaveLength(2);
        expect(k.retrospectives[1].review!.keys).not.toEqual(k.retrospectives[0].review!.keys);
        advance(1000);
        observe('lint', 'replay');
        observe('integration', 'replay');
        for (const slot of scheduledRetrospectives(store, run)) await slot.execute();
        expect(k.pending).toEqual([]);
        expect(prompts).toHaveLength(2);
    } finally { close(); }
});
