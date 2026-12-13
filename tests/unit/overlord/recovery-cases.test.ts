import { expect, test } from 'vitest';
import type { ProgressionItem } from '../../../src/contracts/work';
import { eligibleSubjects, recoveryCases } from '../../../server/overlord/recovery-cases';
import { stopped } from './recovery-fixture';

test('only a complete fresh handoff of the current blocked episode can select a reader', () => {
    const { store, incident, target, blocked } = stopped();
    const fresh = new Set(['alpha']), owners = new Map<string, string>();
    const check = () => recoveryCases(store, blocked,
        eligibleSubjects([incident], [target], new Map([['alpha', store]]), fresh, owners));
    expect(check()).toMatchObject([{ route: 'reader', id: 'it-report:original' }]);
    owners.set(incident.id, 'another');
    expect(check()).toEqual([]);
    owners.clear();
    incident.revision++;
    expect(check()).toEqual([]);
    target.revision++;
    expect(check()).toHaveLength(1);
    fresh.clear();
    expect(check()).toEqual([]);
    fresh.add('alpha');
    incident.subjects[0].unsettledEffect = true;
    expect(check()).toEqual([]);
    incident.subjects[0].unsettledEffect = false;
    store.state.messages[0].createdAt = 'later';
    expect(check()).toEqual([]);
});

test.each(['conversation', 'native'] as const)('skips an unsupported %s with a matching open incident', shape => {
    const { store, incident, target, blocked } = stopped(shape);
    const id = store.project.id;
    const subjects = eligibleSubjects([incident], [target], new Map([[id, store]]), new Set([id]), new Map());
    expect([...subjects.values()]).toMatchObject([{ id: incident.id }]);
    expect(recoveryCases(store, blocked, subjects)).toEqual([]);
});

test('a blocked scan and its folded checkpoint share the parent. A separately held checkpoint vetoes the pair', () => {
    const { store } = stopped();
    Object.assign(store.project, { id: 'accessibility-standards', repository: 'JFusco/accessibility-standards' });
    const projectId = store.project.id;
    const run = { id: 'scan', status: 'blocked', checkpointId: 'point', error: 'size', stage: 'source-scan-failed',
        steps: [], endedAt: '2026-12-12T12:00:00Z' };
    store.state.maintenance = { runs: [run] } as never;
    store.state.coordination = { checkpoints: [{ id: 'point', runId: 'scan', status: 'blocked', detail: run.error }] } as never;
    const rows = ['maintenance','checkpoint'].map((kind, i) => ({ work: { projectId, kind, id: i ? 'point' : 'scan' },
        stage: i ? 'checkpoint' : run.stage, eligibility: { state: 'blocked' } })) as ProgressionItem[];
    const index: ReturnType<typeof eligibleSubjects> = new Map();
    index.set(projectId + '/maintenance/scan', { id: 'one', digest: 'request', stage: run.stage });
    expect(recoveryCases(store, rows, index)).toMatchObject([{ route: 'source', id: 'scan', rows: [{id:'point'},{id:'scan'}] }]);
    index.set(projectId + '/checkpoint/point', null);
    expect(recoveryCases(store, rows, index)).toEqual([]);
    index.set(projectId + '/checkpoint/point', { id: 'two', digest: 'checkpoint', stage: 'checkpoint' });
    expect(recoveryCases(store, rows.reverse(), index)[0].incidents).toEqual(['one','two']);
    store.state.paused = true;
    expect(recoveryCases(store, rows, index)).toEqual([]);
});
