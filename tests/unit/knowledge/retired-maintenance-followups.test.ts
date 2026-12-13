import { expect, onTestFinished, test } from 'vitest';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { learningMetrics } from '../../../server/knowledge/learning-metrics';
import { knowledgeStore, maintenanceRun } from './knowledge-fixture';

function fixture() {
    const { store, advance, close } = knowledgeStore();
    onTestFinished(close);
    const run = maintenanceRun({ id: 'original', nativeRunId: 'failed', stage: 'brain-maintenance',
        status: 'blocked', endedAt: '2026-11-06T09:30:00Z', error: 'Original evidence missing' });
    const runs = [run];
    store.state.maintenance = { runs, ledger: '', lastDaily: '', lastWeekly: '' };
    const archive = () => {
        run.retirement = { kind: 'incomplete-history', at: store.clock.now().toISOString(), requestId: 'archive',
            recordSha256: 'a'.repeat(64), reason: 'Retain the failed native run as incomplete history.',
            failedNative: { caseKey: 'b'.repeat(64), evidence: 'c'.repeat(64), proof: 'd'.repeat(64) } };
    };
    const pass = () => { reconcileBlockerFollowups(store); advance(1000); };
    return { store, knowledge: store.state.knowledge!, run, runs, pass, archive };
}

test('a failed native retirement ends only its prior handoff without teaching a recovery', () => {
    const { store, knowledge, run, runs, pass, archive } = fixture();
    pass();
    const original = knowledge.followups!.find(item => item.source.id === run.id)!;
    const first = structuredClone(original.history[0]);
    expect(first.disposition).toBe('unresolved');
    expect(store.state.messages).toHaveLength(1);
    store.state.messages[0].status = 'answered';
    const messages = structuredClone(store.state.messages);
    const learning = () => [knowledge.pending, knowledge.learningConsumed, knowledge.retrospectives];
    const before = structuredClone(learning());
    archive();
    const saved = structuredClone(run);
    pass();
    runs.push(maintenanceRun({ id: 'later', supersedes: [run.id] }));
    pass();
    pass();
    expect(run).toEqual(saved);
    expect(original.history).toEqual([first, expect.objectContaining({ disposition: 'superseded' })]);
    expect(original.resolvedAt).toBeUndefined();
    expect(original.nextAction).toContain('incomplete history');
    expect(learning()).toEqual(before);
    expect(store.state.messages).toEqual(messages);
    expect(learningMetrics(knowledge, '2026-11-01', store.clock.now().toISOString()))
        .toMatchObject({ superseded: 1, resolved: 0, unresolved: 0 });
});

test('an archived failure first seen after retirement creates no follow-up and leaves another stop eligible', () => {
    const { store, knowledge, runs, pass, archive } = fixture();
    archive();
    runs.push(maintenanceRun({ id: 'current', status: 'blocked', error: 'A different stop' }));
    pass();
    pass();
    expect(knowledge.followups?.map(row => row.id)).toEqual(['maintenance:current']);
    expect(store.state.messages.map(message => message.actionId)).toEqual(['harper:maintenance:current']);
});
