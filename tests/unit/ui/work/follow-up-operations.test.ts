import { expect, test } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { MaintenanceRun } from '../../../../src/shared';
import { FollowUpOperations } from '../../../../src/work/FollowUpOperations';

const timestamp = '2026-10-09T17:00:00Z';
const run = { id: 'run', status: 'blocked', stage: 'follow-up', requestedAt: timestamp, startedAt: timestamp, endedAt: timestamp,
    error: 'Private worker detail', steps: [], weekly: false } satisfies MaintenanceRun;
const render = (runs: MaintenanceRun[]) => renderToStaticMarkup(createElement(FollowUpOperations, { runs, repository: 'Synthetic/Example' }));

test('shows each checked operation even after another run, links only to this repository and keeps private details out', () => {
    const comment = { id: 'comment', action: 'Issue comment on #13', verified: true, uncertain: false,
        detail: 'GitHub confirmed the original change.', target: 'https://github.com/Synthetic/Example/issues/13#issuecomment-456' };
    const board = { id: 'card', action: 'Board status on #15', verified: false, uncertain: true,
        detail: 'The original receipt is incomplete.', target: 'https://github.com/other/project/issues/15' };
    const checked = { ...run, followUpReadback: { checkedAt: timestamp, otherCalls: 1, receipts: [comment, board], summary: 'Maintenance remains incomplete.' } };
    const view = render([checked, { ...run, id: 'next', status: 'completed' }]);
    expect(view).toContain(comment.target);
    expect(view).toContain(comment.detail);
    expect(view).toContain(board.action);
    expect(view).toContain(board.detail);
    expect(view).toContain('Maintenance remains incomplete.');
    expect(view).not.toContain(board.target);
    expect(view).not.toContain(run.error);
    expect(render([run])).toBe('');
});
