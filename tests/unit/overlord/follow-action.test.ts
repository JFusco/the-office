import { createRequire } from 'node:module';
import { expect, test } from 'vitest';
import { followAction } from '../../../server/overlord/follow-action';
import { scopedBindings, type Follow } from '../../../server/overlord/follow-repair';
import { repairAction } from '../../../server/overlord/repair-action';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { admission, fixing, proof } from './repair-fixture';

const { validatePullRequestBody } = createRequire(import.meta.url)('../../../scripts/validate_pr_body.cjs') as {
    validatePullRequestBody(body: string): string[];
};

function fixture() {
    const input = fixing(admission()), { candidate, review } = proof(input);
    const row: Follow = { id: input.incident.id, key: input.claim, source: input.source, instance: 'fixture',
        stage: 'deliver', reason: 'private context', policy: digest('policy'), verified: {}, issue: 38, pr: 59,
        diagnosis: { route: 'display', summary: 'private context' }, candidate, review };
    return { row, input, candidate, review };
}

test('public text uses the reviewed files and claim without copying diagnosis or hidden context', () => {
    const { row, input, candidate, review } = fixture();
    const issue = followAction(row, 'issue', input), draft = followAction(row, 'draft', input);
    if (issue.kind !== 'issue' || draft.kind !== 'draft') throw Error('Unexpected action');
    expect(issue.labels).toEqual(['bug', 'area:ui']);
    expect(issue.body).toContain(row.key);
    expect(issue.title).toContain(row.id);
    expect(JSON.stringify([issue, draft])).not.toContain('private context');
    expect(draft).toMatchObject({ head: candidate.head, branch: candidate.branch, base: 'main', draft: true });
    expect(validatePullRequestBody(draft.body)).toEqual([]);
    for (const text of ['Closes #38', candidate.head, review.receipt, candidate.test, candidate.files[0].path,
        '- [ ] `pnpm run verify:ci` passes. Pending hosted PR Quality.']) {
        expect(draft.body).toContain(text);
    }
    expect(draft.body).not.toContain('- [x] `pnpm run verify:ci` passes.');
});

test('publication uses the original reviewed head, non-force push, ready transition and merge method', () => {
    const { row, input, candidate: { head, branch } } = fixture();
    const action = (step: 'push' | 'ready' | 'merge') => repairAction(followAction(row, step, input)).payload;
    expect(action('push')).toEqual({ kind: 'push', branch, head, force: false });
    expect(action('ready')).toEqual({ kind: 'ready', pr: 59, head, ready: true });
    expect(action('merge')).toEqual({ kind: 'merge', pr: 59, head, method: 'merge' });
    delete row.pr;
    expect(() => action('ready')).toThrow();
    expect(() => action('merge')).toThrow();
    delete row.review;
    expect(() => action('push')).toThrow();
});

test('a route is scoped to the exact subject and stop digest even when the ticket number looks familiar', () => {
    const { input: { incident } } = fixture();
    const [subject] = repairCase(incident).subjects;
    const binding = { ...subject, disposition: 'route' as const, route: { action: 'reconcile-review',
        expectedStage: 'review', payload: { key: 'GH-1' } }, boundary: { kind: 'stage-left' as const, stage: 'review' } };
    const stale = { ...binding, digest: digest('earlier stop') }, other = { ...binding, subject: 'other/delivery/job-1' };
    expect(scopedBindings(incident, [stale, other])).toMatchObject([{ ...subject, disposition: 'no-route' }]);
    expect(scopedBindings(incident, [stale, other, binding])).toEqual([binding]);
});

test('the proven branch version passes PR body validation without requiring an edit', () => {
    const { row, input, candidate: { head, tree, branch, base: source } } = fixture();
    input.branchGate = { proof: { source, head, tree, branch, run: 142, attempt: 1 } };
    const draft = followAction(row, 'draft', input);
    if (draft.kind !== 'draft') throw Error('Unexpected operation');
    expect(draft.body).toContain('/actions/runs/142/attempts/1');
    expect(draft.body).toContain('- [x] `pnpm run verify:ci` passes.');
    expect(validatePullRequestBody(draft.body)).toEqual([]);
});
