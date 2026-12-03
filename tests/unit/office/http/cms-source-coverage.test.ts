import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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
import type { command } from '../../../../server/workers/process';
import { CMS_COVERAGE_SOURCE } from '../../../../src/contracts/cms-source-coverage';
import type { AssignmentReview, DailyCheckpoint, MaintenanceRun, OfficeSnapshot } from '../../../../src/shared';
import { vendorFixture } from '../../../fixtures/cms-vendor';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { cmsCaptureFixture } from '../../maintenance/cms-handoff/source-fixture';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });
const officeTime = '2026-11-30T21:05:00.000Z';

function fixture(f = vendorFixture(), execute = f.execute) {
    const { store, engine } = f;
    const id = store.project.id;
    const offices = Object.create(Offices.prototype) as Offices;
    const coordinator = new Coordinator(store, engine, execute);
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
    const runCommand = (body = JSON.stringify({ action: 'maintenance', scheduled: true }), query = '') => {
        const url = new URL('/api/commands' + query, 'http://localhost');
        const request = new Request(url, { method: 'POST', body });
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

const handoffTime = '2026-12-03T02:30:00.000Z';
const cmsQuery = '?project=cms-field-vocabulary';
const handoffAction = 'verify-cms-source-handoff';
const policies = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;

function handoffFixture(onTestFinished: (cleanup: () => void) => void) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(handoffTime));
    const original = vendorFixture({ onDisk: true });
    const project = original.store.project;
    const proof = cmsCaptureFixture(project, original.store.dataRoot, original.store.clock.now());
    const previous = policies.get(project.id);
    const setPolicy = (next: ProjectPolicyInput) => policies.set(project.id, { ...previous, ...next });
    const enable = () => setPolicy({ cmsSourceHandoff: proof.policy });
    onTestFinished(() => {
        if (previous) policies.set(project.id, previous);
        else policies.delete(project.id);
    });

    const issuePath = 'issues/' + proof.policy.issueNumber;
    const assignee = { login: 'source-maintainer', id: 72, node_id: 'USER_node_72', type: 'User' };
    const issue = { number: proof.policy.issueNumber, html_url: `https://github.com/${project.repository}/${issuePath}`,
        node_id: proof.policy.issueNode, state: 'open', assignees: [assignee] };
    proof.responses.set(issuePath, issue);
    const calls: { program: string; args: string[]; readOnly: boolean | undefined }[] = [];
    let onOwnerRead = () => {};
    const execute: typeof command = (program, args, options) => {
        calls.push({ program, args, readOnly: options?.readOnly });
        if (args.some(arg => arg.endsWith('/' + issuePath))) onOwnerRead();
        return proof.execute(program, args, options);
    };
    const f = fixture(original, execute);
    const body = JSON.stringify({ action: handoffAction, run: String(proof.selection.run), attempt: String(proof.selection.attempt) });
    return { f, proof, body, issue, assignee, issuePath, enable, setPolicy, calls,
        onOwnerRead: (fn: () => void) => { onOwnerRead = fn; },
        reopen: () => fixture({ ...original, ...original.reopen() }, execute) };
}

async function handoffSnapshots(f: ReturnType<typeof fixture>) {
    const pulled: OfficeSnapshot = await (await f.read('/api/office'))!.json();
    const pushed = await firstSnapshot((await f.read('/api/events'))!);
    return { pulled, pushed };
}

const countHandoffs = (store: ReturnType<typeof fixture>['store']) =>
    (store.db.prepare('SELECT COUNT(*) AS count FROM cms_source_handoff_observations').get() as { count: number }).count;

test('the command refuses oversized UTF-8 issue evidence without recording a handoff', async ({ onTestFinished }) => {
    const { f, proof, body, issue, issuePath, enable } = handoffFixture(onTestFinished);
    enable();
    proof.responses.set(issuePath, { ...issue, body: 'é'.repeat(128 * 1024) });
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'issue-unavailable' });
    expect(countHandoffs(f.store)).toBe(0);
});

test.for([
    { scenario: 'elapsed time over the limit', started: 1_000, finished: 62_000 },
    { scenario: 'a regressed clock', started: 1_000, finished: 999 },
    { scenario: 'a nonfinite start', started: NaN, finished: 1_000 },
    { scenario: 'a nonfinite end', started: 1_000, finished: Infinity },
])('the command refuses $scenario even while wall time and capture expiry allow the receipt', async ({ started, finished }, { onTestFinished }) => {
    const { f, body, enable, onOwnerRead } = handoffFixture(onTestFinished);
    enable();
    let monotonic = started;
    f.store.clock = { ...f.store.clock, monotonic: () => monotonic };
    onOwnerRead(() => {
        monotonic = finished;
        vi.setSystemTime(Date.parse(handoffTime) + 30_000);
    });
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'assignment-stale' });
    expect(countHandoffs(f.store)).toBe(0);
});

