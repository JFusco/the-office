import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../../server/conversations/conversations';
import { apiRoute } from '../../../../server/office/http/api-routes';
import { commandRoute } from '../../../../server/office/http/commands';
import { snapshotText } from '../../../../server/office/http/snapshot-text';
import { holdsFor } from '../../../../server/office/project-holds';
import type { ProjectPolicyInput } from '../../../../server/office/project-policy-config';
import { officeCapacity, PROJECT_POLICY_INPUTS } from '../../../../server/office/projects';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { Offices } from '../../../../server/scheduling/offices';
import { SessionBridge } from '../../../../server/workers/session-bridge';
import { CMS_COVERAGE_SOURCE } from '../../../../src/contracts/cms-source-coverage';
import type { AssignmentReview, DailyCheckpoint, MaintenanceRun, OfficeSnapshot } from '../../../../src/shared';
import { vendorFixture } from '../../../fixtures/cms-vendor';
import { cleanupFakes } from '../../delivery/support/fake-github';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });
const officeTime = '2026-11-30T21:05:00.000Z';

function fixture() {
    const f = vendorFixture();
    const { store, engine } = f;
    const id = store.project.id;
    const offices = Object.create(Offices.prototype) as Offices;
    const coordinator = new Coordinator(store, engine, f.execute);
    offices.capacity = officeCapacity(1);
    offices.snapshotSequence = 0;
    offices.control = { summaries: () => [], knowledge: () => undefined } as never;
    offices.preferences = { read: () => ({}), subscribe: () => () => {} } as never;
    offices.questionEvents = () => ({ subscribe: () => () => {} }) as never;
    offices.incidents = { get: () => null } as never;
    offices.runnerReports = { halt: () => null } as never;
    offices.entries = new Map([[id, { engine, store, coordinator, conversations: new Conversations(store, engine, store.dataRoot) }]]);
    offices.sessions = new SessionBridge(() => [store]);
    offices.bindWriterOutbox(offices.get(id));
    const context = { offices, ...offices.get(id), project: id,
        snapshotText: (project: string, purpose: 'a request' | 'a push') =>
            snapshotText(store, () => offices.snapshot(project), purpose),
    };
    const read = (path: string) => {
        const url = new URL(path, 'http://localhost');
        return apiRoute(new Request(url), url, context as never);
    };
    const runCommand = () => {
        const url = new URL('/api/commands', 'http://localhost');
        const request = new Request(url, { method: 'POST', body: JSON.stringify({ action: 'maintenance', scheduled: true }) });
        return commandRoute(request, url, context as never);
    };
    return { ...f, coordinator, read, runCommand };
}

async function firstSnapshot(response: Response): Promise<OfficeSnapshot> {
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let body = '';
    try {
        while (true) {
            const chunk = await reader.read();
            if (chunk.done) throw new Error('Expected a pushed snapshot');
            body += decoder.decode(chunk.value, { stream: true });
            const snapshot = /event: snapshot\ndata: (.+)\n\n/.exec(body);
            if (snapshot) return JSON.parse(snapshot[1]);
        }
    } finally { await reader.cancel(); }
}

test('scheduled=true through the command remains manual while the coordinator creates a checkpoint-origin run', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(officeTime));
    const manual = fixture();
    manual.store.state.maintenance!.runs = [];
    const response = (await manual.runCommand())!;
    expect(response.status).toBe(202);
    const saved = manual.store.state.maintenance!.runs[0];
    expect(saved.cmsSourceCoverageMode).toEqual({ version: 1, origin: 'manual' });
    expect((await response.json()).run).toMatchObject({ id: saved.id, weekly: true });
    expect((await (await manual.runCommand())!.json()).run).not.toHaveProperty('cmsSourceCoverageMode');
    expect(manual.store.state.maintenance!.runs).toHaveLength(1);

    const scheduled = fixture();
    scheduled.store.state.maintenance!.runs = [];
    const checkpoint: DailyCheckpoint = { id: 'synthetic-weekly', runId: '', date: '2026-11-30',
        status: 'queued', detail: '', dueAt: officeTime, requestedAt: officeTime, startedAt: '', endedAt: '' };
    scheduled.coordinator.state.checkpoints.push(checkpoint);
    await scheduled.coordinator.pump({ kind: 'checkpoint', id: checkpoint.id });
    const attached = scheduled.store.state.maintenance!.runs[0];
    expect(attached.cmsSourceCoverageMode).toEqual({ version: 1, origin: 'checkpoint' });
    expect(attached.checkpointId).toBe(checkpoint.id);
    expect(checkpoint.runId).toBe(attached.id);
    expect(checkpoint.status).toBe('working');
    expect(scheduled.state.calls).toEqual([]);
    expect(manual.state.calls).toEqual([]);
});

test('returning a queued legacy run does not add a marker', async () => {
    const f = fixture();
    f.run.status = 'queued';
    const response = (await f.runCommand())!;
    expect(response.status).toBe(202);
    expect((await response.json()).run).toEqual(f.run);
    expect(f.run).not.toHaveProperty('cmsSourceCoverageMode');
    expect(f.store.state.maintenance!.runs).toHaveLength(1);
    expect(f.state.calls).toEqual([]);
});

