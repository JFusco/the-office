import { slackMessageUrl, type SlackDelivery } from '../../../src/shared';

type Receipt = Pick<SlackDelivery, 'targetType' | 'targetId' | 'channelId' | 'messageTs' | 'permalink' | 'createdAt'>;

/**
 * True when a Slack send's own receipt is enough to confirm it: a Slack message link in a `D`
 * conversation for a person, or in the saved channel for a channel post, sent no more than five
 * seconds before the delivery was saved. The text and the workspace are not checked.
 */
export function coherentSendReceipt(delivery: Receipt): boolean {
    const sent = Number(delivery.messageTs) * 1000, created = Date.parse(delivery.createdAt);
    return slackMessageUrl(delivery.permalink, delivery.channelId, delivery.messageTs)
        && (delivery.targetType === 'person' ? delivery.channelId.startsWith('D') : delivery.channelId === delivery.targetId)
        && Number.isFinite(sent) && Number.isFinite(created) && sent >= created - 5000;
}
