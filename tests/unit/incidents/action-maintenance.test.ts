import { afterEach, expect, test } from 'vitest';
import type { Store } from '../../../server/store/store';
import { actionFacts } from '../../../server/incidents/action-facts';
import { groupCandidates } from '../../../server/incidents/candidates';
import { planSync } from '../../../server/incidents/plan-sync';
import { stoppedWork } from '../../../server/incidents/sources/stopped-work';
import { AT, item, later, observe, projectStore } from './incident-fixture';

let store: Store;
afterEach(() => store.close());
function setup(project = 'cms-field-vocabulary') {
    store = projectStore(project);
    store.state.paused = false;
    const at = AT.toISOString();
    const run = {
        id: 'run', weekly: false, status: 'blocked', error: 'scan stopped', stage: 'scan',
        startedAt: at, requestedAt: at, endedAt: at, checkpointId: 'point', steps: [],
    } as const;
    store.state.maintenance = { runs: [{ ...run, steps: [] }], lastDaily: '', lastWeekly: '', ledger: '' };
    store.state.coordination!.checkpoints = [{ id: 'point', runId: 'run', detail: 'interrupted', status: 'interrupted',
        date: at.slice(0, 10), dueAt: at, requestedAt: at, startedAt: at, endedAt: at }];
    const signals = stoppedWork(observe(store, [
        item('checkpoint', 'point', 'checkpoint', 'blocked', 'interrupted', undefined, project),
        item('maintenance', 'run', 'scan', 'blocked', 'stopped', undefined, project),
    ]));
    const { incidents } = planSync([], groupCandidates(signals), AT);
    const stores = new Map([[store.project.id, store]]);
    return { run: store.state.maintenance.runs[0], facts: () => incidents.flatMap(i => actionFacts(i, stores, AT)) };
}

test('only the stale checkpoint of a uniquely linked completed native run can enter independent read-back', () => {
    const { run, facts } = setup('brain');
    const checkpoint = () => facts().find(f => f.subject.endsWith('/checkpoint/point'))?.basis;
    store.state.coordination!.enabled = true;
    run.status = 'completed';
    run.stage = 'brain-completed';
    run.nativeRunId = 'native';
    run.steps.push({ role: 'pm', stage: 'brain-maintenance', at: run.endedAt,
        result: { outcome: 'passed', summary: '', blocker: '', ledger: '', candidates: [], receipts: [] } });
    expect(checkpoint()).toBe('unknown');
    store.state.workLog = [{ id: 'owner', sessionId: 'session', requestId: run.id, stage: 'brain-maintenance',
        status: 'completed', endedAt: run.endedAt } as any];
    expect(checkpoint()).toBe('recovery');
    expect(facts().find(f => f.subject.endsWith('/maintenance/run'))?.basis).toBe('unknown');
    run.stage = 'skipped: completed';
    expect(checkpoint()).toBe('unknown');
    run.stage = 'brain-completed';
    store.state.coordination!.checkpoints.push({ ...store.state.coordination!.checkpoints[0], id: 'wrong' });
    expect(checkpoint()).toBe('unknown');
});

test('unresolved receipt recovery stays bound to the exact run and checkpoint, even at exhaustion', () => {
    const { run, facts } = setup();
    expect(facts().map(f => f.basis)).toEqual(['investigate', 'investigate']);
    run.readbackRetry = { attempts: 1, nextAt: later(5).toISOString(), exhausted: false, history: [] };
    expect(facts().map(f => f.basis)).toEqual(['recovery', 'recovery']);
    run.readbackRetry.exhausted = true;
    expect(facts().map(f => f.basis)).toEqual(['recovery', 'recovery']);
    run.checkpointId = 'other';
    expect(facts().find(f => f.subject.endsWith('/checkpoint/point'))?.basis).toBe('unknown');
});

test('only the exact blocked maintenance review shows Harper, even without a lesson', () => {
    const { run, facts } = setup();
    const record = { id: 'run:blocked:0', jobId: run.id, trigger: 'blocked' as const, subject: 'maintenance' as const,
        eventAt: run.endedAt, at: later(1).toISOString(), key: 'run', summary: 'private', lessonIds: [], attemptId: 'review' };
    store.state.knowledge = { enabled: true, pending: [], consumed: [], lessons: [], retrospectives: [record] };
    expect(facts().map(f => [f.harper, f.basis])).toEqual([[true, 'investigate'], [true, 'investigate']]);
    record.eventAt = later(-1).toISOString();
    expect(facts().map(f => f.harper)).toEqual([false, false]);
    run.endedAt = later(1).toISOString();
    expect(facts().find(f => f.subject.endsWith('/maintenance/run'))?.basis).toBe('unknown');
});
