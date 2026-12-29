import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../../server/conversations/conversations';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { SlackMessages } from '../../../../server/conversations/slack';
import { Engine } from '../../../../server/scheduling/engine';
import { conversationRecheck } from '../../../../src/conversations/recheck';
import type { TeamMessage } from '../../../../src/shared';
import { supersessionFixture } from './fixture';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));

function fixture(error = 'Slack delivery could not be confirmed.') {
    const { store, advance, close, delivery, replacement, human, root } = supersessionFixture();
    cleanup.push(close);
    const state = store.state, engine = new Engine(store), chat = new Conversations(store, engine, root);
    const request: TeamMessage = { ...human, id: crypto.randomUUID(), status: 'failed', error };
    if (error.startsWith('Session interrupted')) request.status = 'interrupted';
    request.requestId = delivery.requestId = request.id;
    state.messages.push(request);
    state.outbox = currentOutbox(store);
    const topic = { role: 'pm' as const, actionId: `message:${request.id}`, ticket: request.ticket };
    const data = { ...topic, id: crypto.randomUUID(), body: 'Check the original Slack delivery', recheck: true,
        recheckRevision: conversationRecheck(state, topic)!.revision };
    const { channelId, messageTs, permalink } = replacement;
    const verify = vi.spyOn(engine.agents, 'verifySlack').mockResolvedValue({
        found: true, channelId, messageTs, permalink, targetId: delivery.targetId, workspaceId: delivery.workspaceId,
        text: delivery.text, preview: '', detail: 'Synthetic read-back',
    });
    const send = vi.spyOn(engine.agents, 'sendSlack').mockRejectedValue(new Error('Unexpected send'));
    const followup = vi.spyOn(engine.agents, 'followup').mockRejectedValue(new Error('Unexpected discussion'));
    function noDispatch() {
        expect(send).not.toHaveBeenCalled();
        expect(followup).not.toHaveBeenCalled();
        expect(state.coordination?.requests ?? []).toEqual([]);
        expect(state.deliveryQueue ?? []).toEqual([]);
    }
    function legacyReader() {
        const id = crypto.randomUUID();
        const row: TeamMessage = { ...request, id, requestId: id, status: 'queued', actionId: topic.actionId, body: data.body, error: '' };
        state.messages.push(row);
        return row;
    }
    return { store, state, advance, engine, chat, data, delivery, verify, send, followup, noDispatch, legacyReader };
}

test.each([true, false])('a failed human send keeps one stable verification through dispatch (explicit check %s)', async explicit => {
    const { store, state, advance, chat, data, delivery, verify, noDispatch } = fixture();
    advance(60000);
    const input = explicit ? data : { ...data, recheck: false, recheckRevision: undefined };
    const reader = chat.enqueue(input);
    expect(chat.enqueue(input)).toBe(reader);
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('No check');
    advance(60000);
    state.outbox = currentOutbox(store);
    expect(conversationRecheck(state, data, reader)?.revision).toBe(data.recheckRevision);
    await chat.pump(reader.id);
    expect(reader.status, reader.error).toBe('answered');
    expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
    expect(state.outbox.filter(row => row.id === data.actionId)).toMatchObject([{ status: 'resolved' }]);
    expect(chat.enqueue(input)).toBe(reader);
    noDispatch();
});

test.each(['new', 'legacy'])('a %s reader acknowledges a confirmation that arrived while queued without another lookup', async kind => {
    const { store, engine, chat, data, delivery, verify, noDispatch, legacyReader } = fixture();
    const reader = kind === 'new' ? chat.enqueue(data) : legacyReader();
    await new SlackMessages(store, engine.agents).verify(delivery);
    await chat.pump(reader.id);
    expect(reader.status, reader.error).toBe('answered');
    expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
    noDispatch();
});

test('legacy readers of an interrupted send share the saved confirmation of that exact delivery', async () => {
    const { chat, delivery, verify, noDispatch, legacyReader } = fixture('Session interrupted before completion.');
    const first = legacyReader(), second = legacyReader();
    await chat.pump(first.id);
    await chat.pump(second.id);
    expect(first.status, first.error).toBe('answered');
    expect(second.status, second.error).toBe('answered');
    expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
    noDispatch();
});

test('a confirmed delivery without a matching prior read-back preserves ordinary follow-up for an unrelated failure', async () => {
    const { chat, delivery, verify, send, followup, legacyReader, state } = fixture('An unrelated conversation failure.');
    const first = legacyReader();
    await chat.pump(first.id);
    expect(first.status, first.error).toBe('answered');
    const savedReply = state.messages.find(row => row.requestId === first.id && row.from === 'pm')!;
    savedReply.receipts.find(row => row.action === 'slack-send')!.id = 'another-delivery';
    const second = legacyReader();
    followup.mockResolvedValue({
        reply: 'Ordinary follow-up', handoffProject: '', pickupChange: null, question: '', notifyRoles: [],
        goalChanges: [], slackRequests: [], notes: [], receipts: [],
    });
    await chat.pump(second.id);
    expect(second.status, second.error).toBe('answered');
    expect(followup).toHaveBeenCalledExactlyOnceWith('pm', second);
    expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
    expect(send).not.toHaveBeenCalled();
    expect(state.coordination?.requests ?? []).toEqual([]);
});

test.each(['payload', 'revision', 'different confirmation', 'duplicate', 'legacy duplicate', 'legacy wrong role', 'legacy wrong ticket'])(
    'a reader refuses a changed or ambiguous Slack subject (%s) without discussing or sending it', async change => {
        const { state, chat, data, delivery, verify, noDispatch, legacyReader } = fixture();
        const reader = change.startsWith('legacy') ? legacyReader() : chat.enqueue(data);
        if (change === 'payload') delivery.text += ' changed';
        if (change === 'revision') delivery.updatedAt = '2026-11-08T03:01:00Z';
        if (change === 'different confirmation') Object.assign(delivery, { status: 'confirmed', id: 'different' });
        if (change.endsWith('duplicate')) state.slackDeliveries!.push({ ...delivery, id: 'other' });
        if (change === 'legacy wrong role') reader.to = 'qa';
        if (change === 'legacy wrong ticket') reader.ticket = '';
        await chat.pump(reader.id);
        expect(reader.status).toBe('failed');
        expect(verify).not.toHaveBeenCalled();
        noDispatch();
    });
