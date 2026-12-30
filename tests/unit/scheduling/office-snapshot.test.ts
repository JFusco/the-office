import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Offices } from '../../../server/scheduling/offices';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { Conversations } from '../../../server/conversations/conversations';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { Coordinator, coordination } from '../../../server/scheduling/coordination';
import { SessionBridge } from '../../../server/workers/session-bridge';
import { officeCapacity, projectById } from '../../../server/office/projects';
import { projectReadiness } from '../../../server/office/readiness';
import { conversationRecheck } from '../../../src/conversations/recheck';

const stores: Store[] = [], roots: string[] = [];
afterEach(() => { vi.restoreAllMocks(); stores.splice(0).forEach(store => store.close()); roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })); });
/** An Office of two projects with what a snapshot reads: no control store, preferences or sessions of its own. */
function office(ids = ['brain', 'cms-field-vocabulary']) {
    const value = Object.create(Offices.prototype) as Offices;
    value.capacity = officeCapacity(1); value.entries = new Map(); value.serviceInstanceId = crypto.randomUUID(); value.snapshotSequence = 0;
    value.control = { summaries: () => [], knowledge: () => undefined } as never;
    value.preferences = { read: () => ({}) } as never;
    value.sessions = new SessionBridge(() => [...value.entries.values()].map(entry => entry.store));
    for (const id of ids) {
        const root = mkdtempSync(resolve(tmpdir(), 'office-snapshot-')); roots.push(root);
        const store = new Store(':memory:', projectById(id), root); stores.push(store);
        store.state.coordination = { ...coordination(), enabled: true };
        const engine = new Engine(store, value.capacity);
        value.entries.set(id, { store, engine, conversations: new Conversations(store, engine, root), coordinator: new Coordinator(store, engine) });
    }
    return value;
}

test('a competing delivery claim removes the pilot offer from the current snapshot', () => {
    const value = office(['cec']), store = value.get('cec').store;
    store.state.tickets = [{ key: 'CEC-12', stage: 'qa', pilot: true, runId: 'pilot', activity: 'blocked',
        blocker: 'Inspect QA', results: {} } as never];
    expect(value.snapshot('cec').pilotResumes).toHaveProperty('CEC-12');
    const claim = store.claimWork({ projectId: 'cec', kind: 'delivery', id: 'ticket:CEC-12' }, 'active', 'qa')!;
    expect(value.snapshot('cec').pilotResumes).not.toHaveProperty('CEC-12');
    store.finishClaim(claim.id, 'completed');
    expect(value.snapshot('cec').pilotResumes).toHaveProperty('CEC-12');
});

test('health reports the age of each project’s own inventory, including other projects in the same response', () => {
    const offices = office(['brain', 'cec']);
    const first = offices.get('brain').store, second = offices.get('cec').store;
    const observedAt = '2026-11-24T14:10:00Z', now = Date.parse(observedAt) + 60000;
    const github = first.state.github = { status: 'idle', observedAt, error: '', issues: [], runs: [], prs: [] };
    const azure = second.state.azure;
    azure.observedAt = observedAt;
    const read = () => [...offices.entries.values()].map(entry => projectReadiness(entry, [], now).providerAgeMs);
    expect(read()).toEqual([60000, 60000]);
    Object.assign(github, { inventoryOrigin: { project: first.project.id, repository: 'example/former' } });
    azure.inventoryOrigin = { project: second.project.id, repository: second.project.repository };
    expect(read()).toEqual([null, 60000]);
    Object.assign(github, { inventoryOrigin: { project: first.project.id, repository: first.project.repository } });
    azure.inventoryOrigin = { project: second.project.id, repository: 'example/former' };
    expect(read()).toEqual([60000, null]);
});

