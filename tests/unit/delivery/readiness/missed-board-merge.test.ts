import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes } from '../support/fake-github';
import { stopped } from '../support/later-board-preflight';
import { missed } from '../support/missed-board';
import { assertAutomationEffects } from '../../../../server/delivery/readiness/automation-effects';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

async function reviewed(laterHead = false) {
    const { x, job, admit, effect } = await missed();
    await x.execute(admit());
    const commit = '6'.repeat(40);
    const path = resolve(x.f.artifactRoot(job), 'checks.log');
    writeFileSync(path, 'passed');
    x.work.mockImplementation(async () => {
        x.f.state.local.head = commit;
        return { ...job.steps.at(-1)!.result, commit, outcome: 'passed',
            evidence: [{ kind: 'checks', id: 'candidate', commit, path, environment: 'fixture',
                summary: 'passed', url: '', observedAt: stopped }] };
    });
    await x.runStage();
    expect(job.baseBoardPreflight?.acceptedHead).toBe(commit);
    const reviewedHead = laterHead ? '7'.repeat(40) : commit;
    const pr = x.f.state.prs[0];
    pr.head.sha = reviewedHead;
    pr.mergeable = true;
    job.head = reviewedHead;
    job.stage = 'merge';
    job.steps.push({ stage: 'lead-pr', result: { ...job.steps.at(-1)!.result, outcome: 'passed', commit: reviewedHead, prId: job.pr } });
    x.f.state.checks[reviewedHead] = [{ id: 17, head_sha: reviewedHead, name: 'quality', status: 'completed', conclusion: 'success' }];
    x.store.state.coordination!.merges = { enabled: true, authorizedAt: stopped };
    job.mergeAuthorization = { head: reviewedHead, at: stopped };
    const merge = () => claimedDelivery(x.store, job, () => x.delivery().merge(job));
    return { x, job, effect, merge };
}

test.each([false, true])('ordinary merge allows the settled miss on a reviewed head (later head: %s)', async laterHead => {
    const { x, job, merge } = await reviewed(laterHead);
    await merge();
    expect(job.mergeCommit).toBeTruthy();
    expect(x.f.state.calls.filter(c => c.includes('/merge --method PUT'))).toHaveLength(1);
    expect(x.store.getEffect(job.mergeIntentId!)?.status).toBe('verified');
});

test.each(['admission', 'dispatch'] as const)('ordinary merge validates the board settlement at %s', async phase => {
    for (const problem of ['lost proof', 'changed effect', 'unrelated rejection', 'changed writer', 'changed accepted head']) {
        const { x, job, merge, effect } = await reviewed();
        const settled = x.store.getEffect(effect.id)!;
        let changed = false;
        const invalidate = () => {
            if (changed) return;
            changed = true;
            if (problem === 'lost proof') delete job.baseBoardPreflight;
            if (problem === 'changed effect') x.store.putEffect({ ...settled, error: 'changed' });
            if (problem === 'unrelated rejection') x.store.putEffect({ ...settled, id: 'different-dispatch' });
            if (problem === 'changed writer') x.request().boardMissSettlement!.writer = 'different-writer';
            if (problem === 'changed accepted head') job.baseBoardPreflight!.acceptedHead = '8'.repeat(40);
        };
        if (phase === 'admission') {
            invalidate();
            expect(() => assertAutomationEffects(x.store, job)).toThrow(/Unresolved external writes/);
        }
        else x.afterRead(() => { if (job.mergeIntentId) invalidate(); });
        await expect(merge()).rejects.toThrow(/board settlement|Unresolved external writes/);
        expect(changed).toBe(true);
        expect(x.f.state.calls.some(c => c.includes('/merge --method PUT'))).toBe(false);
        expect(job.mergeAttempt).toBeUndefined();
        if (phase === 'dispatch') {
            expect(job.mergeIntentId).toBeTruthy();
            expect(x.store.getEffect(job.mergeIntentId!)?.dispatchedAt).toBeFalsy();
        }
    }
});
