import { expect, test } from 'vitest';
import { deskBlockerSummary } from '../../../../src/health/desk-blocker-summary';

const record = (detail: string, owner: 'You' | 'Morgan' = 'Morgan') => ({ followUp: { id: detail, detail, owner } });

test('repeated reports count follow-ups, with one explanation of the historical problem', () => {
    const rows = ['Error: workspace routing discovery failed', 'I verified the workspace-routing discovery error. Details.']
        .map(detail => ({ ...record(detail), source: { requestId: 'learning:worker' } }));
    const result = deskBlockerSummary(rows);
    expect(result.owners).toBe('Morgan needs to review 2 follow-ups.');
    expect(result.reasons).toEqual([['Retrospective workers reported trouble finding their workspace.', { count: 2, personal: false }]]);
    expect(result.remaining).toBe(0);
});

test('personal steps take priority and additional reasons stay counted', () => {
    const personal = record('Internal evidence', 'You');
    const result = deskBlockerSummary(['A','A','A','B','C','D'].map(text => record(text)).concat([personal])
        .map(row => row === personal ? { followUp: { ...row.followUp, ownerSteps: { why: 'Restore access.', steps: [], doneWhen: '' } } } : row));
    expect(result.owners).toBe('You have 1 follow-up to review. Morgan needs to review 6 follow-ups.');
    expect(result.reasons.map(([text]) => text)).toEqual(['Restore access.', 'A', 'B']);
    expect(result.remaining).toBe(2);
});

test('single summaries favor the open alert, strip IDs, bound long text and avoid inferring a confirmed outcome', () => {
    const first = (row: Parameters<typeof deskBlockerSummary>[0][number]) => deskBlockerSummary([row]).reasons[0][0];
    expect(first({ ...record('Original'), alert: { title: 'Review maintenance', detail: 'Raw' } })).toBe('Review maintenance');
    expect(first(record('Error: Retry abc123def failed. Long details.'))).toBe('Retry failed.');
    expect(first(record('x'.repeat(400))).length).toBeLessThanOrEqual(110);
    expect(first(record('abc123def'))).toBe('An IT check needs review.');
    expect(first({ ...record('Long report'), source: { failureKind: 'uncertain-effect' } })).toMatch(/outcome.*unknown/);
});
