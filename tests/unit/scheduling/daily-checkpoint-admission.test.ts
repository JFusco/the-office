import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import type { OfficeProject } from '../../../src/shared';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { parseProjectPolicy, type ProjectPolicyInput } from '../../../server/office/project-policy-config';
import { persistedProject, policyInputs, PROJECT_POLICY_INPUTS } from '../../../server/office/projects';
import { Coordinator } from '../../../server/scheduling/coordination';
import { Engine } from '../../../server/scheduling/engine';
import { Store } from '../../../server/store/store';

const activated = new Date('2026-12-04T04:59:00Z'); // Thursday at 11:59 p.m. Eastern
const due = new Date('2026-12-04T23:00:00Z'); // Friday at 6 p.m. Eastern
const roots: string[] = [];
const stores = new Set<Store>();

afterEach(() => {
    for (const store of stores) store.close();
    stores.clear();
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
    vi.restoreAllMocks();
});

function fixture(id: string, provider: OfficeProject['provider'], policy?: ProjectPolicyInput) {
    const root = mkdtempSync(join(tmpdir(), 'checkpoint-admission-'));
    roots.push(root);
    const entry = { id, name: id, provider, repo: join(root, 'repo'), repository: id === 'accessibility-standards' ? 'JFusco/accessibility-standards' : `fixture/${id}`, target: 'main',
        ...(provider === 'github' && { githubProject: { owner: 'fixture', number: 1, url: 'https://example.invalid/board' } }),
        ...(policy && { policy: parseProjectPolicy({ id, provider }, policy) }) };
    const inputs = policyInputs([entry]);
    vi.spyOn(PROJECT_POLICY_INPUTS, 'get').mockImplementation(key => inputs.get(key));
    const project = persistedProject(entry);
    const execute = vi.fn(async (bin: string, args: string[]): Promise<string> => { throw Error(`Unexpected command: ${bin} ${args.join(' ')}`); });
    function open() {
        const store = new Store(join(root, 'office.sqlite'), project, root, { now: () => due, monotonic: () => 0 });
        stores.add(store);
        const engine = new Engine(store, undefined, undefined, undefined, undefined, execute);
        const coordinator = new Coordinator(store, engine, execute);
        return { store, engine, coordinator };
    }
    function reopen(store: Store) {
        store.close();
        stores.delete(store);
        return open();
    }
    function saveHandover() {
        mkdirSync(join(root, 'handover'));
        writeFileSync(join(root, 'handover/policies.json'), JSON.stringify([{ id: 'fixture', prompt: 'Synthetic maintenance policy.', memory: '' }]));
    }
    return { open, reopen, saveHandover, execute };
}

async function tickAcrossDates(coordinator: Coordinator) {
    await coordinator.tick(due);
    await coordinator.tick(new Date('2026-12-04T23:01:00Z'));
    await coordinator.tick(new Date('2026-12-07T23:00:00Z'));
}

const checkpointAlerts = (store: Store) => store.state.outbox.filter(action => action.id.startsWith('checkpoint:'));

