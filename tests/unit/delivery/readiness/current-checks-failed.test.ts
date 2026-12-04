import { expect, test } from 'vitest';
import { CurrentChecksFailed, selectedFailureSummary } from '../../../../server/delivery/readiness/current-checks-failed';
import { checksReadAgain } from '../../../../server/delivery/readiness/github-check-selection';
import { classifyStop } from '../../../../server/delivery/pipeline/stop-reason';

const repository = 'JFusco/accessibility-standards';

test('provider labels are bounded and redacted without affecting stop classification', () => {
    const check = (name: string) => ({ status: 'completed', conclusion: 'failure', name });
    const failure = new CurrentChecksFailed('head', {
        raw: {}, effective: [check('\u001b[31mrelease\u001b[0m\nauth \u202Eghp_abcdefghijklmnopqrstuvwxyzabcdefghijklmn'), ...Array(9).fill(check('x'.repeat(100)))],
        workflows: [], superseded: [],
    }, { statuses: [{ state: 'error', context: 'remote' }] });
    const detail = selectedFailureSummary(failure, repository);
    expect(detail).toContain('release auth [redacted]');
    expect(detail).not.toContain('ghp_');
    expect(detail).not.toContain('\n');
    expect(detail).not.toContain('x'.repeat(81));
    expect(detail).toContain('and 3 more');
    expect(checksReadAgain(failure)).toBe(false);
    expect(classifyStop(failure)).toBe('unclassified');
});

test('a singleton failed native job covers its parent workflow in the summary', () => {
    const lint = { id: 21, name: 'lint', status: 'completed', conclusion: 'success' };
    const quality = { id: 22, name: 'Quality', status: 'completed', conclusion: 'failure',
        app: { slug: 'github-actions' }, details_url: `https://github.com/${repository}/actions/runs/32/job/22` };
    const oldLint = { ...lint, id: 20, conclusion: 'failure' };
    const selection = { raw: { check_runs: [oldLint, lint, quality] }, effective: [lint, quality],
        superseded: [{ oldCheckId: 20, currentCheckId: 21, currentRunId: 32 }],
        workflows: [32, 33].map(id => ({ id, status: 'completed', conclusion: 'failure' })) };
    const failure = new CurrentChecksFailed('head', selection, { statuses: [{ state: 'error', context: 'deployment' }] });
    expect(selectedFailureSummary(failure, repository)).toBe('Current-head checks failed: Quality, Workflow 33, deployment.');
    expect(failure.selection.raw.check_runs).toEqual([oldLint, lint, quality]);
});
