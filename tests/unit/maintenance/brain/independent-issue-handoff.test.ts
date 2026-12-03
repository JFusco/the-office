import { afterEach, expect, test } from 'vitest';
import { maintenanceIntakeOwner } from '../../../../server/maintenance/intake-owner';
import { fakeGitHub, cleanupFakes } from '../../delivery/support/fake-github';
import type { EffectIntent, Lesson, MaintenanceRun } from '../../../../src/shared';

afterEach(cleanupFakes);
const repository = 'JFusco/brain';
const url = `https://github.com/${repository}/issues/9`;
const at = '2026-11-02T10:00:00Z';

function fixture(kind: 'lesson' | 'adoption') {
    const { store } = fakeGitHub(9, { repository });
    store.project.id = 'brain';
    const run: MaintenanceRun = {
        id: 'nightly', weekly: false, stage: 'brain-maintenance', status: 'blocked',
        requestedAt: at, startedAt: at, endedAt: at, steps: [], error: 'Missing original execution evidence',
        readbackRetry: { attempts: 3, exhausted: true, nextAt: '', history: [] },
    };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    const effect: EffectIntent = {
        id: 'lesson-issue:owner', operation: 'github-issue-create', work: { projectId: 'brain', kind: 'retrospective', id: 'owner' },
        attemptId: 'owner', authorization: 'joe-approved-lesson-issue', target: repository, expectedState: {}, payload: {},
        receipt: { url }, status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, error: '', elapsedMs: 2,
    };
    if (kind === 'lesson') {
        store.state.knowledge!.lessons.push({ id: 'owner', repositoryInstruction: { status: 'filed', issueUrl: url } } as Lesson);
    } else {
        store.state.coordination!.adoptions = [{ id: 'owner', pr: 8, issue: 9, url: `https://github.com/${repository}/pull/8`,
            status: 'adopted', bot: 'pin-courier', title: 'Update', at, detail: '' }];
        Object.assign(effect, { id: 'harness:owner:issue:8', target: `${repository}#pin-courier-8`, authorization: 'office-harness',
            work: { projectId: 'brain', kind: 'delivery', id: 'owner' }, receipt: { number: 9, nodeId: 'issue-node', url } });
    }
    store.putEffect(effect);
    return { store, run, effect, owner: () => maintenanceIntakeOwner(store, 'GH-9') };
}

test.each(['lesson','adoption'] as const)('a stopped exhausted nightly yields to an independently verified %s issue', kind => {
    const { store, run, owner, effect } = fixture(kind);
    expect(owner()).toBeUndefined();
    expect(maintenanceIntakeOwner(store, 'GH-10')).toBe(run.id);
    for (const override of [{ status: 'uncertain' as const }, { dispatchedAt: '' }, { receipt: { url: url + '0' } }, { target: 'another/repository' }]) {
        store.putEffect({ ...effect, ...override });
        expect(owner()).toBe(run.id);
    }
    store.putEffect(effect);
    run.status = 'working';
    expect(owner()).toBe(run.id);
    run.status = 'blocked';
    run.readbackRetry!.exhausted = false;
    expect(owner()).toBe(run.id);
    expect(run.error).toBe('Missing original execution evidence');
});

test('explicit maintenance ownership and conflicting handoffs still hold an independently created card', () => {
    const { store, owner, run } = fixture('adoption');
    run.originalIssue = 'GH-9';
    expect(owner()).toBe(run.id);
    delete run.originalIssue;
    run.steps.push({ role: 'pm', stage: 'maintenance-readback', at,
        result: { outcome: 'blocked', summary: '', ledger: '', blocker: '', candidates: [], receipts: [
            { id: 'edit', action: 'update', target: `https://github.com/${repository}/pull/8#issuecomment-10`, detail: '', verified: false, uncertain: true },
        ] } });
    expect(owner()).toBe(run.id);
    run.steps = [];
    run.blockerFollowup = { status: 'working', detail: '' };
    expect(owner()).toBe(run.id);
    delete run.blockerFollowup;
    store.state.knowledge!.lessons.push({ id: 'other', repositoryInstruction: { status: 'filed', issueUrl: url } } as Lesson);
    expect(owner()).toBe(run.id);
});
