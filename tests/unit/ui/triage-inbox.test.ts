import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../server/store/store';
import type { AssignedIssue, OfficeSnapshot } from '../../../src/shared';
import { Checkpoints } from '../../../src/work/Checkpoints';
import { InboxQueue } from '../../../src/work/InboxQueue';
import { triageInbox } from '../../../src/work/triage-inbox';

function assignment(key: string, status: string, assignee = 'fixture-owner'): AssignedIssue {
    return { key, summary: key, status, statusId: '10000', pickupStatus: status, assignee, type: 'Story', updated: '', subtask: false, url: '' };
}

function snapshot(provider: 'github' | 'azure', assigned: AssignedIssue[] = []): OfficeSnapshot {
    return {
        ...initialSnapshot(),
        project: { id: 'fixture', name: 'Fixture', provider, repo: '/fixture', repository: 'fixture/example', target: 'main' },
        coordination: {
            enabled: true, checkpoints: [], activatedAt: '', lastTickAt: '', nextDueAt: '',
            triage: { enabled: true, assignee: 'fixture-owner', generation: 1 },
            pickup: { enabled: false, status: 'Approved' },
            listener: { lastCheckedAt: '', nextCheckAt: '', error: '', assigned, reviews: [] },
        },
    };
}

test('checkpoints describes current provider rules and still reads an older pickup snapshot', () => {
    const gitHub = snapshot('github');
    const checkpoint = (value: OfficeSnapshot) => renderToStaticMarkup(createElement(Checkpoints, { snapshot: value }));
    expect(checkpoint(gitHub)).toContain('Automatic triage is on. When an issue enters Backlog');
    expect(checkpoint(gitHub)).not.toContain('Approved');
    expect(checkpoint(snapshot('azure'))).toContain('tickets assigned to the selected Jira account in To Do.');
    const unavailable = snapshot('azure', [assignment('OPS-200', 'To Do')]);
    unavailable.coordination!.triageUnavailable = 'Verify Jira board membership to enable automatic triage.';
    expect(checkpoint(unavailable)).toContain(unavailable.coordination!.triageUnavailable);
    expect(checkpoint(unavailable)).not.toContain('Automatic triage is on.');
    expect(triageInbox(unavailable)!.waiting.get('OPS-200')).toBe(unavailable.coordination!.triageUnavailable);
    delete gitHub.coordination!.triage;
    expect(checkpoint(gitHub)).toContain('Automatic pickup off.');
    expect(triageInbox(gitHub)).toBeUndefined();
    gitHub.coordination!.backgroundActivatedAt = null;
    expect(checkpoint(gitHub)).toContain('Automatic triage is unavailable for this project.');
});

test('a direct Ready card waits and only a saved triage job earns an automatic admission label', () => {
    const office = snapshot('github', [
        assignment('GH-101', 'Ready'), assignment('GH-102', 'Ready'),
        assignment('GH-103', 'In progress'), assignment('GH-104', 'Backlog'),
        { ...assignment('GH-105', 'Ready'), observedBacklogPromotion: 'saved-effect' },
    ]);
    office.coordination!.jobs = [
        { id: 'triage-job', key: 'GH-102', status: 'queued', triageEffect: 'verified-ready-effect' },
        { id: 'existing-job', key: 'GH-103', status: 'working' },
    ] as NonNullable<OfficeSnapshot['coordination']>['jobs'];
    const rows = triageInbox(office)!;
    expect(rows.waiting.get('GH-101')).toContain('requires a verified Backlog entry');
    expect(rows.waiting.get('GH-104')).toContain('verify the Backlog entry');
    expect(rows.waiting.get('GH-105')).toBe('Verified in Ready. Waiting for admission checks.');
    expect(rows.delivery.get('GH-102')).toBe('Admitted by automatic triage. Delivery is queued.');
    expect(rows.delivery.get('GH-103')).toBe('Already with the Office.');
    const html = renderToStaticMarkup(createElement(InboxQueue, { snapshot: office, onOpen: () => {} }));
    expect(html).toContain('aria-label="With the Office"');
    expect(html).toContain('aria-label="Waiting for triage"');
    expect(html).toContain('Admitted by automatic triage. Delivery is queued.');
    expect(html).toContain('Automatic triage requires a verified Backlog entry.');
    expect(html).not.toContain('Ready assignments waiting');
});

test('Jira requires the selected account and reports admission from the durable request', () => {
    const office = snapshot('azure', [
        assignment('OPS-201', 'To Do', 'different-account'), assignment('OPS-202', 'Open'),
        assignment('OPS-203', 'To Do'), assignment('OPS-204', 'To Do'),
    ]);
    office.deliveryQueue = [{
        id: 'triage-request', key: 'OPS-203', status: 'queued', action: 'start-pilot',
        requestedAt: '', error: '', triage: { generation: 1, assignee: 'fixture-owner', statusId: '10000' },
    }];
    const rows = triageInbox(office)!;
    expect(rows.waiting.get('OPS-201')).toBe('Waiting for the selected Jira assignee.');
    expect(rows.waiting.get('OPS-202')).toBe('Waiting for Jira status To Do.');
    expect(rows.delivery.get('OPS-203')).toBe('Admitted by automatic triage. Delivery is queued.');
    expect(rows.waiting.get('OPS-204')).toBe('Waiting for the Office to verify Jira eligibility.');
    office.coordination!.triage!.enabled = false;
    expect(triageInbox(office)!.waiting.get('OPS-204')).toBe('Automatic triage is off.');
    expect(triageInbox(office)!.delivery.has('OPS-203')).toBe(true);
});
