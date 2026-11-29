import { expect, test } from 'vitest';
import { supersedeSlackDelivery } from '../../../../server/conversations/slack/supersede-delivery';
import { supersedingDelivery } from '../../../../server/conversations/slack/supersession-proof';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { diagnosticSnapshot } from '../../../../server/it/diagnostic-snapshot';
import { projectOutbox } from '../../../../server/conversations/outbox';
import { commandRoute } from '../../../../server/office/http/commands';
import { supersessionFixture } from './fixture';
import { markAwaitingRepair } from '../../incidents/repair/mark-fixture';

test('operator closeout removes both Slack alerts and IT attention, retaining uncertainty, history and budget', () => {
    const f = supersessionFixture(); try {
        syncInvestigations(f.store); const entry = f.store.state.it!.investigations![0]; entry.status = 'blocked'; entry.attempts = 1;
        f.store.state.outbox = projectOutbox(f.store.state); expect(f.store.state.outbox.filter(item => item.status === 'open').map(item => item.id.split(':')[0])).toEqual(['message']);
        const original = structuredClone(f.delivery); const first = supersedeSlackDelivery(f.store, f.input);
        expect(supersedeSlackDelivery(f.store, f.input)).toEqual(first);
        expect(f.delivery.status).toBe(original.status); expect(f.delivery.error).toBe(original.error); expect(f.delivery.text).toBe(original.text);
        expect(entry).toMatchObject({ status: 'resolved', attempts: 1, resolution: { kind: 'superseded', sourceId: 'replacement', receipt: f.replacement.permalink } });
        expect(projectOutbox(f.store.state).every(item => item.status === 'resolved')).toBe(true); expect(projectOutbox(f.store.state)).toHaveLength(1);
        expect(diagnosticSnapshot(f.store)).toMatchObject({ status: 'monitoring', followUps: [] });
        f.replacement.status = 'uncertain'; syncInvestigations(f.store);
        expect(entry.status).toBe('blocked'); expect(projectOutbox(f.store.state).some(item => item.id === 'message:notice' && item.status === 'open')).toBe(true);
    } finally { f.close(); }
});
test.each(['unconfirmed', 'recipient', 'workspace', 'old', 'future-receipt', 'topic', 'unrelated', 'nonhuman', 'self', 'absent', 'duplicate'])('operator rejects %s replacement without changing audit state', change => {
    const f = supersessionFixture(); try {
        if (change === 'unconfirmed') f.replacement.status = 'verifying';
        if (change === 'recipient') f.replacement.targetId = 'UOTHER';
        if (change === 'workspace') f.replacement.workspaceId = 'TOTHER';
        if (change === 'old') f.replacement.createdAt = '2026-11-07T00:00:00Z';
        if (change === 'future-receipt') f.replacement.createdAt = '2026-11-08T02:21:00Z';
        if (change === 'topic') f.human.ticket = 'GH-999';
        if (change === 'unrelated') f.replacement.text = 'Different PR';
        if (change === 'nonhuman') f.human.from = 'pm';
        if (change === 'self') f.input.replacementDeliveryId = 'delivery';
        if (change === 'absent') f.input.replacementDeliveryId = 'not-here';
        if (change === 'duplicate') f.store.state.slackDeliveries!.push({ ...f.replacement });
        const before = JSON.stringify(f.store.state.slackDeliveries);
        expect(() => supersedeSlackDelivery(f.store, f.input)).toThrow(); expect(JSON.stringify(f.store.state.slackDeliveries)).toBe(before);
    } finally { f.close(); }
});
test('a failed proof can be explicitly reconciled with renewed receipt evidence, preserving its previous record', () => {
    const f = supersessionFixture(); try {
        supersedeSlackDelivery(f.store, f.input); const previous = structuredClone(f.delivery.supersededBy);
        f.replacement.text += '\nCorrected follow-up'; expect(supersedingDelivery(f.store.state, f.delivery)).toBeUndefined();
        supersedeSlackDelivery(f.store, f.input); expect(f.delivery.supersessionHistory).toEqual([previous]); expect(supersedingDelivery(f.store.state, f.delivery)?.id).toBe('replacement');
    } finally { f.close(); }
});
test('the project-scoped operator route records verified closeout without a provider runner', async () => {
    const f = supersessionFixture(); try {
        const url = new URL('http://127.0.0.1/api/commands?project=brain');
        const response = await commandRoute(new Request(url, { method: 'POST', body: JSON.stringify({ action: 'supersede-slack-delivery', slackSupersession: f.input }) }), url, { store: f.store, project: f.store.project } as any);
        expect(response!.status).toBe(202); expect(f.delivery.supersededBy?.replacementDeliveryId).toBe('replacement');
    } finally { f.close(); }
});

