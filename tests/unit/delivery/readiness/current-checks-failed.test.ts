import { expect, test } from 'vitest';
import { CurrentChecksFailed, selectedFailureSummary } from '../../../../server/delivery/readiness/current-checks-failed';
import { checksReadAgain } from '../../../../server/delivery/readiness/github-check-selection';
import { classifyStop } from '../../../../server/delivery/pipeline/stop-reason';

test('provider labels are bounded and redacted without affecting stop classification', () => {
    const check = (name: string) => ({ status: 'completed', conclusion: 'failure', name });
    const failure = new CurrentChecksFailed('head', {
        raw: {}, effective: [check('\u001b[31mrelease\u001b[0m\nauth \u202Eghp_abcdefghijklmnopqrstuvwxyzabcdefghijklmn'), ...Array(9).fill(check('x'.repeat(100)))],
        workflows: [], superseded: [],
    }, { statuses: [{ state: 'error', context: 'remote' }] });
    const detail = selectedFailureSummary(failure);
    expect(detail).toContain('release auth [redacted]');
    expect(detail).not.toContain('ghp_');
    expect(detail).not.toContain('\n');
    expect(detail).not.toContain('x'.repeat(81));
    expect(detail).toContain('and 3 more');
    expect(checksReadAgain(failure)).toBe(false);
    expect(classifyStop(failure)).toBe('unclassified');
});
