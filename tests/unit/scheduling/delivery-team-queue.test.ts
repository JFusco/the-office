import { officeTime } from '../../../src/contracts/office-time';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { writerRecoveryView } from '../../../server/delivery/attempts/writer-recovery-view';
import { majorReservation } from '../../../server/delivery/intake/dependency-bots/major-reservation';
import { wikiWriterWait } from '../../../server/delivery/recovery/wiki-base/ownership';
import { githubFollowupPrompt } from '../../../server/github/github-context';
import { knowledgePromptStore } from '../../../server/knowledge/office-state-view';
import { markAwaitingRepair } from '../incidents/repair/mark-fixture';
import { apiRoute } from '../../../server/office/http/api-routes';
import { snapshotText } from '../../../server/office/http/snapshot-text';
import { HOLDS, LOCAL_BINDINGS } from '../../../server/office/config';
import { officeCapacity, projectById } from '../../../server/office/projects';
import { Offices } from '../../../server/scheduling/offices';
import { inventoryStartupWait, STARTUP_WAIT_REASON } from '../../../server/scheduling/inventory-startup-wait';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { ScheduledWork } from '../../../server/scheduling/scheduler';
import type { Store } from '../../../server/store/store';
import { QuotaObservations } from '../../../server/workers/quota/observations';
import { QuotaRouting } from '../../../server/workers/quota/routing';
import { SessionBridge } from '../../../server/workers/session-bridge';
import type { DependabotAdoption, HumanAction, TicketJob, WorkTime } from '../../../src/shared';
import { outboxSummary } from '../../../src/conversations/outbox-summary';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { deliveryChanges, ticketUpdates } from '../../../src/work/TeamUpdates';
import { ticketProgress } from '../../../src/work/timeline/ticket-progress';
import { refusedWriter } from '../delivery/attempts/quota/refused-writer';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';

const bindings = LOCAL_BINDINGS.delivery;
afterEach(() => { LOCAL_BINDINGS.delivery = bindings; vi.restoreAllMocks(); vi.useRealTimers(); cleanupFakes(); });

function officeFor(f: Pick<ReturnType<typeof fakeGitHub>, 'store' | 'engine'>, other?: Pick<typeof f, 'store' | 'engine'>) {
    const office = Object.create(Offices.prototype) as Offices;
    office.capacity = officeCapacity(1);
    office.snapshotSequence = 0;
    office.control = { summaries: () => [], knowledge: () => undefined } as never;
    office.preferences = { read: () => ({}) } as never;
    office.entries = new Map((other ? [f, other] : [f]).map(({ store, engine }) =>
        [store.project.id, { store, engine, conversations: new Conversations(store, engine, store.dataRoot) }]));
    office.sessions = new SessionBridge(() => [...office.entries.values()].map(entry => entry.store));
    for (const entry of office.entries.values()) office.bindWriterOutbox(entry);
    return office;
}

async function readRoute(office: Offices, store: Store, path: '/api/messages' | '/api/office'): Promise<Response> {
    const url = new URL(path, 'http://localhost');
    return (await apiRoute(new Request(url), url, {
        offices: office, project: store.project.id, ...office.get(store.project.id),
        snapshotText: (project: string) => snapshotText(store, () => office.snapshot(project), 'a request'),
    } as never))!;
}

async function messages(office: Offices, store: Store): Promise<HumanAction[]> {
    return (await (await readRoute(office, store, '/api/messages')).json()).outbox;
}

const actionFor = (items: HumanAction[], job: TicketJob) => items.find(item => item.id === 'ticket-job:' + job.id);
const setTime = (now: Date) => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(now); };