test('a future timestamp cannot produce a valid closeout and a channel receipt must match the channel', () => {
    const f = supersessionFixture(); try {
        const ts = (f.store.clock.now().getTime() / 1000 + 1000).toFixed(6); f.replacement.messageTs = ts; f.replacement.permalink = `https://fixture.slack.com/archives/D123/p${ts.replace('.', '')}`;
        expect(() => supersedeSlackDelivery(f.store, f.input)).toThrow('future');
    } finally { f.close(); }
    const channel = supersessionFixture(); try {
        channel.delivery.targetType = channel.replacement.targetType = 'channel'; channel.delivery.targetId = channel.replacement.targetId = 'C123';
        expect(() => supersedeSlackDelivery(channel.store, channel.input)).toThrow('same recipient');
    } finally { channel.close(); }
});

test('closing out a Slack delivery saves the outbox as it reads now: a stop a harness repair covers stays out of it', () => {
    const f = supersessionFixture(); try {
        f.store.state.coordination!.jobs = [{ id: 'job', key: 'GH-173', status: 'blocked', stage: 'lead-pr', requestedAt: '2026-11-07T19:00:00Z', detail: 'Error: Worktree is missing', head: 'abc1234', stop: { kind: 'unclassified', at: '2026-11-07T19:46:40.000Z' }, steps: [], pr: 176, prUrl: 'https://example.test/pr/176', retry: { attempts: 3, nextAt: '', history: [], exhausted: true } }] as any;
        const at = f.store.clock.now().toISOString(), open = () => f.store.state.outbox.filter(item => item.status === 'open').map(item => item.id);
        markAwaitingRepair(f.store.state, 'brain', { kind: 'delivery', id: 'job' }, 'lead-pr', { since: at, progressAt: at });
        expect(projectOutbox(f.store.state, f.store.clock.now()).filter(item => item.status === 'open').map(item => item.id)).toContain('ticket-job:job');
        supersedeSlackDelivery(f.store, f.input);
        expect(open()).not.toContain('ticket-job:job');
    } finally { f.close(); }
});

test('the Overseer branch needs the explicit binding, resolves only the bound delivery investigation and admits nothing else', () => {
    const f = supersessionFixture(); try {
        syncInvestigations(f.store);
        const entry = f.store.state.it!.investigations!.find(candidate => candidate.source.kind === 'slack')!, count = f.store.state.it!.investigations!.length;
        // A failure ordinary sync would admit as a new case.
        f.store.state.workLog!.push({ ...f.worker, id: 'unrelated', requestId: 'other', failure: { category: 'other', dispatched: true, detail: 'x' } });
        const actor = { kind: 'overseer' as const, incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'a'.repeat(64) };
        const before = JSON.stringify(f.store.state.slackDeliveries);
        expect(() => supersedeSlackDelivery(f.store, f.input, actor)).toThrow('does not name this original');
        expect(JSON.stringify(f.store.state.slackDeliveries)).toBe(before);
        f.human.slackReplacement = { originalDeliveryId: 'delivery', reason: 'bound' };
        expect(supersedeSlackDelivery(f.store, f.input, actor)).toMatchObject({ replacementDeliveryId: 'replacement', actor });
        expect(entry).toMatchObject({ status: 'resolved', resolution: { kind: 'superseded', sourceId: 'replacement' } });
        expect(f.store.state.it!.investigations).toHaveLength(count);
        expect(f.store.replay(0).at(-1)?.message).toContain('the Overseer recorded for incident inc-0000000000000001');
        // A proof that still holds is never replaced by the Overseer, not even by the same replacement.
        expect(() => supersedeSlackDelivery(f.store, f.input, { ...actor, event: 'inc-settlement:00000000-0000-4000-8000-000000000002' })).toThrow('still holds');
    } finally { f.close(); }
});

test("the operator may take a replacement created at the original's own instant; the Overseer takes only a strictly newer one", () => {
    const f = supersessionFixture(); try {
        f.replacement.createdAt = f.delivery.createdAt;
        f.human.slackReplacement = { originalDeliveryId: 'delivery', reason: 'bound' };
        const actor = { kind: 'overseer' as const, incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'a'.repeat(64) };
        const before = JSON.stringify(f.store.state.slackDeliveries);
        expect(() => supersedeSlackDelivery(f.store, f.input, actor)).toThrow('not strictly newer');
        expect(JSON.stringify(f.store.state.slackDeliveries)).toBe(before);
        expect(supersedeSlackDelivery(f.store, f.input)).toMatchObject({ replacementDeliveryId: 'replacement' });
        expect(f.delivery.supersededBy).not.toHaveProperty('actor');
    } finally { f.close(); }
});