test.each([false, true])('the first mailbox alert can be checked across snapshots (saved before submit: %s)', async persist => {
    const value = office(['brain']);
    const { store, engine, conversations } = value.get('brain');
    vi.spyOn(engine.agents, 'followup').mockResolvedValue({
        reply: 'The mailbox is unavailable.', handoffProject: '', pickupChange: null, question: '', notifyRoles: [],
        goalChanges: [], slackRequests: [], notes: [], receipts: [],
    });
    let now = Date.parse('2026-11-22T10:00:00Z');
    vi.spyOn(store.clock, 'now').mockImplementation(() => new Date(now));
    const alert = { status: 'blocked', error: 'Mailbox unavailable', lastChecked: new Date(now).toISOString() };
    Object.assign(store.state.intake, alert);
    const topic = { role: 'pm' as const, ticket: '', actionId: 'intake' };
    const revision = () => conversationRecheck(value.snapshot('brain'), topic)?.revision;
    const input = { ...topic, recheck: true, recheckRevision: revision(), id: crypto.randomUUID(), body: 'Check the mailbox again.' };
    expect(input.recheckRevision).toBeDefined();
    expect(store.state.outbox).not.toContainEqual(expect.objectContaining({ id: 'intake' }));
    now += 60_000;
    expect(revision()).toBe(input.recheckRevision);
    store.state.intake.error = 'Different mailbox failure';
    expect(() => conversations.enqueue(input)).toThrow('No check is available');
    Object.assign(store.state.intake, alert);
    if (persist) {
        store.state.outbox = currentOutbox(store);
        expect(revision()).toBe(input.recheckRevision);
        const item = store.state.outbox.find(row => row.id === 'intake')!;
        const savedAt = item.updatedAt;
        item.updatedAt = new Date(now + 1).toISOString();
        expect(() => conversations.enqueue(input)).toThrow('No check is available');
        item.updatedAt = savedAt;
    }
    const saved = conversations.enqueue(input);
    expect(saved.recheckTarget?.kind).toBe('intake');
    expect(conversations.enqueue(input)).toBe(saved);
    await conversations.pump(saved.id);
    expect(saved.status, saved.error).toBe('answered');
    expect(store.state.pendingMail).toMatchObject({ scheduled: false });
});

const job = (id: string, key: string) => ({ id, key, requestedAt: '2026-11-22T10:00:00Z', status: 'queued', stage: 'implement', detail: 'Queued', head: 'a'.repeat(40), worktree: '', branch: '', pr: 0, prUrl: '', steps: [] }) as never;

test('a snapshot computes each project\'s queue once and reports it in both places it appears', () => {
    const value = office();
    value.get('brain').store.state.coordination!.jobs = [job('brain-1', 'GH-1')];
    value.get('cms-field-vocabulary').store.state.coordination!.jobs = [job('cms-1', 'GH-2'), job('cms-2', 'GH-3')];
    const projection = vi.spyOn(value, 'projection');
    const snapshot = value.snapshot('brain') as unknown as { progression: { work: { projectId: string; id: string } }[]; projects: { id: string; queued: number; working: number }[] };
    expect(projection).toHaveBeenCalledTimes(2);
    expect(projection.mock.calls.map(([entry]) => entry.store.project.id)).toEqual(['brain', 'cms-field-vocabulary']);
    projection.mockRestore();
    // Each project's own work, in project order: the queues differ, so a mix-up between projects would show.
    const jobs = (project: string) => snapshot.progression.filter(item => item.work.projectId === project && /^(brain|cms)-\d$/.test(item.work.id)).map(item => item.work.id);
    expect(jobs('brain')).toEqual(['brain-1']);
    expect(jobs('cms-field-vocabulary')).toEqual(['cms-1', 'cms-2']);
    // The same figures as computing them separately, as before.
    expect(snapshot.projects).toEqual(value.summaries());
    expect(snapshot.progression.map(item => `${item.work.projectId}:${item.work.id}`)).toEqual([...value.entries.values()].flatMap(entry => value.projection(entry)).map(item => `${item.work.projectId}:${item.work.id}`));
});

test('project summaries on their own still compute each project\'s queue', () => {
    const value = office(), projection = vi.spyOn(value, 'projection');
    expect(value.summaries().map(project => project.id)).toEqual(['brain', 'cms-field-vocabulary']);
    expect(projection).toHaveBeenCalledTimes(2);
});
