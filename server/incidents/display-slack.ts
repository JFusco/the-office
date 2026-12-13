import { currentServices } from '../../src/health/service-health-view';
import type { ServiceHealth } from '../../src/shared';
import { defineDisplay } from './display-spec';

const receipt = {
    id: 'slack', name: 'Slack · connected app', kind: 'activity', status: 'connected', statusLabel: 'Delivery verified',
    checkedAt: '1970-01-01T00:00:00.000Z', checkedLabel: 'Last confirmed delivery', expiresAt: '1970-01-02T00:00:00.000Z',
    detail: 'Within the last 24 hours, a message was confirmed through the worker’s Slack app. This records working access at that time; no separate login probe is available.',
} satisfies ServiceHealth;
const args = [
    { checkedAt: '1970-01-01T23:59:59.000Z', context: '', services: [receipt] }, undefined, 86400000,
] satisfies Parameters<typeof currentServices>;
const expired = { ...receipt, status: 'unknown', statusLabel: 'Previously working' } satisfies ServiceHealth;

export const slackDisplay = defineDisplay({
    probe: 'slack-activity-expiry-v1', stage: 'service-health-view', selector: 'currentServices',
    file: 'src/health/service-health-view.ts', test: 'tests/unit/ui/slack-activity-expiry.test.ts',
    before: '44a805e366fb90315885ea7523d44bb5c677565239b3774a1fa5ccf3423c69e3',
    after: 'e49790fd2030af28ff5df2022897da348c30d9a4065aedd7076d5fe028af644b',
    title: 'Expired Slack activity describes the last recorded delivery when refresh fails',
    args, observed: [expired], expected: [{ ...expired,
        detail: 'The last recorded message was confirmed through the worker’s Slack app. This records working access at that time; no separate login probe is available.',
    }],
    evidence: 'Display only. At 24 hours currentServices labels a saved Slack receipt Previously working yet describes it as recent. The detail should describe the last recorded message.',
    instruction: [
        'Insert these three lines immediately before the return that spreads service in the expiry branch:',
        "        const detail = service.id === 'slack' && service.kind === 'activity'",
        "            ? service.detail.replace(/^Within the last 24 hours, a message /, 'The last recorded message ')",
        '            : service.detail;',
        'In that return replace only "? service.detail :" with "? detail :".',
    ].join('\n'),
    render: () => currentServices(...args),
});
