import { expect, test } from 'vitest';
import { coherentSendReceipt } from '../../../../server/conversations/slack/send-receipt';

const CREATED = '2026-12-08T12:00:00.000Z';
const TS = (Date.parse(CREATED) / 1000 + 1).toFixed(6);
const link = (channel: string, ts = TS) => `https://fixture.slack.com/archives/${channel}/p${ts.replace('.', '')}`;
const dm = { targetType: 'person' as const, targetId: 'UJOE123', channelId: 'DTEST123', messageTs: TS, permalink: link('DTEST123'), createdAt: CREATED };
const post = { targetType: 'channel' as const, targetId: 'CPOSTS123', channelId: 'CPOSTS123', messageTs: TS, permalink: link('CPOSTS123'), createdAt: CREATED };

test('a Slack link in a direct conversation confirms a message to a person', () => {
    expect(coherentSendReceipt(dm)).toBe(true);
});

test('a Slack link in the saved channel confirms a channel post', () => {
    expect(coherentSendReceipt(post)).toBe(true);
    expect(coherentSendReceipt({ ...post, targetId: 'GPRIVATE1', channelId: 'GPRIVATE1', permalink: link('GPRIVATE1') })).toBe(true);
});

test('a message sent up to five seconds before the delivery was saved still counts', () => {
    const early = (Date.parse(CREATED) / 1000 - 5).toFixed(6);
    expect(coherentSendReceipt({ ...dm, messageTs: early, permalink: link('DTEST123', early) })).toBe(true);
});

test.each([
    ['a user ID as the conversation for a person', { ...dm, channelId: 'UJOE123', permalink: link('UJOE123') }],
    ['a channel as the conversation for a person', { ...dm, channelId: 'CPOSTS123', permalink: link('CPOSTS123') }],
    ['a channel post in a channel other than its target', { ...post, channelId: 'COTHER123', permalink: link('COTHER123') }],
    ['a link with a query string', { ...dm, permalink: `${link('DTEST123')}?thread_ts=${TS}` }],
    ['a link to another message', { ...dm, permalink: link('DTEST123', (Number(TS) + 1).toFixed(6)) }],
    ['a message more than five seconds before the delivery', { ...dm, messageTs: (Date.parse(CREATED) / 1000 - 6).toFixed(6), permalink: link('DTEST123', (Date.parse(CREATED) / 1000 - 6).toFixed(6)) }],
    ['an unreadable delivery time', { ...dm, createdAt: 'not a time' }],
    ['empty receipt fields', { ...dm, channelId: '', messageTs: '', permalink: '' }],
])('%s is not a coherent receipt', (_name, receipt) => {
    expect(coherentSendReceipt(receipt)).toBe(false);
});