test.each([
    ['omitted', undefined],
    ['empty', { checkpoint: {} }],
    ['explicit', { handsOff: true, checkpoint: { hour: 10, weekends: true } }],
] as const)('a delivery-only project with an %s calendar keeps polling across due dates', async (kind, policy) => {
    const f = fixture('delivery-only', 'github', policy);
    if (kind === 'explicit') f.saveHandover();
    const { store, coordinator } = f.open();
    const baseline = store.state.revision;
    coordinator.activate(activated);
    await tickAcrossDates(coordinator);

    expect(coordinator.state.requests).toContainEqual(expect.objectContaining({ action: 'poll', status: 'queued' }));
    expect(coordinator.state.checkpoints).toEqual([]);
    expect(coordinator.state.nextDueAt).toBe('');
    expect(store.state.intake.schedule).toBe('No daily checkpoint scheduled');
    expect(store.state.maintenance?.runs ?? []).toEqual([]);
    expect(checkpointAlerts(store)).toEqual([]);
    const events = store.replay(baseline);
    expect(events.filter(event => event.kind === 'checkpoint-queued')).toEqual([]);
    expect(events.find(event => event.kind === 'coordination-enabled')?.message).toBe('The one-minute assignment listener is enabled.');
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['paused', 'disabled'])('reopening a %s delivery-only project clears its stale date and preserves its open checkpoint', async mode => {
    const f = fixture('delivery-only', 'github');
    const initial = f.open();
    initial.coordinator.activate(activated);
    const previous = { id: 'prior', date: '2026-12-02', dueAt: '2026-12-02T22:00:00Z', requestedAt: '2026-12-02T22:00:00Z',
        startedAt: '2026-12-02T22:01:00Z', endedAt: '2026-12-02T22:01:01Z', status: 'blocked' as const, runId: '', detail: 'Original handover evidence is missing.' };
    initial.coordinator.state.checkpoints.push(previous);
    initial.store.state.intake.schedule = 'Daily · 5:00 PM America/New_York · deeper review due Monday';
    initial.coordinator.state.nextDueAt = due.toISOString();
    initial.store.state.paused = mode === 'paused';
    initial.coordinator.state.enabled = mode !== 'disabled';
    initial.store.state.outbox = currentOutbox(initial.store);
    const [priorAlert] = checkpointAlerts(initial.store);
    expect(priorAlert).toMatchObject({ id: 'checkpoint:prior', role: 'pm', status: 'open', detail: previous.detail });
    initial.store.save();
    const baseline = initial.store.state.revision;

    const { store, coordinator } = f.reopen(initial.store);
    expect(store.state.intake.schedule).toBe('No daily checkpoint scheduled');
    expect(coordinator.state.nextDueAt).toBe('');
    expect((coordinator.state.requests ?? []).filter(request => request.action === 'poll')).toEqual([]);
    if (mode === 'paused') store.state.paused = false;
    else coordinator.activate(activated);
    await tickAcrossDates(coordinator);
    expect(coordinator.state.requests).toContainEqual(expect.objectContaining({ action: 'poll', status: 'queued' }));
    store.state.outbox = currentOutbox(store);
    store.save();

    const reopened = f.reopen(store);
    expect(reopened.coordinator.state.checkpoints).toEqual([previous]);
    expect(checkpointAlerts(reopened.store)).toEqual([priorAlert]);
    expect(reopened.store.state.maintenance?.runs ?? []).toEqual([]);
    expect(reopened.store.replay(baseline).filter(event => event.kind === 'checkpoint-queued')).toEqual([]);
    expect(reopened.coordinator.state.nextDueAt).toBe('');
    expect(f.execute).not.toHaveBeenCalled();
});

test.each([
    ['cec', 'azure', undefined, '2026-12-04T14:00', '2026-12-07T14:00', 'mailbox'],
    ['second-azure', 'azure', undefined, '2026-12-04T22:00', '2026-12-05T22:00', 'mailbox'],
    ['second-azure', 'azure', { checkpoint: { hour: 0, weekends: false } }, '2026-12-04T05:00', '2026-12-07T05:00', 'mailbox'],
    ['brain', 'github', undefined, '2026-12-04T22:00', '2026-12-05T22:00', 'brain-maintenance'],
    ['cms-field-vocabulary', 'github', undefined, '2026-12-04T20:00', '2026-12-05T20:00', 'follow-up'],
    ['accessibility-standards', 'github', { checkpoint: { hour: 16 } }, '2026-12-04T21:00', '2026-12-05T21:00', 'source-scan'],
] as const)('%s keeps its due time and dispatches its own handler (%s, %j)', async (id, provider, policy, expectedDue, next, stage) => {
    const f = fixture(id, provider, policy);
    if (stage === 'brain-maintenance' || stage === 'follow-up') f.saveHandover();
    const { store, engine, coordinator } = f.open();
    const mail = vi.spyOn(engine, 'checkMail').mockResolvedValue(undefined);
    coordinator.activate(activated);
    await coordinator.tick(due);
    expect(coordinator.state.checkpoints).toHaveLength(1);
    const [row] = coordinator.state.checkpoints;
    expect(row).toMatchObject({ date: '2026-12-04', dueAt: expectedDue + ':00.000Z', status: 'queued' });
    expect(coordinator.state.nextDueAt).toBe(next + ':00.000Z');
    await coordinator.pump({ kind: 'checkpoint', id: row.id });
    if (stage === 'mailbox') {
        expect(mail).toHaveBeenCalledExactlyOnceWith(false);
        expect(row.status).toBe('completed');
        expect(store.state.maintenance?.runs ?? []).toEqual([]);
    } else {
        expect(mail).not.toHaveBeenCalled();
        expect(row.runId).toBeTruthy();
        expect(store.state.maintenance?.runs).toEqual([expect.objectContaining({ id: row.runId, checkpointId: row.id, stage, status: 'queued' })]);
    }
    expect(f.execute).not.toHaveBeenCalled();
});

test('CMS admission still blocks at the missing handover guard before creating a run', async () => {
    const f = fixture('cms-field-vocabulary', 'github');
    const { store, coordinator } = f.open();
    coordinator.activate(activated);
    await coordinator.tick(due);
    const [row] = coordinator.state.checkpoints;
    await coordinator.pump({ kind: 'checkpoint', id: row.id });
    expect(row).toMatchObject({ status: 'blocked', runId: '', detail: expect.stringContaining('Project handover policies have not been saved') });
    expect(store.state.maintenance?.runs ?? []).toEqual([]);
    expect(f.execute).not.toHaveBeenCalled();
});
