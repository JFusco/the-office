import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { laggingMerge } from '../../support/stale-publisher';
import { fakeBotPR, H1 } from '../../support/fake-bot-pr';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['stale', 'pending', 'target', 'parent', 'ref', 'owner', 'link', 'intent', 'drift', 'lost response'])(
    'publisher recovery for an adopted Dependabot PR (%s)', async scenario => {
        const f = fakeBotPR('dependabot');
        f.job.admittedAssignees = ['JFusco'];
        f.publish(H1, { checks: scenario === 'pending' ? 'pending' : 'pass' });
        const { testMerge, branch, ref } = laggingMerge(f.delivery, f.pr);
        if (scenario === 'target') testMerge.parents[0].sha = branch.sha;
        if (scenario === 'parent') testMerge.parents[1].sha = branch.sha;
        if (scenario === 'ref') ref.object.sha = branch.sha;
        if (scenario === 'owner') f.job.admittedAssignees = ['other'];
        if (scenario === 'intent') f.job.mergeIntentId = 'existing';
        await f.observe();
        expect(f.writes()).toEqual([]);
        if (['target', 'parent', 'ref', 'owner', 'pending', 'intent'].includes(scenario))
            return expect(f.adoption.redos?.length || 0).toBe(0);
        expect(f.job.status, f.job.detail).toBe('queued');
        if (scenario === 'link') f.pr.body = 'no tracker';
        if (scenario === 'drift') {
            const tip = branch.sha;
            let reads = 0;
            Object.defineProperty(branch, 'sha', { get: () => ++reads <= 2 ? tip : '7'.repeat(40) });
        }
        if (scenario === 'lost response') f.state.loseResponse = (_p, args) =>
            args.includes('POST') && args.some(a => a.endsWith('/issues/200/comments'));
        await f.step();
        if (scenario === 'link' || scenario === 'drift') return expect(f.writes()).toEqual([]);
        expect(f.writes().map(m => m.method), f.job.detail).toEqual(['POST']);
        expect(f.state.calls.some(c => c.includes('@dependabot rebase'))).toBe(true);
        f.publish(H1, { mergeable: false });
        await f.observe();
        expect(f.writes()).toHaveLength(1);
        expect(f.job.mergeAttempt).toBeFalsy();
        expect(f.pushes()).toEqual([]);
    });
