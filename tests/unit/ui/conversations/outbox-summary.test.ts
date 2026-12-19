import { expect, test } from 'vitest';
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
