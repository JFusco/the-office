import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { pinProposalAssignment, assignProposalIssue, handoffProposalIssue } from '../../../server/maintenance/proposal-assignment';
import { maintenanceIntakeOwner } from '../../../server/maintenance/intake-owner';
import type { MaintenanceRun, MaintenanceResult } from '../../../src/shared';

afterEach(cleanupFakes);

function fixture() {
    const f = fakeGitHub();
    const run: MaintenanceRun = { id: 'weekly', requestedAt: '2026-11-29', startedAt: '2026-11-29', endedAt: '',
        stage: 'proposal', status: 'working', weekly: true, steps: [], error: '' };
    const result: MaintenanceResult = { outcome: 'passed', summary: 'Implemented proposal', ledger: '', blocker: '', receipts: [],
        candidates: [{ issue: 5, worktree: '/fixture', branch: 'codex/5-proposal', head: 'a'.repeat(40), summary: 'Proposal' }] };
    f.store.state.maintenance = { runs: [run], ledger: '', lastDaily: '', lastWeekly: '' };
    const record = () => run.steps.push({ role: 'developer', stage: 'proposal', at: run.startedAt, result });
    const assign = () => assignProposalIssue(f.store, f.execute, run, result);
    f.state.issue.assignees = [];
    return { ...f, run, result, record, assign };
}

test('the issue remains owned between CMS stages and only its pinned human is assigned', async () => {
    const f = fixture();
    f.store.state.coordination!.humanDefaultAssignee = 'FirstHuman';
    pinProposalAssignment(f.store, f.run, 0, 5);
    expect(maintenanceIntakeOwner(f.store, 'GH-6')).toBeUndefined();
    f.record();
    f.run.status = 'queued';
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe('weekly');
    f.run.status = 'working';
    f.store.state.coordination!.humanDefaultAssignee = 'LaterHuman';
    await f.assign();
    expect(f.state.issue.assignees).toEqual([{ login: 'FirstHuman' }]);
    expect(f.run.proposalAssignments![0].owners).toEqual(['FirstHuman']);
    f.state.issue.assignees = []; // A person removed the owner between yielded stages.
    await f.assign();
    expect(f.state.issue.assignees).toEqual([]);
    handoffProposalIssue(f.run, f.result);
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBeUndefined();
});

test('an existing proposal recorded before the assignment contract never gains a fresh write', async () => {
    const f = fixture();
    f.record();
    f.run.stage = 'proposal-review';
    f.run.status = 'interrupted';
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe('weekly');
    expect(maintenanceIntakeOwner(f.store, 'GH-6')).toBeUndefined();
    f.run.status = 'working';
    await f.assign();
    expect(f.state.calls).toEqual([]);
    expect(f.state.issue.assignees).toEqual([]);
});
