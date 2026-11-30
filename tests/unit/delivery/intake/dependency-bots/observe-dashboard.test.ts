import { afterEach, expect, it, vi } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { observeDashboard } from '../../../../../server/delivery/intake/dependency-bots/observe-dashboard';
import { assignmentIntent } from '../../../../../server/github/assign-unowned-issue';
import { dashboardBindings } from '../../../../../server/delivery/intake/dependency-bots/dashboard-identity';
import type { AssignedIssue, EffectIntent } from '../../../../../src/shared';

afterEach(cleanupFakes);
it.each(['prepared', 'uncertain', 'absent-owner', 'wrong-actor', 'none'])('does not dispatch on a dashboard with an assignment in state %s', async state => {
    const f = fakeGitHub(), binding = dashboardBindings[1], url = 'https://github.com/' + binding.repository + '/issues/150';
    const id = assignmentIntent(f.store, 150), prior = state !== 'none';
    if (prior) f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'issue', id: '150' }, attemptId: id,
        operation: 'github-issue-assign', target: url, payload: { assignees: ['Joe'] }, authorization: 'office-harness', expectedState: { assignees: [] },
        status: state === 'prepared' ? 'prepared' : 'uncertain', dispatchedAt: state === 'prepared' ? '' : '2026-10-01', receipt: null } as EffectIntent);
    const execute = vi.fn(async (program: string, args: string[], options?: { readOnly?: boolean }) => {
        if (!options?.readOnly || program !== 'gh') throw new Error('Unexpected dispatch');
        if (args[1] === 'repos/' + binding.repository) return JSON.stringify({ full_name: binding.repository, node_id: binding.repositoryNode });
        return JSON.stringify({ number: 150, html_url: url, state: 'open', node_id: binding.issueNode,
            repository_url: 'https://api.github.com/repos/' + binding.repository, assignees: state === 'absent-owner' ? [] : [{ login: 'Joe' }],
            user: { login: 'pin-courier[bot]', id: state === 'wrong-actor' ? 1 : 351979519, node_id: 'BOT_kgDOFPrH_w', type: 'Bot' } });
    });
    await observeDashboard(new GitHubDelivery(f.store, f.engine, execute as any), { key: 'GH-150', url, dashboardDisposition: 'informational' } as AssignedIssue);
    expect(f.store.getEffect(id)?.status).toBe(state === 'none' ? undefined : state === 'uncertain' ? 'verified' : ['wrong-actor', 'absent-owner'].includes(state) ? 'uncertain' : 'prepared');
    expect(execute).toHaveBeenCalledTimes(['uncertain', 'absent-owner', 'wrong-actor'].includes(state) ? 2 : 0);
});
