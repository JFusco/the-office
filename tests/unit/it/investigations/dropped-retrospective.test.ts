import { expect, onTestFinished, test } from 'vitest';
import { investigationFixture } from './fixture';
import { investigationFollowUps } from '../../../../server/it/investigations/follow-ups';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { movedOnHandoffResolution } from '../../../../server/it/investigations/moved-on-handoff-resolution';
import { droppedRetrospectiveSource } from '../../../../server/it/investigations/dropped-retrospective';
import { learningDigest } from '../../../../server/knowledge/digest';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';

function dropped() {
    const { store, worker, close } = investigationFixture();
    onTestFinished(close);
    store.state.slackDeliveries = [];
    worker.requestId = 'harper-followup:recovery:check:send-1';
    worker.stage = 'conversation-readback';
    worker.failure!.category = 'other';
    const knowledge = store.state.knowledge!;
    knowledge.enabled = true;
    knowledge.followups = [{ id: 'recovery:check', source: { kind: 'recovery', id: 'check' }, key: '',
        handoffId: worker.requestId, history: [
            { disposition: 'needs-input', at: '2026-11-08T01:55:00Z', fingerprint: 'asked' },
            { disposition: 'unresolved', at: '2026-11-08T02:40:00Z', fingerprint: 'retrying' },
        ], disposition: 'unresolved', fingerprint: 'retrying', owner: 'Ellis', nextAction: '', evidence: [], createdAt: worker.startedAt, updatedAt: worker.endedAt }];
    syncInvestigations(store);
    const parent = store.state.it!.investigations![0];
    expect(parent.resolution?.receipt).toMatch(/^hand-off:/);
    const subject = { kind: 'investigation', id: parent.id };
    const event = 'investigation:' + parent.id + ':recovery:observation:proof';
    knowledge.learningConsumed = [event];
    const requestId = 'learning:' + learningDigest([subject, event]);
    const failed = { ...worker, role: 'knowledge' as const, stage: 'retrospective', id: 'read', requestId,
        startedAt: '2026-11-08T02:11:00Z', endedAt: '2026-11-08T02:12:00Z' };
    store.state.workLog!.push(failed);
    syncInvestigations(store);
    const entry = store.state.it!.investigations!.find(i => i.source.id === failed.id)!;
    return { store, parent, knowledge, entry, failed, requestId };
}

test('a dropped batch is traced to the underlying hand-off without crediting the failed worker or opening a new lesson', () => {
    const { store, parent, knowledge, entry, failed } = dropped();
    expect(droppedRetrospectiveSource(store, entry)).toBe(parent);
    expect(entry.resolution).toMatchObject({ kind: 'superseded', sourceId: parent.id });
    expect(investigationFollowUps(store)).toEqual([]);
    reconcileBlockerFollowups(store);
    syncInvestigations(store);
    expect(failed.status).toBe('failed');
    expect(knowledge.pending).toHaveLength(0);
    expect(knowledge.learningConsumed).toHaveLength(1);
});

test.each(['pending', 'accepted', 'missing event', 'unbound', 'receipt', 'claim', 'history', 'after', 'uncertain', 'proposed', 'stage'])(
    'a superseded retrospective needs continuing proof and clear ownership: %s', change => {
        const { store, parent, entry, failed, knowledge, requestId } = dropped();
        if (change === 'pending') knowledge.pending.push({ id: requestId } as never);
        if (change === 'accepted') knowledge.consumed.push(requestId);
        if (change === 'missing event') knowledge.learningConsumed = [];
        if (change === 'unbound') failed.requestId = 'another';
        if (change === 'receipt') parent.resolution!.receipt = 'hand-off:other';
        if (change === 'claim') expect(store.claimWork({ kind: 'retrospective', projectId: store.project.id, id: requestId }, 'test', 'retrospective')).toBeTruthy();
        if (change === 'history') knowledge.followups![0].history.pop();
        if (change === 'after') failed.endedAt = '2026-11-08T04:00:00Z';
        if (change === 'uncertain') store.state.workLog!.push({ ...failed, id: 'uncertain', failure: { category: 'uncertain-effect', detail: 'Uncertain', dispatched: true } });
        if (change === 'proposed') entry.report = { officeFix: { status: 'proposed' } } as never;
        if (change === 'stage') failed.stage = 'other';
        expect(movedOnHandoffResolution(store, entry)).toBeUndefined();
        expect(investigationFollowUps(store).some(row => row.id === entry.id)).toBe(true);
    });