test('unbounded ownership and startup inventory waits count the delivery only once when runnable', () => {
    const f = fakeGitHub(), { store } = f, office = officeFor(f);
    const job = f.candidate({ stage: 'update-base', status: 'queued',
        baseRefreshResume: { wikiBase: {} } as NonNullable<TicketJob['baseRefreshResume']>,
        stoppedCard: { id: 'released', phase: 'released' } as NonNullable<TicketJob['stoppedCard']> });
    const item = { store, work: { kind: 'delivery', id: job.id, projectId: store.project.id }, stage: job.stage,
        eligibility: wikiWriterWait(store, job, undefined)!, rank: 1, enqueuedAt: job.requestedAt,
        execute: async () => {}, identity: () => job.id } satisfies ScheduledWork;
    const projection = vi.spyOn(office, 'projection').mockReturnValue([item]);
    const read = () => office.snapshot(store.project.id);
    const queue = () => read().teamQueue!.find(row => row.job.id === job.id)!.progress;
    expect(queue()).toMatchObject({ state: 'waiting', next: 'The issue and PR both require fresh, clear ownership' });
    expect(read().projects[0]).toMatchObject({ working: 0, queued: 0 });
    const runnable = { state: 'runnable', reason: 'Ready for scheduler claim', owner: 'Office', nextCheckAt: null } as const;
    projection.mockReturnValue([{ ...item, eligibility: runnable }]);
    expect(queue()).toMatchObject({ state: 'queued' });
    expect(read().projects[0]).toMatchObject({ working: 0, queued: 1 });

    job.stage = 'prepare-pr';
    job.status = 'blocked';
    job.stop = { kind: 'unclassified', at: job.requestedAt };
    delete job.baseRefreshResume;
    delete job.stoppedCard;
    const savedResult = enqueueRequest(store, 'reconcile-preparation', job.key);
    const recoveryItem: ScheduledWork = { ...item, work: { ...item.work, kind: 'reconciliation', id: savedResult.id },
        stage: savedResult.action, eligibility: runnable };
    projection.mockReturnValue([recoveryItem]);
    expect(queue()).toMatchObject({ state: 'queued', request: savedResult.id });
    expect(ticketUpdates(read()).find(row => row.key === job.key)?.next).toContain('Await worker acceptance.');
    expect(read().projects[0]).toMatchObject({ working: 0, queued: 1 });

    const blocked = { state: 'blocked', cause: 'needs-decision', owner: 'You',
        reason: 'Confirm the original preparation result.', nextCheckAt: null } as const;
    projection.mockReturnValue([{ ...recoveryItem, eligibility: blocked }]);
    const decision = { state: 'blocked', request: savedResult.id, decision: true, owner: blocked.owner,
        next: blocked.reason, phase: expect.stringMatching(/^Needs your decision/) };
    expect(queue()).toMatchObject(decision);
    const snapshot = read();
    const before = { ...snapshot, coordination: { ...snapshot.coordination!, jobs: [{ ...job, status: 'working' as const }] } };
    expect(ticketUpdates(snapshot).find(row => row.key === job.key)?.next).toBe('Next: You · ' + blocked.reason);
    expect(deliveryChanges(before, snapshot)).toEqual([expect.stringContaining('Next: You · ' + blocked.reason)]);
    expect(actionFor(snapshot.outbox, job)).toMatchObject({ status: 'open', delivery: decision });
    expect(pmQueueItems(snapshot).find(row => row.id === 'delivery:' + job.id)).toMatchObject({ group: 'stopped', next: blocked.reason });
    expect(snapshot.projects[0]).toMatchObject({ working: 0, queued: 0 });

    savedResult.status = 'blocked';
    const original = { id: 'original-preparation', requestId: job.id, ticket: job.key, stage: 'github-prepare-pr', status: 'completed' } as WorkTime;
    store.state.workLog = [original];
    const recovery = enqueueRequest(store, 'reconcile-preparation', job.key, original.id);
    recoveryItem.work.id = recovery.id;
    const inventory = { firstCompleteAt: '' };
    projection.mockReturnValue([{ ...recoveryItem, eligibility: inventoryStartupWait(store, recovery, inventory)! }]);
    expect(queue()).toMatchObject({ state: 'waiting', request: recovery.id, next: STARTUP_WAIT_REASON });
    expect(ticketUpdates(read()).find(row => row.key === job.key)?.next).toContain(STARTUP_WAIT_REASON);
    expect(read().projects[0]).toMatchObject({ working: 0, queued: 0 });
    projection.mockReturnValue([recoveryItem, { ...item, stage: job.stage, eligibility: runnable }]);
    expect(queue()).toMatchObject({ state: 'queued', request: recovery.id });
    expect(read().projects[0]).toMatchObject({ working: 0, queued: 1 });
    expect(f.state.calls).toEqual([]);
});