test('the actual command refuses absent and ambiguous project scope, disabled policy and lossy wire selectors before providers', async ({ onTestFinished }) => {
    const { f, proof, body, calls, setPolicy, enable } = handoffFixture(onTestFinished);
    setPolicy({ cmsSourceHandoff: undefined });
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'not-enabled' });
    enable();
    for (const query of ['', cmsQuery + '&project=brain', cmsQuery + '&project=cms-field-vocabulary', '?project=brain']) {
        expect((await f.runCommand(body, query))!.status).toBe(400);
    }
    for (const invalid of [
        `{"action":"${handoffAction}","run":1.0000000000000001,"attempt":"${proof.selection.attempt}"}`,
        `{"action":"${handoffAction}","run":"${proof.selection.run}","attempt":1.0000000000000001}`,
        `{"action":"${handoffAction}","run":2,"attempt":"2"}`,
        `{"action":"${handoffAction}","run":"1.5","attempt":"2"}`,
        `{"action":"${handoffAction}","run":"9007199254740992","attempt":"2"}`,
        `{"action":"${handoffAction}","run":"1","r\\u0075n":"2","attempt":"2"}`,
    ]) expect((await f.runCommand(invalid, cmsQuery))!.status).toBe(400);
    expect(calls).toEqual([]);
    expect(countHandoffs(f.store)).toBe(0);
});

test('the first independent receipt appears in GET and SSE, survives reopen and does not initialize maintenance history', async ({ onTestFinished }) => {
    const { f, body, proof, issue, enable, setPolicy, calls, reopen } = handoffFixture(onTestFinished);
    enable();
    delete f.store.state.maintenance;
    f.store.save();
    const [left, right] = await Promise.all([f.runCommand(body, cmsQuery), f.runCommand(body, cmsQuery)]);
    const results = await Promise.all([left!.json(), right!.json()]);
    expect(results.map(row => row.status).sort()).toEqual(['already-recorded', 'recorded']);
    expect(results.every(row => row.issue === 'GH-' + proof.policy.issueNumber && row.verifiedAt === handoffTime)).toBe(true);
    expect(countHandoffs(f.store)).toBe(1);
    expect(f.store.state.maintenance).toBeUndefined();
    const before = await handoffSnapshots(f);
    expect(before.pulled.maintenance?.cmsSourceHandoff).toMatchObject({
        issue: { number: proof.policy.issueNumber, url: issue.html_url },
        assignee: 'source-maintainer', verifiedAt: handoffTime, observedAt: [expect.any(String)],
    });
    expect(before.pulled.maintenance).toEqual(before.pushed.maintenance);
    expect(JSON.stringify(before.pulled.maintenance)).not.toMatch(/archiveSha256|proof\.html|producerCommit|ISSUE_node/);
    const restored = reopen();
    expect(restored.store.state.maintenance).toBeUndefined();
    expect((await handoffSnapshots(restored)).pulled.maintenance).toEqual(before.pulled.maintenance);
    expect(countHandoffs(restored.store)).toBe(1);
    expect(await (await restored.runCommand(body, cmsQuery))!.json()).toMatchObject({ status: 'already-recorded', verifiedAt: handoffTime });
    expect(countHandoffs(restored.store)).toBe(1);

    const secondRoot = mkdtempSync(join(tmpdir(), 'office-cms-second-capture-'));
    onTestFinished(() => rmSync(secondRoot, { recursive: true, force: true }));
    vi.setSystemTime(Date.parse(handoffTime) + 10_000);
    const second = cmsCaptureFixture(restored.store.project, secondRoot, restored.store.clock.now(), { run: 82, attempt: 1 });
    second.responses.set('issues/' + second.policy.issueNumber, issue);
    const newCapture = fixture(restored, second.execute);
    const secondBody = JSON.stringify({ action: handoffAction, run: String(second.selection.run), attempt: String(second.selection.attempt) });
    expect(await (await newCapture.runCommand(secondBody, cmsQuery))!.json()).toMatchObject({ status: 'recorded' });
    const grouped = (await handoffSnapshots(newCapture)).pulled.maintenance?.cmsSourceHandoff;
    expect(grouped?.issue).toEqual(before.pulled.maintenance?.cmsSourceHandoff?.issue);
    expect(new Set(grouped?.observedAt).size).toBe(2);
    expect(countHandoffs(restored.store)).toBe(2);
    expect(restored.store.state.maintenance).toBeUndefined();

    setPolicy({ cmsSourceHandoff: { ...proof.policy, issueNode: 'other-node' } });
    const changed = await handoffSnapshots(restored);
    expect(changed.pulled.maintenance).toBeUndefined();
    expect(changed.pushed.maintenance).toBeUndefined();
    setPolicy({ cmsSourceHandoff: proof.policy, holds: { ['GH-' + proof.policy.issueNumber]: 'fixture hold' } });
    const held = await handoffSnapshots(restored);
    expect(held.pulled.maintenance).toBeUndefined();
    expect(held.pushed.maintenance).toBeUndefined();
    expect(calls.length).toBeGreaterThan(0);
    expect(calls.every(call => call.readOnly && !call.args.some(arg => ['POST','PATCH','DELETE','PUT'].includes(arg)))).toBe(true);
});

