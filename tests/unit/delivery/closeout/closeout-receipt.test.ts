import { expect, test } from 'vitest';
import type { Receipt, StageResult } from '../../../../src/shared';
import { closeoutReceipt as fromPipeline } from '../../../../server/delivery/pipeline/github-delivery';
import { closeoutReceipt } from '../../../../server/delivery/closeout/closeout-receipt';

const issue = 'https://github.com/example/repo.v2/issues/17';
const board = 'https://github.com/orgs/example/projects/2';
const receipt = (overrides: Partial<Receipt>): Receipt => ({
    id: 'legacy', action: 'other', target: 'unrelated', verified: true, uncertain: false, detail: '', ...overrides,
});
const result = (...receipts: Receipt[]): StageResult => ({
    outcome: 'passed', summary: '', commit: '', evidence: [], findings: [], receipts, previewUrl: '',
    worktree: '', branch: '', prId: 0, qaRunDir: '', paidRuns: null, blocker: '',
});

test('returns the first certain verified match by ID or action without filtering its target', () => {
    const byId = receipt({ id: 'issue-comment' });
    const byAction = receipt({ action: 'issue-comment' });
    const uncertain = receipt({ ...byId, uncertain: true });
    const unverified = receipt({ ...byAction, verified: false });
    expect(closeoutReceipt(result(uncertain, unverified), 'issue-comment', issue, board)).toBeUndefined();
    for (const [first, second] of [[byId, byAction], [byAction, byId]])
        expect(closeoutReceipt(result(uncertain, unverified, first, second), 'issue-comment', issue, board)).toBe(first);
});

test.each([
    ['issue-close', 'Verify issue closure', issue, board],
    ['issue-comment', 'Create focused issue closeout comment', issue + '#issuecomment-123', issue],
    ['board-status', 'Verify existing board card status', board, issue],
])('requires a matching target for the historical %s label', (id, action, target, wrong) => {
    const expected = receipt({ action, target });
    const other = receipt({ action, target: wrong });
    expect(closeoutReceipt(result(other, expected), id, issue, board)).toBe(expected);
    expect(closeoutReceipt(result({ ...expected, uncertain: true }), id, issue, board)).toBeUndefined();
});

test('historical comments require the literal issue URL and a complete numeric fragment', () => {
    for (const target of [issue + '#issuecomment-', issue + '#issuecomment-12x', issue + '0#issuecomment-1',
        issue.replace('repo.v2', 'repoXv2') + '#issuecomment-1', 'x' + issue + '#issuecomment-1']) {
        const item = receipt({ action: 'Create focused issue closeout comment', target });
        expect(closeoutReceipt(result(item), 'issue-comment', issue, board)).toBeUndefined();
    }
});

test('preserves legacy empty board targets and the fallback for a missing action', () => {
    const card = receipt({ action: 'Verify existing board card status', target: '' });
    expect(closeoutReceipt(result(card), 'board-status', issue, '')).toBe(card);
    expect(closeoutReceipt(result(card), 'board-status', issue, board)).toBeUndefined();
    const historical = receipt({ target: issue });
    Reflect.deleteProperty(historical, 'action');
    expect(closeoutReceipt(result(historical), 'unknown', issue, board)).toBe(historical);
    expect(closeoutReceipt(result(historical), 'issue-close', issue, board)).toBeUndefined();
});

test('the pipeline exports the same closeoutReceipt function', () => {
    expect(fromPipeline).toBe(closeoutReceipt);
});