test('an adopted upgrade hold is still a separate decision while delivery waits on a prerequisite', () => {
    const f = fakeGitHub(), { store, engine } = f, office = officeFor(f);
    const pr = 3, url = 'https://github.com/' + store.project.repository + '/pull/' + pr;
    const job = f.candidate({ status: 'blocked', stage: 'validate', pr, existingPR: true, prUrl: url,
        branch: 'renovate/office-major-example', stop: { kind: 'unclassified', at: store.clock.now().toISOString() } });
    const record: DependabotAdoption = { id: 'adoption', bot: 'pin-courier', majorBranch: job.branch, status: 'adopted',
        pr, issue: 5, title: '', url, detail: '', at: job.stop!.at };
    store.state.coordination!.adoptions = [record];
    const observedAt = new Date(Date.parse(record.at) + 500).toISOString();
    record.reservationObservation = { ...majorReservation(store.state, record)!.evidence, at: observedAt,
        pull: 'open', reason: 'wait', detail: 'The pull request is still open.', next: 'Check the next poll.' };
    const item = { store, work: { kind: 'delivery', id: job.id, projectId: store.project.id }, stage: job.stage,
        eligibility: { state: 'waiting', cause: 'dependency', owner: 'Morgan', reason: 'Waiting for its prerequisite', nextCheckAt: null },
        rank: 1, enqueuedAt: job.requestedAt, execute: async () => {}, identity: () => job.id } satisfies ScheduledWork;
    vi.spyOn(office, 'projection').mockReturnValue([item]);
    const hold = 'GH-' + pr;
    const before = HOLDS[hold];
    try {
        HOLDS[hold] = 'Synthetic PR hold';
        const read = () => office.snapshot(store.project.id);
        const snapshot = read();
        const decision = snapshot.outbox.find(row => row.id === 'major-reservation:3')!;
        const waiting = actionFor(snapshot.outbox, job)!;
        expect(decision).toMatchObject({ status: 'open', updatedAt: observedAt,
            detail: expect.stringContaining('A project hold applies.'), nextAction: 'The project owner must lift the hold first.' });
        expect(waiting).toMatchObject({ status: 'watching', delivery: { state: 'waiting' } });
        expect(outboxSummary(snapshot).count).toBe(1);
        expect(snapshot.projects[0].needsYou).toBe(1);
        setTime(new Date(Date.parse(record.at) + 1000));
        expect(read().outbox.find(row => row.id === decision.id)).toEqual(decision);
        const chat = new Conversations(store, engine, f.root);
        const reply = { id: crypto.randomUUID(), actionId: decision.id, ticket: decision.ticket, role: 'pm', body: 'What is holding the PR?' };
        expect(chat.enqueue(reply)).toMatchObject({ actionId: decision.id, status: 'queued' });
        expect(() => chat.enqueue({ ...reply, id: crypto.randomUUID(), actionId: waiting.id, deliveryVisit: waiting.delivery!.visit }))
            .toThrow('The Office is tracking');
        delete HOLDS[hold];
        const cleared = read();
        expect(cleared.outbox.some(row => row.id === decision.id && row.status === 'open')).toBe(false);
        expect(cleared.projects[0].needsYou).toBe(0);
        expect(f.state.calls).toEqual([]);
    } finally {
        if (before === undefined) delete HOLDS[hold];
        else HOLDS[hold] = before;
    }
});

