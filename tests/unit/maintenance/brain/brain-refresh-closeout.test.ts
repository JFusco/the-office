import { randomUUID } from 'node:crypto';
import { expect, test, vi } from 'vitest';
import { ciFixture } from '../../../fixtures/ci-repair';
import { GitHubOperations } from '../../../../server/github/github-operations';
import { BrainMaintenance } from '../../../../server/maintenance/brain/brain-maintenance';
import { closeNativeRefresh } from '../../../../server/maintenance/brain/brain-refresh-closeout';
import { enqueueRequest } from '../../../../server/scheduling/requests';

test.each(['alice', 'carol'])('native acceptance follows the request owners after a default change (remaining %s)', async remaining => {
    const { store, engine, issue, execute } = ciFixture(), id = randomUUID();
    const owners = ['alice', 'bob'];
    const request = enqueueRequest(store, 'reconcile-native-refresh', 'GH-322', id, 'delivery', owners);
    store.state.coordination!.humanDefaultAssignee = 'carol';
    store.state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [{
        id: 'completed-wrapper', status: 'completed', nativeRunId: id, stage: 'brain-maintenance', weekly: false,
        requestedAt: '2026-11-01T07:00:00Z', startedAt: '2026-11-01T07:01:00Z', endedAt: '2026-11-01T10:00:00Z',
        steps: [], error: '',
    }] };
    vi.spyOn(BrainMaintenance.prototype, 'readStatus').mockResolvedValue({ completed: { id, phase: 'completed',
        completedAt: '2026-11-01T10:00:00Z', reportSha256: 'a'.repeat(64), authorId: 'native' } } as any);
    vi.spyOn(GitHubOperations.prototype, 'comments').mockResolvedValue([]);
    const live = { ...issue, assignees: owners.map(login => ({ login })) };
    vi.spyOn(GitHubOperations.prototype, 'issue').mockResolvedValue(live);
    engine.agents.run = async () => {
        live.assignees = [{ login: remaining }];
        return { covered: true, nativeRunId: id, issueUpdatedAt: issue.updated_at, summary: 'Evidence matched',
            criteria: [{ requirement: 'Register Jest', evidence: 'Verified native report' }], blockers: [] } as any;
    };
    const actions: string[] = [];
    vi.spyOn(GitHubOperations.prototype, 'comment').mockImplementation(async (_n, _id, _text, guard) => {
        await guard(); actions.push('comment'); return { id: 1 };
    });
    vi.spyOn(GitHubOperations.prototype, 'closeIssue').mockImplementation(async (_n, _id, guard) => {
        await guard(); actions.push('close');
    });
    vi.spyOn(GitHubOperations.prototype, 'done').mockImplementation(async (_n, _id, guard) => {
        await guard(); actions.push('done');
    });
    const result = closeNativeRefresh(store, engine, 'GH-322', id, request.id, execute);
    if (remaining === 'alice') {
        await result;
        expect(actions).toEqual(['comment', 'close', 'done']);
    } else {
        await expect(result).rejects.toThrow('assignment changed');
        expect(actions).toEqual([]);
    }
    expect(request.admittedAssignees).toEqual(['alice', 'bob']);
});