test('GET and push preserve outbox actions and assignment holds as coverage appears, and public responses strip private fields', async ({ onTestFinished }) => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(officeTime));
    const f = fixture();
    const { store } = f;
    const accepted: MaintenanceRun = {
        id: crypto.randomUUID(), requestedAt: officeTime, startedAt: officeTime, endedAt: officeTime,
        status: 'blocked', weekly: true, stage: 'vendor-review', error: 'Ordinary vendor review stop.',
        cmsSourceCoverageMode: { version: 1, origin: 'manual' },
        steps: [{ role: 'pm', at: officeTime, stage: 'vendor-review', result: {
            ...f.review, outcome: 'blocked', findings: [],
            sourceCoverageReport: null,
        } as MaintenanceRun['steps'][number]['result'] }],
    };
    const malformed: MaintenanceRun = {
        ...structuredClone(accepted), id: 'legacy restored ID', status: 'queued',
        cmsSourceCoverageMode: { version: 1, origin: 'manual', owner: 'Private claimed owner' } as MaintenanceRun['cmsSourceCoverageMode'],
    };
    malformed.steps[0].at = 'legacy restored timestamp';
    Object.assign(malformed.steps[0].result, { sourceCoverageReport: { owner: 'Private claimed owner', capture: '/private/fixture/body.html', rawBody: 'Private raw body' } });
    store.state.maintenance!.runs = [accepted, malformed];
    store.state.maintenance!.cmsSourceCoverage = { id: 'Forged saved view', source: { label: 'Private label', url: '/private' }, contributions: [] };

    const { key, url } = store.state.tickets[0];
    const holdReason = 'Waiting for the fixture assignment owner.';
    const inputs = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;
    const policy = inputs.get(store.project.id);
    inputs.set(store.project.id, { ...policy, holds: { [key]: holdReason } });
    onTestFinished(() => {
        if (policy) inputs.set(store.project.id, policy);
        else inputs.delete(store.project.id);
    });
    const held: AssignmentReview = { id: 'held-assignment', key, url, summary: 'Held fixture assignment',
        queuedAt: officeTime, startedAt: officeTime, endedAt: officeTime, status: 'blocked', detail: 'Intake stopped.', owner: '' };
    const actionable = { ...held, id: 'unheld-assignment', key: 'GH-6', url: `https://github.com/${store.project.repository}/issues/6` };
    store.state.coordination!.listener.reviews = [held, actionable];
    store.save();

    const readSnapshots = async () => {
        const get = (await f.read('/api/office'))!;
        expect(get.status).toBe(200);
        const pulled: OfficeSnapshot = await get.json();
        const pushed = await firstSnapshot((await f.read('/api/events'))!);
        return { pulled, pushed };
    };
    const baseline = await readSnapshots();
    const holds = holdsFor(store.project);
    expect(holds[key]).toBe(holdReason);
    for (const snapshot of [baseline.pulled, baseline.pushed]) {
        expect(snapshot.maintenance?.cmsSourceCoverage).toBeUndefined();
        expect(snapshot.pmQueue).toContainEqual(expect.objectContaining({ review: held }));
        expect(snapshot.outbox).toContainEqual(expect.objectContaining({ id: `assignment:${actionable.id}`, status: 'open' }));
        expect(snapshot.outbox.some(action => action.id === `assignment:${held.id}`)).toBe(false);
    }

    accepted.steps[0].result.sourceCoverageReport = CMS_COVERAGE_SOURCE.report;
    store.save();
    const before = structuredClone(store.state);
    const { pulled, pushed } = await readSnapshots();
    expect(pulled.outbox).toEqual(baseline.pulled.outbox);
    expect(pushed.outbox).toEqual(baseline.pushed.outbox);
    expect(pulled.pmQueue).toEqual(baseline.pulled.pmQueue);
    expect(pushed.pmQueue).toEqual(baseline.pushed.pmQueue);
    expect(holdsFor(store.project)).toEqual(holds);
    expect(pulled.maintenance).toEqual(pushed.maintenance);
    expect(pulled.maintenance?.cmsSourceCoverage).toEqual({
        id: expect.stringContaining(CMS_COVERAGE_SOURCE.id),
        source: { label: CMS_COVERAGE_SOURCE.label, url: CMS_COVERAGE_SOURCE.url },
        contributions: [{ runId: accepted.id, observedAt: officeTime }],
    });
    expect(pulled.maintenance?.runs[1]).toMatchObject({ id: malformed.id, steps: [expect.objectContaining({ at: 'legacy restored timestamp' })] });
    const commandResponse = (await f.runCommand())!;
    expect(commandResponse.status).toBe(202);
    expect((await commandResponse.clone().json()).run).toEqual(pulled.maintenance?.runs[1]);
    const serialized = JSON.stringify([pulled, pushed]) + await commandResponse.text();
    expect(serialized).not.toMatch(/cmsSourceCoverageMode|sourceCoverageReport|Private claimed owner|fixture\/body\.html|Private raw body|Forged saved view/);
    expect(store.state).toEqual(before);
    expect(f.state.calls).toEqual([]);
});