test('the served wait comes from the exact scheduled decision without creating a reply target', async () => {
    const now = new Date('2026-12-02T03:00:00Z');
    setTime(now);
    const f = fakeGitHub(70), other = fakeGitHub(70), db = new DatabaseSync(':memory:');
    Object.assign(other.store.project, projectById('brain'));
    const job = f.candidate({ stage: 'implement', status: 'queued', pr: 0, detail: 'Original queue context' });
    other.store.state.coordination!.jobs = [{ ...structuredClone(job), detail: 'Other project queue context' }];
    const office = officeFor(f, other);
    const observation = { worker: crypto.randomUUID(), account: 'a'.repeat(64), project: 'origin', replaySafe: true,
        at: now.toISOString(), until: '2026-12-03T03:00:00.000Z', window: 'seven_day' as const, basis: 'provider' as const };
    const ledger = new QuotaObservations(db);
    ledger.record(observation);
    let account = observation.account;
    const routing = new QuotaRouting(ledger, async () => ({ key: account, projects: '/fixture' }));
    f.engine.agents.quota = routing;
    LOCAL_BINDINGS.delivery = undefined;
    try {
        await routing.account(f.delivery.execute, '', now);
        const before = structuredClone(f.store.state);
        const snap = () => office.snapshot(f.store.project.id);
        const snapshot = snap(), row = pmQueueItems(snapshot).find(item => item.project === f.store.project.id && item.key === job.key)!;
        const checkAt = '2026-12-02T03:00:30.000Z';
        expect(snapshot.progression.find(item => item.work.id === job.id && item.work.projectId === f.store.project.id)?.eligibility.nextCheckAt).toBe(checkAt);
        expect(row).toMatchObject({ group: 'waiting', phase: 'Queued · waiting for an eligible writer' });
        expect(ticketProgress(snapshot, row.project, row.key, row)).toMatchObject({ owner: 'Alex', next: expect.stringContaining(officeTime(checkAt, 'second')) });
        expect(pmQueueItems(snapshot).find(item => item.project === other.store.project.id)?.writerRecovery).toBeUndefined();
        const item = actionFor(snapshot.outbox, job);
        expect(item).toMatchObject({ status: 'watching', nextAction: expect.stringContaining(officeTime(checkAt, 'second')) });
        expect(actionFor(currentOutbox(f.store), job)).toBeUndefined();
        expect(item).toEqual(actionFor(await messages(office, f.store), job));
        expect(actionFor(await messages(office, other.store), job)).toBeUndefined();
        expect(snapshot.projects.find(project => project.id === f.store.project.id)?.needsYou).toBe(0);
        expect(() => office.get(f.store.project.id).conversations.enqueue({
            id: crypto.randomUUID(), ticket: job.key, actionId: item!.id, role: 'pm', body: 'Please retry',
        })).toThrow('The Office is tracking this item. Refresh the outbox before replying.');
        expect(f.store.state).toEqual(before);
        expect(f.state.calls).toEqual([]);

        // A prior scheduled check is retained as history when current eligibility changes.
        job.accountQuotaWait = { worker: observation.worker, stage: job.stage, until: observation.until, detail: 'Saved wait' };
        const noWait = async () => {
            expect(actionFor(snap().outbox, job)).toBeUndefined();
            expect(actionFor(await messages(office, f.store), job)).toBeUndefined();
            expect(pmQueueItems(snap()).find(r => r.project === f.store.project.id)?.writerRecovery).toBeUndefined();
        };
        account = 'b'.repeat(64);
        await routing.account(f.delivery.execute, '', now);
        await noWait();
        f.engine.agents.quota = new QuotaRouting(ledger);
        await noWait();
        account = observation.account;
        await routing.account(f.delivery.execute, '', now);
        f.engine.agents.quota = routing;
        LOCAL_BINDINGS.delivery = { quotaRoutes: [{ role: 'developer', provider: 'codex', stage: 'implement', model: 'gpt-6-astra', effort: 'high' }] };
        await noWait();
        expect(job.accountQuotaWait.detail).toBe('Saved wait');
        LOCAL_BINDINGS.delivery = undefined;
        const target = { projectId: f.store.project.id, kind: 'issue' as const, id: '999' };
        job.prerequisites = [{ target, condition: 'issue-closed', observedAt: now.toISOString(), evidence: 'Fixture prerequisite' }];
        await noWait();
        f.store.state.coordination!.dependencyObservations = [{
            target, condition: 'issue-closed', exists: true, complete: true, observedAt: now.toISOString(), version: 'verified', error: '',
        }];
        expect(pmQueueItems(snap()).find(r => r.project === f.store.project.id)).toMatchObject({
            waitingOnPrerequisite: false, writerRecovery: { queuedWait: true },
        });
        expect(actionFor(await messages(office, f.store), job)?.status).toBe('watching');

        const { requestedAt: _missing, ...historical } = { ...job, id: 'historical-stop', status: 'blocked', detail: 'Existing historical action' } as TicketJob;
        f.store.state.coordination!.jobs!.push(historical as TicketJob);
        f.store.emit('fixture-stop', historical.detail, 'pm', historical.key);
        const actions = await messages(office, f.store);
        expect(actionFor(actions, job)).toBeUndefined();
        expect(actionFor(actions, historical as TicketJob)).toEqual(actionFor(f.store.state.outbox, historical as TicketJob));
        expect(actionFor(actions, historical as TicketJob)?.status).toBe('open');
        expect(pmQueueItems(snap()).find(row => row.project === f.store.project.id && row.key === job.key)?.id).toBe('delivery:' + job.id);
    } finally { db.close(); }
});

