import { afterEach, expect, test } from 'vitest';
import { ensureMaintenanceIssue } from '../../../../server/maintenance/publication/create-issue';
import { publishedIssueBody } from '../../../../server/maintenance/publication/issue-content';
import { reconcilePublication } from '../../../../server/maintenance/publication/reconcile-publication';
import type { EffectIntent, MaintenanceRun } from '../../../../src/shared';
import { cleanupFakes, fakeMaintenanceGitHub } from './support/fake-maintenance-github';
import { BODY } from './support/issue-body';

afterEach(cleanupFakes);

function historical(status: 'prepared' | 'dispatching' | 'uncertain') {
    const f = fakeMaintenanceGitHub({ onDisk: true });
    const now = f.store.clock.now().toISOString(), key = 'cms-old', title = '[Bug] Historical change';
    const run: MaintenanceRun = { id: 'old', requestedAt: now, startedAt: now, endedAt: '', status: 'working', weekly: true, stage: 'proposal', error: '', steps: [] };
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    const payload = { key, title, body: publishedIssueBody(BODY, key), labels: ['area:sources', 'bug'], assignees: ['JFusco'] };
    const intent: EffectIntent = {
        id: `maintenance:${run.id}:${key}:issue-create`, work: { projectId: f.project.id, kind: 'maintenance', id: run.id }, attemptId: run.id,
        operation: 'github-issue-create', target: `${f.repository}#maintenance-issue-${key}`, authorization: 'office-harness',
        payload, expectedState: { key: 'issue-create' }, status, createdAt: now, dispatchedAt: status === 'prepared' ? '' : now, verifiedAt: '', receipt: null, elapsedMs: null, error: '',
    };
    f.store.putEffect(intent);
    f.reopen();
    f.store.state.coordination!.humanDefaultAssignee = 'ChangedHuman';
    const old = f.store.state.maintenance!.runs[0];
    const ensure = () => f.claimed(old, 'maintenance', () => ensureMaintenanceIssue(f.store, f.execute as any,
        { run: old, claim: 'maintenance', subject: key, current: () => undefined },
        { key, title, body: BODY, labels: ['bug', 'area:sources'], named: 0, grounded: () => false }));
    return { f, old, intent, payload, ensure };
}

test('a reopened inline-assigned preparation dispatches its original payload and writer exactly once', async () => {
    const { f, intent, payload, ensure } = historical('prepared');
    await ensure();
    await ensure();
    expect(f.state.issuePosts).toEqual([{ title: payload.title, body: payload.body, labels: payload.labels, assignees: payload.assignees }]);
    expect(f.state.writes).toEqual(['issue-create']);
    expect(f.state.issues[0]).toMatchObject({ user: { login: 'JFusco' }, assignees: [{ login: 'JFusco' }] });
    expect(f.store.getEffect(intent.id)).toMatchObject({ status: 'verified', payload });
});

test('a now-held prepared legacy issue sends nothing on either provider endpoint', async () => {
    const { f, intent, ensure } = historical('prepared');
    f.store.state.paused = true;
    await expect(ensure()).rejects.toThrow();
    expect(f.store.getEffect(intent.id)?.dispatchedAt).toBe('');
    expect(f.state.writes).toEqual([]);
});

test.each(['dispatching', 'uncertain'] as const)('a reopened %s inline create verifies only its original owner set and writer; it never resends', async status => {
    const { f, old, intent, payload } = historical(status);
    // As this persisted provider attempt left it: its original marker and writer, but the current human is different.
    const issue = f.addIssue({ ...payload, assignees: ['ChangedHuman'] });
    const read = () => reconcilePublication(f.store, old, f.execute as any);
    expect((await read()).settled).toBe(false);
    issue.assignees = [{ login: 'JFusco' }, { login: 'ExtraHuman' }];
    expect((await read()).settled).toBe(false);
    issue.assignees = [{ login: 'JFusco' }];
    issue.user.login = 'OtherWriter';
    expect((await read()).settled).toBe(false);
    issue.user.login = 'JFusco';
    expect((await read()).settled).toBe(true);
    expect(f.store.getEffect(intent.id)).toMatchObject({ status: 'verified', payload, receipt: { number: issue.number, nodeId: issue.node_id } });
    expect(f.state.writes).toEqual([]);
});
