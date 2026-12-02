import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { accountedWrite } from '../../../../../server/delivery/closeout/covered-alert/accounted-write';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('attributes issue creation, assignment and board writes to the saved original', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    const e: any = {
        work: { kind: 'delivery', id: f.record.id },
        attemptId: f.record.id,
        dispatchedAt: '2026-11-01T00:01:00Z',
        status: 'verified',
        operation: 'github-issue-create',
        target: f.store.project.repository + '#' + f.record.id,
        payload: { alert: f.record.alert },
        receipt: { url: f.issue.html_url, nodeId: f.issue.node_id, number: f.record.issue }
    };
    const check = () => accountedWrite(f.store, f.record, f.job, f.owner, e, []);
    expect(check()).toBe(true);
    e.receipt.nodeId = 'another';
    expect(check()).toBe(false);
    Object.assign(e, {
        operation: 'github-project-status',
        target: 'issue-card',
        expectedState: { key: 'card-status:issue-card' },
        payload: { lane: 'Ready' },
        receipt: { lane: 'Ready' }
    });
    expect(check()).toBe(true);
    e.target = 'owner-card';
    expect(check()).toBe(false);
    Object.assign(e, {
        operation: 'github-issue-assign',
        id: 'assignment',
        work: { kind: 'issue', id: String(f.record.issue) },
        attemptId: 'assignment',
        target: f.issue.html_url,
        authorization: 'office-harness',
        payload: { assignees: ['JFusco'] },
        receipt: { assignees: ['JFusco'] }
    });
    expect(check()).toBe(true);
    e.receipt.assignees = ['other'];
    expect(check()).toBe(false);
});