test('both surfaces report the original expired stop until a claim, repair hold or a newer verdict takes precedence', async () => {
    const { f, job, work } = refusedWriter();
    const now = new Date(Date.parse(work.endedAt) + 6 * 3600000 + 1);
    setTime(now);
    job.writerRestartReadError = 'Issue ownership evidence is incomplete';
    const office = officeFor(f), project = f.store.project.id;
    const row = () => pmQueueItems(office.snapshot(project)).find(row => row.key === job.key)!;
    const expired = row();
    expect(expired).toMatchObject({ group: 'stopped', phase: 'Stopped · ordinary restart window expired' });
    expect(expired.detail).toContain('Original writer refused');
    expect(expired.detail).toContain('Issue ownership evidence is incomplete');
    expect(expired.detail).toContain('Restarts recorded for this stage and accepted head: 0. Ordinary limit: 3.');
    const item = actionFor(await messages(office, f.store), job)!;
    expect(item).toEqual(actionFor(office.snapshot(project).outbox, job));
    expect(item).toMatchObject({ status: 'open', nextAction: expect.stringContaining('The operator decides any separate recovery.') });

    const claim = f.store.claimWork({ projectId: project, kind: 'delivery', id: job.id }, 'fixture stop', 'update-base', 'delivery')!;
    // A claim for a different stage has no authority to mark this writer as working.
    expect(row()).toMatchObject({ group: 'stopped', phase: expired.phase });
    expect(actionFor(await messages(office, f.store), job)?.nextAction).toBe(item.nextAction);
    f.store.finishClaim(claim.id, 'interrupted');
    markAwaitingRepair(f.store.state, project, { kind: 'delivery', id: job.id }, job.stage, { since: now.toISOString(), progressAt: now.toISOString() });
    expect(row().writerRecovery).toBeUndefined();
    expect(actionFor(await messages(office, f.store), job)?.status).not.toBe('open');
    f.store.state.coordination!.repairWaits = {};
    f.store.state.workLog!.push({ ...work, id: crypto.randomUUID(), executionStatus: 'completed', status: 'blocked' } as WorkTime);
    job.detail = 'The latest writer returned a blocking verdict';
    f.store.save();
    const reopened = f.reopen(), read = officeFor(reopened);
    expect(pmQueueItems(read.snapshot(project)).find(row => row.key === job.key)?.detail).toContain(job.detail);
    const latest = actionFor(await messages(read, reopened.store), job);
    expect(latest?.detail).toBe(job.detail);
    expect(latest?.nextAction).toBeUndefined();
    expect(read.get(project).conversations.enqueue({
        id: crypto.randomUUID(), ticket: job.key, actionId: latest!.id, role: 'pm', body: 'Read the existing verdict', deliveryVisit: latest?.delivery?.visit,
    }).status).toBe('queued');
    expect(f.state.calls).toEqual([]);
});

test('a reload keeps ordinary actions for an unidentified worker and an undated historical job', async () => {
    const { f, job, work } = refusedWriter();
    setTime(new Date(work.endedAt));
    Reflect.deleteProperty(work, 'id');
    const historical = { ...job, id: 'undated-job', key: 'GH-6', detail: 'Unrelated historical stop' };
    Reflect.deleteProperty(historical, 'requestedAt');
    Reflect.deleteProperty(historical, 'updatedAt');
    f.store.state.coordination!.jobs!.push(historical);
    f.store.save();
    const reopened = f.reopen(), office = officeFor(reopened), { store } = reopened;
    const response = await readRoute(office, store, '/api/office');
    expect(response.status).toBe(200);
    const snapshot = await response.json();
    const queue = pmQueueItems(snapshot);
    expect(queue.find(row => row.key === job.key)).toMatchObject({ detail: expect.stringContaining(job.detail) });
    expect(queue.find(row => row.key === job.key)?.writerRecovery).toBeUndefined();
    expect(queue.find(row => row.key === historical.key)?.detail).toContain(historical.detail);
    const outbox = await messages(office, store);
    for (const savedJob of [job, historical]) {
        expect(actionFor(outbox, savedJob)).toMatchObject({ status: 'open', detail: savedJob.detail });
        expect(actionFor(outbox, savedJob)?.nextAction).toBeUndefined();
        expect(actionFor(snapshot.outbox, savedJob)).toEqual(actionFor(outbox, savedJob));
    }
    expect(f.state.calls).toEqual([]);
});

