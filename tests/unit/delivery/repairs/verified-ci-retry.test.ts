import * as policy from '../../../../server/office/project-policy';
import { createHash } from 'node:crypto';
import { test, expect, vi } from 'vitest';
import { verifiedCIRetry } from '../../../../server/delivery/repairs/verified-ci-retry';
import { ciFixture, newHead } from '../../../fixtures/ci-repair';
import { mergeRetry } from '../../../fixtures/merge-retry';

test.each(['valid', 'read-only checkout', 'other', 'incomplete', 'duplicate', 'wrong suite', 'pending', 'new retry',
    'cancelled', 'timed_out', 'neutral sibling', 'skipped original', 'cancelled retry', 'cancelled before retry', 'early retry update',
    'write', 'publisher', 'changed PR', 'drift', 'uncertain', 'issue', 'attempt', 'empty', 'runner', 'digest',
    'large literal workflow', 'late unrelated run', 'quality publisher', 'publish command', 'repository script', 'custom shell', 'secret', 'encoded secret', 'unrelated'])('checks exact retry with %s evidence', async mode => {
    const f = ciFixture(), { current, failure, file, page, pr } = mergeRetry(f);
    f.job.mergeCommit = newHead;
    f.job.ciDiagnosticInput = { version: 1, state: 'complete', receiptSha256: 'a'.repeat(64), disposition: 'unknown',
        owner: { repository: f.store.project.repository, project: f.store.project.id, job: f.job.id,
            merge: newHead, run: 123, attempt: 1, invocation: crypto.randomUUID() } };
    if (mode === 'other') current.id++;
    if (mode === 'incomplete') page.total_count++;
    if (mode === 'duplicate') { page.total_count++; page.workflow_runs.push(current); }
    if (mode === 'wrong suite') failure.check_suite_id++;
    if (mode === 'pending') current.status = 'in_progress';
    if (mode === 'new retry') current.run_attempt++;
    if (mode === 'cancelled' || mode === 'timed_out' || mode === 'skipped original') {
        failure.conclusion = mode === 'skipped original' ? 'skipped' : mode;
        page.workflow_runs = [failure];
    }
    if (mode === 'neutral sibling') {
        page.total_count++;
        page.workflow_runs = [failure, { ...current, id: 124, check_suite_id: 46, workflow_id: 91,
            path: '.github/workflows/secondary.yml', conclusion: 'neutral' }];
    }
    if (mode === 'cancelled retry') current.conclusion = 'cancelled';
    if (mode === 'cancelled before retry') failure.conclusion = 'cancelled';
    if (mode === 'early retry update') current.updated_at = '2026-11-09T01:00:00Z';
    if (['issue', 'attempt', 'unrelated'].includes(mode)) {
        const at = f.store.clock.now().toISOString();
        f.store.putEffect({ id: 'legacy', work: { kind: 'issue', id: mode === 'issue' ? '322' : '1234', projectId: f.store.project.id },
            attemptId: mode === 'attempt' ? f.job.id : 'other', operation: 'github-project-status', authorization: 'office-harness',
            target: 'issue-card', payload: {}, expectedState: {}, status: 'uncertain', createdAt: at, dispatchedAt: at,
            verifiedAt: '', receipt: null, error: 'Response lost', elapsedMs: null });
    }
    if (mode === 'digest') file.sha = newHead;
    if (mode === 'quality publisher') vi.spyOn(policy, 'projectPolicy').mockReturnValue({ ...policy.projectPolicy(f.store.project), npmPublisher: 'quality' });
    const replacements: Record<string, [string, string]> = {
        write: ['contents: read', 'contents: write'], runner: ['ubuntu-latest', 'self-hosted'], empty: ['[{run: test}]', '[]'],
        'read-only checkout': ['{run: test}', '{uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1, with: {persist-credentials: false}}, {run: test -f package.json}'],
        'publish command': ['run: test', 'run: npm publish'], 'repository script': ['run: test', 'run: npm test'],
        'custom shell': ['run: test', 'run: test, shell: "custom {0}"'],
        secret: ['run: test', 'run: "${{ secrets.TOKEN }}"'], 'encoded secret': ['run: test', 'run: "${{ s\\u0065crets.TOKEN }}"'],
    };
    if (replacements[mode] || mode === 'large literal workflow') {
        const source = Buffer.from(file.content, 'base64').toString();
        const bytes = Buffer.from(mode === 'large literal workflow'
            ? source + '\n# ' + 'a'.repeat(50 * 1024)
            : source.replace(...replacements[mode]));
        file.size = bytes.length;
        file.sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
        file.content = bytes.toString('base64');
    }
    if (mode === 'publisher') current.path = failure.path = '.github/workflows/release.yml';
    if (mode === 'changed PR') pr.head.sha = newHead;
    if (mode === 'drift') f.delivery.verifyPR = async () => { current.run_attempt++; return pr; };
    if (mode === 'late unrelated run') f.delivery.verifyPR = async () => {
        page.total_count++;
        page.workflow_runs.push({ ...current, id: 456, event: 'workflow_dispatch' });
        return pr;
    };
    if (mode === 'uncertain') f.job.steps[0].result.receipts.push({ id: 'x', action: 'write', verified: false, uncertain: true, target: 'PR', detail: 'unknown' });
    const proof = verifiedCIRetry(f.delivery, f.job);
    if (['valid', 'read-only checkout', 'large literal workflow', 'late unrelated run', 'unrelated'].includes(mode))
        await expect(proof).resolves.toMatchObject({ failure, runs: [current], publication: { readOnlyBlob: file.sha } });
    else if (['cancelled', 'timed_out', 'neutral sibling'].includes(mode)) await expect(proof).resolves.toBeUndefined();
    else if (mode === 'digest') await expect(proof).rejects.toThrow('Quality workflow blob changed');
    else if (mode === 'early retry update') await expect(proof).rejects.toThrow('Failed attempt and observed retry do not match');
    else if (['publish command', 'repository script', 'custom shell'].includes(mode))
        await expect(proof).rejects.toThrow('Quality retry requires a read-only workflow');
    else await expect(proof).rejects.toThrow();
});