test('an unverified saved handoff cannot become a public receipt or suppress the advisory report', async ({ onTestFinished }) => {
    const { f, enable } = handoffFixture(onTestFinished);
    enable();
    const at = handoffTime;
    const original = f.run;
    Object.assign(original, {
        id: crypto.randomUUID(), status: 'blocked', stage: 'vendor-review',
        cmsSourceCoverageMode: { origin: 'manual', version: 1 },
        steps: [{ role: 'pm', stage: 'vendor-review', at,
            result: { ...f.review, outcome: 'blocked', findings: [], sourceCoverageReport: CMS_COVERAGE_SOURCE.report } }],
    });
    Object.assign(f.store.state.maintenance!, { cmsSourceHandoff: { source: '/private/claimed-capture', assignee: 'forged-owner' } });
    f.store.save();
    const { pulled, pushed } = await handoffSnapshots(f);
    expect(countHandoffs(f.store)).toBe(0);
    for (const snapshot of [pulled, pushed]) {
        expect(snapshot.maintenance?.cmsSourceHandoff).toBeUndefined();
        expect(snapshot.maintenance?.cmsSourceCoverage?.contributions).toEqual([{ runId: original.id, observedAt: at }]);
        expect(JSON.stringify(snapshot)).not.toMatch(/claimed-capture|forged-owner/);
    }
});

test('owner and hold changes during a retry leave prior evidence and ordinary history intact', async ({ onTestFinished }) => {
    const { f, proof, body, issue, issuePath, assignee, enable, setPolicy, onOwnerRead } = handoffFixture(onTestFinished);
    enable();
    const earlier = structuredClone(f.store.state.maintenance);
    const checkpoint = structuredClone(f.store.state.coordination?.checkpoints);
    const outbox = structuredClone(f.store.state.outbox);
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toMatchObject({ status: 'recorded', verifiedAt: handoffTime });
    const datedReceipt = (await handoffSnapshots(f)).pulled.maintenance?.cmsSourceHandoff;

    for (const assignees of [[], [{ ...assignee, type: 'Bot' }], [{ login: assignee.login }], [assignee, assignee]]) {
        proof.responses.set(issuePath, { ...issue, assignees });
        expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'assignment-unverified' });
    }
    proof.responses.set(issuePath, { ...issue, assignees: [{ ...assignee, login: 'another-maintainer', id: 73, node_id: 'USER_node_73' }] });
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'observation-conflict' });

    proof.responses.set(issuePath, issue);
    onOwnerRead(() => vi.setSystemTime(Date.parse(handoffTime) + 60_001));
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'assignment-stale' });
    vi.setSystemTime(new Date(handoffTime));
    onOwnerRead(() => setPolicy({ cmsSourceHandoff: proof.policy, holds: { ['GH-' + proof.policy.issueNumber]: 'new local hold' } }));
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'approval-changed' });
    expect(countHandoffs(f.store)).toBe(1);
    expect(f.store.state.maintenance).toEqual(earlier);
    expect(f.store.state.coordination?.checkpoints).toEqual(checkpoint);
    expect(f.store.state.outbox).toEqual(outbox);

    setPolicy({ cmsSourceHandoff: proof.policy, holds: {} });
    onOwnerRead(() => {});
    vi.setSystemTime(Date.parse(handoffTime) + 60_001);
    expect(await (await f.runCommand(body, cmsQuery))!.json()).toEqual({ status: 'held', reason: 'artifact-unavailable' });
    expect(countHandoffs(f.store)).toBe(1);
    expect((await handoffSnapshots(f)).pulled.maintenance?.cmsSourceHandoff).toEqual(datedReceipt);
});