test('messages and serialized snapshots redact live writer diagnostics', async () => {
    const { f, job, work } = refusedWriter(), office = officeFor(f);
    const credential = 'ghp_fixtureWriterDiagnostic1234567890';
    job.writerRestartReadError = 'Ownership read failed with ' + credential;
    job.writerRestartDeclined = { workId: work.id, at: work.endedAt, reason: 'Candidate proof missing near ' + credential };
    for (const path of ['/api/messages', '/api/office'] as const) {
        const response = await readRoute(office, f.store, path);
        expect(response.status).toBe(200);
        const text = await response.text();
        expect(text).not.toContain(credential);
        const detail = actionFor(JSON.parse(text).outbox, job)?.detail;
        expect(detail).toContain('Ownership read failed with [redacted]');
        expect(detail).toContain('Candidate proof missing near [redacted]');
    }
    expect(job.writerRestartReadError).toContain(credential);
    expect(job.writerRestartDeclined.reason).toContain(credential);
    expect(f.state.calls).toEqual([]);
});

test('permanent permission stops retain their dispositions', async () => {
    const { f, job, work } = refusedWriter(), office = officeFor(f), { store } = f;
    setTime(new Date(work.endedAt));
    const failure = work.failure!;
    const assertOriginal = async () => {
        const row = pmQueueItems(office.snapshot(store.project.id)).find(row => row.key === job.key);
        expect(row?.writerRecovery).toBeUndefined();
        expect(row?.detail).toContain(job.detail);
        const action = actionFor(await messages(office, store), job);
        expect(action?.detail).toBe(job.detail);
        expect(action?.nextAction).toBeUndefined();
    };
    work.failure = { ...failure, category: 'permission' };
    job.detail = 'Permission to write the candidate was denied';
    await assertOriginal();
    expect(f.state.calls).toEqual([]);
});

test('a cross-project prerequisite wins until scheduler read-back verifies it complete', async () => {
    const { f, job, work } = refusedWriter(), { store } = f;
    const other = fakeGitHub(999);
    Object.assign(other.store.project, projectById('brain'));
    const office = officeFor(f, other), project = store.project.id;
    const now = new Date(Date.parse(work.endedAt) + 6 * 3600000 + 1);
    setTime(now);
    const target = { projectId: other.store.project.id, kind: 'issue' as const, id: '999' };
    const observed = { target, condition: 'issue-closed' as const, observedAt: now.toISOString(), complete: false, exists: true, version: '1', error: '' };
    job.prerequisites = [{ target, condition: observed.condition, observedAt: observed.observedAt, evidence: 'Fixture prerequisite' }];
    other.store.state.coordination!.dependencyObservations = [observed];
    const row = () => pmQueueItems(office.snapshot(project)).find(row => row.key === job.key);
    expect(row()).toMatchObject({ group: 'waiting', waitingOnPrerequisite: true });
    expect(row()?.writerRecovery).toBeUndefined();
    expect(actionFor(await messages(office, store), job)).toMatchObject({
        status: 'watching', delivery: { state: 'waiting', next: row()?.next },
    });
    observed.complete = true;
    expect(writerRecoveryView(store, job, now)).toBeUndefined();
    expect(row()).toMatchObject({ group: 'stopped', waitingOnPrerequisite: false, phase: 'Stopped · ordinary restart window expired' });
    expect(actionFor(await messages(office, store), job)?.title).toContain('ordinary restart window expired');
    expect(f.state.calls).toEqual([]);
    expect(other.state.calls).toEqual([]);
});

