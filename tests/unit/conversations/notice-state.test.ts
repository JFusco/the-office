import { afterEach, expect, test } from 'vitest';
import type { MergeNotice, SlackDelivery } from '../../../src/shared';
import { configureChannelNotices, queueChannelNotice } from '../../../server/conversations/channel-notice';
import { configureNotices, noticeState as fromNotifications } from '../../../server/conversations/notifications';
import { noticeState, reconcileNoticeConfirmations } from '../../../server/conversations/notice-state';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { savedState } from '../store/saved-state-fixture';

const stores: Store[] = [];
afterEach(() => { for (const store of stores.splice(0)) store.close(); });

function setup() {
    const store = new Store(':memory:');
    stores.push(store);
    store.state.coordination = coordination();
    return store;
}

const createdAt = '2026-12-01T00:00:00Z';
const merge = { prUrl: 'https://example.invalid/pull/7', mergeCommit: 'a'.repeat(40) };
const defaults = { enabled: false, recipients: 'both', workspace: 'Verndale', mappings: '', enabledAt: '' };
const person = { enabled: true, recipients: 'assignee', workspace: 'Fixture', mappings: 'user = Person' };
const channel = { enabled: true, channelId: 'C123', channelName: 'merges', workspaceId: 'T123', mentionIds: ['U123'] };

function entry(id: string) {
    return { id, key: 'GH-7', event: id, identity: 'user', email: '', text: 'Delivered', createdAt, detail: 'Waiting' };
}

function delivery(requestId: string, sequence: number): SlackDelivery {
    const messageTs = `1796083200.${String(sequence).padStart(6, '0')}`;
    return {
        id: `delivery-${sequence}`, requestId, status: 'confirmed', targetType: 'person', targetId: 'U123',
        targetName: 'Person', workspaceId: 'T123', text: 'Delivered', channelId: 'D123', messageTs,
        permalink: `https://fixture.slack.com/archives/D123/p${messageTs.replace('.', '')}`,
        sessionId: '', createdAt, updatedAt: createdAt, error: '',
    };
}

test('channel and person paths start with identical defaults but never share state between stores', () => {
    expect(fromNotifications).toBe(noticeState);
    const a = setup(), b = setup();
    queueChannelNotice(a, { ...merge, key: 'GH-7', mergedAt: createdAt, text: 'Delivered' });
    const first = a.state.coordination!.notices;
    expect(first).toEqual({ policy: defaults, entries: [] });
    expect(noticeState(a)).toBe(first);
    const second = noticeState(b);
    expect(second).toEqual(first);
    expect(second.policy).not.toBe(first?.policy);
    expect(second.entries).not.toBe(first?.entries);
});

test.each(['channel', 'person'])('configuring %s first preserves both settings and queued history', first => {
    const store = setup();
    const configurePerson = () => configureNotices(store, person);
    const configureChannel = () => configureChannelNotices(store, channel);
    const [start, finish] = first === 'channel' ? [configureChannel, configurePerson] : [configurePerson, configureChannel];
    start();
    const state = noticeState(store);
    if (first === 'channel') expect(state.policy).toMatchObject(defaults);
    const queued: MergeNotice = { ...entry('queued'), ...merge, status: 'queued' };
    state.entries.push(queued);
    finish();
    expect(noticeState(store)).toBe(state);
    expect(state.policy).toMatchObject({ ...person, channel });
    expect(state.entries).toEqual([{ ...entry('queued'), ...merge, status: 'queued' }]);
});

test('only the first confirmed delivery for each eligible notice settles it, once per batch', () => {
    const store = setup();
    const notices = noticeState(store);
    const entries: MergeNotice[] = [
        { ...entry('merge'), ...merge, status: 'uncertain' },
        { ...entry('goal'), kind: 'goal', goalId: 'g', goalTitle: 'Goal', completedAt: createdAt, policyVersion: 'v', status: 'working' },
        { ...entry('run'), kind: 'maintenance', runId: 'r', policyVersion: 'v', status: 'blocked' },
        { ...entry('queued'), ...merge, status: 'queued' },
        { ...entry('cancelled'), ...merge, status: 'cancelled' },
        { ...entry('sent'), ...merge, status: 'sent', detail: 'Original link' },
        { ...entry('unconfirmed'), ...merge, status: 'uncertain' },
        { ...entry('missing'), ...merge, status: 'working' },
    ];
    notices.entries.push(...entries);
    const confirmed = entries.slice(0, 6).map((notice, i) => delivery(notice.id, i + 1));
    const deliveries: SlackDelivery[] = [
        { ...delivery('merge', 7), status: 'verifying' }, ...confirmed, delivery('merge', 8),
        { ...delivery('unconfirmed', 9), status: 'uncertain' }, delivery('missing-other', 10),
    ];
    store.state.slackDeliveries = structuredClone(deliveries);
    const expected = entries.map((notice, i) => i < 3 ? { ...notice, status: 'sent', detail: confirmed[i].permalink } : { ...notice });
    const events = () => store.state.events.filter(event => event.kind === 'notices-reconciled');

    reconcileNoticeConfirmations(store);
    expect(notices.entries).toEqual(expected);
    expect(savedState(store).coordination?.notices?.entries).toEqual(expected);
    expect(events()).toMatchObject([{ role: 'pm', message: 'Merge notification delivery verified; no message resent.' }]);

    reconcileNoticeConfirmations(store);
    expect(notices.entries).toEqual(expected);
    expect(store.state.slackDeliveries).toEqual(deliveries);
    expect(events()).toHaveLength(1);
});

test('checking old records never creates missing state or reports a confirmation', () => {
    const store = setup();
    const revision = store.state.revision;
    delete store.state.coordination;
    reconcileNoticeConfirmations(store);
    expect(store.state.coordination).toBeUndefined();
    store.state.coordination = coordination();
    reconcileNoticeConfirmations(store);
    expect(store.state.coordination.notices).toBeUndefined();
    const waiting: MergeNotice = { ...entry('waiting'), ...merge, status: 'blocked' };
    noticeState(store).entries.push(waiting);
    delete store.state.slackDeliveries;
    reconcileNoticeConfirmations(store);
    expect(store.state.slackDeliveries).toBeUndefined();
    expect(waiting).toMatchObject({ status: 'blocked', detail: 'Waiting' });
    expect(store.state.revision).toBe(revision);
});
