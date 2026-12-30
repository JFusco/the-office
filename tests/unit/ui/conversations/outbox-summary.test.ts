import { expect, test } from 'vitest';
import { conversationRecheck } from '../../../../src/conversations/recheck';
import { coordination } from '../../../../server/scheduling/coordination';
import { outboxSummary } from '../../../../src/conversations/outbox-summary';
import { initialSnapshot } from '../../../../server/store/store';

test('the outbox includes every open follow-up, employee decision and local question round once', () => {
    const snapshot = initialSnapshot();
    snapshot.project = { id: 'first', name: 'First', provider: 'github', repo: '', repository: '', target: '' };
    snapshot.employeeDecisions = 2;
    snapshot.featureQuestions = ['first', 'second'].map(projectId => ({
        projectId, projectName: projectId, featureId: 'one', title: 'Question', asker: 'product',
        roundId: 'round', createdAt: '', revision: 1, questions: [],
    }));
    snapshot.outbox = (['open', 'open', 'watching', 'resolved'] as const).map((status, index) => ({
        id: index === 0 ? 'merge-approval:one' : 'ticket-job:' + index, title: 'Follow up', detail: '', role: 'pm',
        status, ticket: '', url: '', createdAt: '', updatedAt: '',
    }));
    expect(outboxSummary(snapshot)).toEqual({ count: 5, label: '5 needs you' });
    expect(outboxSummary(null).count).toBe(0);
});

test('only an exact pending recheck removes an open action from the count', () => {
    const snapshot = initialSnapshot();
    snapshot.project = { id: 'first', name: 'First', provider: 'github', repo: '', repository: '', target: '' };
    snapshot.coordination = coordination();
    snapshot.github = { status: 'blocked', error: 'Missing inventory', observedAt: '', issues: [], prs: [], runs: [] };
    snapshot.outbox = [{ id: 'github', title: 'Refresh inventory', role: 'pm', ticket: '', status: 'open',
        detail: '', url: '', createdAt: '', updatedAt: '' }];
    const topic = { role: 'pm' as const, ticket: '', actionId: 'github' };
    const check = conversationRecheck(snapshot, topic)!;
    snapshot.messages = [{ ...topic, id: 'ask', requestId: 'ask', from: 'human', to: 'pm', status: 'queued',
        body: 'Check inventory', createdAt: '', sessionId: '', recheck: true, error: '', recipients: [], receipts: [],
        recheckTarget: { kind: check.kind, requestedRevision: check.revision, proof: 'fixture' } }];
    expect(outboxSummary(snapshot).count).toBe(0);
    snapshot.outbox[0].updatedAt = 'new revision';
    expect(outboxSummary(snapshot).count).toBe(1);
});