test('a reloaded quota stop shows the configured fallback and gives Morgan the exact current action', async () => {
    const { f, job, work } = refusedWriter();
    LOCAL_BINDINGS.delivery = undefined;
    const deadline = new Date(Date.parse(work.endedAt) + 6 * 3600000);
    setTime(new Date(deadline.getTime() + 1));
    job.writerRestartReadError = 'Issue ownership evidence is incomplete';
    f.store.emit('fixture-stop', job.detail, 'pm', job.key);
    f.store.save();
    const reopened = f.reopen(), office = officeFor(reopened), { store } = reopened;
    const project = store.project.id, row = () => pmQueueItems(office.snapshot(project)).find(row => row.key === job.key);
    expect(row()?.detail).toContain('No quota fallback is configured');
    expect(actionFor(await messages(office, store), job)?.detail).toContain('No quota fallback is configured');
    LOCAL_BINDINGS.delivery = { quotaRoutes: [{ role: 'developer', provider: 'codex', stage: 'implement', model: 'gpt-6-astra', effort: 'high' }] };
    const item = actionFor(await messages(office, store), job)!;
    for (const view of [row()?.writerRecovery, { detail: item.detail, next: item.nextAction }]) {
        expect(view?.detail).toContain('Configured quota fallback: codex gpt-6-astra (high).');
        expect(view?.detail).toContain('The active account and route authorization still need read-back.');
        expect(view?.detail).toContain('The ordinary restart window expired at ' + officeTime(deadline, 'second'));
        expect(view?.detail).toContain('Original writer refused');
        expect(view?.detail).toContain('Issue ownership evidence is incomplete');
        expect(view?.next).toContain('Morgan reads back');
    }
    const reply = office.get(project).conversations.enqueue({
        id: crypto.randomUUID(), ticket: job.key, actionId: item.id, role: 'pm', body: 'What can be done about the stop?', deliveryVisit: item.delivery?.visit,
    });
    expect(actionFor(store.state.outbox, job)?.nextAction).toBeUndefined();
    const prompt = githubFollowupPrompt(knowledgePromptStore(store), 'pm', reply, '');
    const context = JSON.parse(prompt.split('\n').find(line => line.startsWith('CONTEXT: '))!.slice('CONTEXT: '.length));
    expect(context.outboxAction).toMatchObject({ id: item.id, ticket: job.key, detail: item.detail, nextAction: item.nextAction });
    expect(context.outboxAction.nextAction).toContain('The operator decides any separate recovery.');
    expect(actionFor(store.state.outbox, job)?.nextAction).toBeUndefined();
    expect(f.state.calls).toEqual([]);
});

test('Morgan’s GitHub follow-up and the messages route read the same competing writer ownership', async () => {
    const { f, job, work } = refusedWriter(), { store } = f;
    delete work.quotaRefusal;
    const now = new Date(Date.parse(work.endedAt) + 60000);
    setTime(now);
    const office = officeFor(f);
    office.sessions.current = {
        observedAt: now.toISOString(), expiresAt: new Date(now.getTime() + 45000).toISOString(),
        complete: true, sources: [],
        sessions: [{
            id: 'competing-writer', provider: 'codex', project: store.project.id,
            cwd: store.project.repo, title: job.key, ticket: job.key, branch: '', status: 'active', source: 'fixture',
        }],
    };
    const refresh = vi.spyOn(office.sessions, 'refresh').mockRejectedValue(new Error('Unexpected session refresh'));
    const run = vi.spyOn(f.engine.agents, 'run').mockResolvedValue({});
    const served = actionFor(await messages(office, store), job);
    const reply = office.get(store.project.id).conversations.enqueue({
        id: crypto.randomUUID(), ticket: job.key, actionId: 'ticket-job:' + job.id, role: 'pm',
        body: 'What can be done about the stop?', deliveryVisit: served?.delivery?.visit,
    });
    const before = structuredClone(store.state);
    expect(served).toMatchObject({
        title: expect.stringContaining('ordinary restart window open'),
        detail: expect.stringContaining('The current session inventory shows a competing owner.'),
        nextAction: expect.stringContaining('Morgan reads back the original job’s ownership, candidate and Effects.'),
    });

    await f.engine.agents.followup('pm', reply);
    expect(run).toHaveBeenCalledTimes(1);
    const [role, prompt, , options] = run.mock.calls[0];
    expect(role).toBe('pm');
    expect(options).toMatchObject({ readOnly: true, stage: 'conversation-readback' });
    const action = (prompt: string) => JSON.parse(prompt.split('\n').find(line => line.startsWith('CONTEXT: '))!.slice('CONTEXT: '.length)).outboxAction;
    expect(action(prompt)).toEqual(served);
    expect(action(githubFollowupPrompt(knowledgePromptStore(store), 'pm', reply, ''))).toMatchObject({
        detail: expect.stringContaining('Current session and issue ownership are unverified.'),
        nextAction: served?.nextAction,
    });
    expect(refresh).not.toHaveBeenCalled();
    expect(store.state).toEqual(before);
    expect(f.state.calls).toEqual([]);
});
