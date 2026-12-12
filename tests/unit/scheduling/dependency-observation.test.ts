import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { Coordinator } from '../../../server/scheduling/coordination';
import { projectById } from '../../../server/office/projects';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { bindGitHubRunner, type Runner } from '../../../server/github/call-scope';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const prerequisite = { target: { projectId: 'brain', kind: 'pr', id: '117' }, condition: 'pr-merged', evidence: 'Synthetic' } as any;
function coordinator(runtimeOnly = false) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-deps-')), store = new Store(':memory:', projectById('brain'), root);
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    const c = new Coordinator(store, new Engine(store));
    c.activate(new Date('2026-10-31T00:00:00Z'), runtimeOnly);
    // Automatic triage without background authority: the project is runtime-only.
    if (runtimeOnly) c.state.triage = { enabled: true, generation: 1, assignee: 'fixture-owner' };
    c.state.listener.nextCheckAt = '2099-01-01T00:00:00Z';
    return c;
}
const observations = (c: Coordinator) => (c.state.requests || []).filter(r => r.action === 'observe-dependencies');
test('finished or cancelled work does not trigger dependency observation', async () => {
    const c = coordinator();
    c.state.jobs = [{ id: 'old', key: 'GH-100', status: 'cancelled', stage: 'prepare-pr', prerequisites: [prerequisite], steps: [] } as any];
    c.state.listener.reviews.push({ id: 'r', key: 'GH-1', status: 'ready', prerequisites: [prerequisite] } as any);
    await c.tick(new Date('2026-10-31T00:01:00Z'));
    expect(observations(c)).toHaveLength(0);
});
test('live work with prerequisites still triggers dependency observation', async () => {
    const c = coordinator();
    c.state.jobs = [{ id: 'live', key: 'GH-2', status: 'queued', stage: 'implement', prerequisites: [prerequisite], steps: [] } as any];
    await c.tick(new Date('2026-10-31T00:01:00Z'));
    expect(observations(c)).toHaveLength(1);
});
test.each([
    ['triage admitted', { triageEffect: 'synthetic-triage-effect' }],
    ['manually admitted', { admission: { kind: 'manual', reference: 'synthetic' } }],
])('runtime-only triage observes the prerequisites of a %s job and still skips the background steps', async (_, admitted) => {
    const c = coordinator(true);
    c.state.jobs = [{ id: 'live', key: 'GH-3', status: 'queued', stage: 'validate', prerequisites: [prerequisite], steps: [], ...admitted } as any];
    await c.tick(new Date('2026-10-31T00:01:00Z'));
    expect(observations(c)).toHaveLength(1);
    expect(c.state.lastTickAt).toBe('');
    expect(c.state.checkpoints).toEqual([]);
});
test('runtime-only triage does not observe for jobs it may not run or finished jobs', async () => {
    const c = coordinator(true);
    c.state.jobs = [
        { id: 'dormant', key: 'GH-4', status: 'queued', stage: 'implement', prerequisites: [prerequisite], steps: [] },
        { id: 'done', key: 'GH-5', status: 'completed', stage: 'closeout', prerequisites: [prerequisite], steps: [], triageEffect: 'synthetic-triage-effect' },
    ] as any;
    await c.tick(new Date('2026-10-31T00:01:00Z'));
    expect(observations(c)).toHaveLength(0);
});
test.each([false, true])('the observation reads a dormant job’s prerequisite only with background authority (runtime-only: %s)', async runtimeOnly => {
    const c = coordinator(runtimeOnly), reads: string[] = [];
    const on = (id: string) => ({ ...prerequisite, target: { ...prerequisite.target, id } });
    c.state.jobs = [
        { id: 'manual', key: 'GH-8', status: 'queued', stage: 'validate', prerequisites: [on('117')], steps: [], admission: { kind: 'manual', reference: 'synthetic' } },
        { id: 'dormant', key: 'GH-9', status: 'queued', stage: 'implement', prerequisites: [on('118')], steps: [] },
    ] as any;
    const github: Runner = async (_program, args) => {
        reads.push(args[1]);
        return JSON.stringify({ number: Number(args[1].split('/').pop()), state: 'closed', merged: true, merge_commit_sha: 'synthetic' });
    };
    const request = enqueueRequest(c.store, 'observe-dependencies');
    await bindGitHubRunner(github, () => executeRequest(c.store, c.engine, c, request));
    const pulls = `repos/${c.store.project.repository}/pulls/`;
    expect(request.status).toBe('completed');
    expect(reads).toEqual(runtimeOnly ? [pulls + '117'] : [pulls + '117', pulls + '118']);
});
