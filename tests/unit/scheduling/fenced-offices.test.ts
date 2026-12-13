import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { ControlStore } from '../../../server/store/control-store';
import { QuotaRouting } from '../../../server/workers/quota/routing';
import { repair } from '../knowledge/sharing/fixture';
import * as sharing from '../../../server/knowledge/sharing/reconcile';
import { observeWikiRepair } from '../../../server/knowledge/sharing/wiki-observation';
import { learningLesson } from '../knowledge/knowledge-fixture';
import { Offices } from '../../../server/scheduling/offices';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { Conversations } from '../../../server/conversations/conversations';
import { Coordinator } from '../../../server/scheduling/coordination';
import { SessionBridge } from '../../../server/workers/session-bridge';
import { officeCapacity, projectById } from '../../../server/office/projects';
import { enqueueRequest } from '../../../server/scheduling/requests';
import { DeploymentFence } from '../../../server/office/deployment-fence';
import { InFlightOperations } from '../../../server/office/in-flight-operations';
import { admissionCursor } from '../../../server/store/admission-journal';
import { storeTimings } from '../../../server/store/store-timings';
import { retainStoppingClaim } from '../../../server/scheduling/stopping-claims';
import { initializeLanes } from '../../fixtures/scheduler';

const TOKEN = 'deploy-token-0123456789';
const stores: Store[] = [], roots: string[] = [], dbs: DatabaseSync[] = [];
afterEach(() => { vi.restoreAllMocks(); stores.splice(0).forEach(s => s.close()); dbs.splice(0).forEach(db => db.close()); roots.splice(0).forEach(r => rmSync(r, { recursive: true, force: true })); });
function offices() {
    const office = Object.create(Offices.prototype) as Offices;
    office.capacity = officeCapacity(1);
    initializeLanes(office);
    office.entries = new Map();
    office.sessions = new SessionBridge(() => [...office.entries.values()].map(e => e.store));
    const db = new DatabaseSync(':memory:'); dbs.push(db);
    office.fence = new DeploymentFence(db);
    for (const id of ['cec', 'cms-field-vocabulary']) {
        const root = mkdtempSync(resolve(tmpdir(), 'office-fenced-')); roots.push(root);
        const s = new Store(':memory:', projectById(id), root); stores.push(s);
        const engine = new Engine(s, office.capacity);
        office.entries.set(id, { store: s, engine, conversations: new Conversations(s, engine, s.dataRoot), coordinator: new Coordinator(s, engine) });
    }
    return office;
}
function ticket(s: Store, key = 'CEC-999') {
    const t = { key, summary: 'Synthetic fence fixture', type: 'Bug', status: 'To Do', statusId: '10000', assignee: 'office-account', subtask: false, boardMember: true, url: '', updated: '', stage: 'mailbox' as const, activity: 'waiting' as const, blocker: '', runId: '', attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [], evidence: [], pilot: false, observedAt: '' };
    s.state.tickets.push(t);
    return t;
}
const cursors = (office: Offices) => [...office.entries.values()].map(e => admissionCursor(e.store.db));
const claimRows = (office: Offices) => [...office.entries.values()].reduce((n, e) => n + Number((e.store.db.prepare('SELECT COUNT(*) AS n FROM work_claims').get() as { n: number }).n), 0);

test('a fenced office claims nothing and admits nothing across repeated pumps and ticks', async () => {
    const office = offices(), cec = office.get('cec');
    ticket(cec.store);
    let observed = 0, delivered = 0;
    cec.engine.observe = async () => { observed++; return undefined; };
    cec.engine.startPilot = async () => { delivered++; };
    // Work queued before the deployment took the fence stays queued, unclaimed.
    const refresh = enqueueRequest(cec.store, 'refresh');
    const pilot = cec.engine.requestDelivery('CEC-999', 'start-pilot');
    office.fence.acquire(TOKEN, 'release x');
    const before = cursors(office);
    const coordinatorTick = vi.spyOn(Coordinator.prototype, 'tick');
    for (let i = 0; i < 5; i++) { await office.pump(); await office.tick(); }
    expect(claimRows(office)).toBe(0);
    expect(cursors(office)).toEqual(before);
    expect([observed, delivered]).toEqual([0, 0]);
    expect([refresh.status, pilot.status]).toEqual(['queued', 'queued']);
    expect(coordinatorTick).not.toHaveBeenCalled();
});

test('releasing the fence lets the queued work run, once', async () => {
    const office = offices(), cec = office.get('cec');
    let observed = 0;
    cec.engine.observe = async () => { observed++; return undefined; };
    office.fence.acquire(TOKEN, 'release x');
    const refresh = enqueueRequest(cec.store, 'refresh');
    await office.pump();
    expect(observed).toBe(0);
    office.fence.release(TOKEN);
    await office.pump();
    await office.pump();
    expect(observed).toBe(1);
    expect(refresh.status).toBe('completed');
});

test('a stopping worker is still settled while fenced, so owned work drains', async () => {
    const office = offices(), cms = office.get('cms-field-vocabulary'), store = cms.store;
    office.stepTimings = storeTimings();
    const claim = store.claimWork({ projectId: store.project.id, kind: 'issue', id: 'GH-1' }, 'owner', 'implement')!;
    store.state.workLog = [{ id: 'w1', role: 'developer', stage: 'implement', ticket: 'GH-1', status: 'stopping', processId: 2 ** 22 + 12345, claimId: claim.id, startedAt: new Date().toISOString(), elapsedMs: 0 } as any];
    vi.spyOn(process, 'kill').mockImplementation(() => { throw Object.assign(new Error('gone'), { code: 'ESRCH' }); });
    office.fence.acquire(TOKEN, 'release x');
    await office.pump();
    expect(store.state.workLog![0].status).toBe('interrupted');
    expect(store.activeClaims()).toEqual([]);
    await office.tick();
    const { timings } = office.stepTimings.report();
    expect(timings['pump: stopping workers'].calls).toBe(2);
    expect(timings['pump: fence'].calls).toBe(1);
    expect(timings['tick: fence'].calls).toBe(1);
    expect(timings['tick: daily CTO collect']).toBeUndefined();
});

test('fixtures without a fence object stay unfenced', () => {
    const office = offices();
    (office as { fence?: DeploymentFence }).fence = undefined;
    expect(office.fenced()).toBe(false);
});

test('a tick that began before the fence was taken is counted in flight until it ends', async () => {
    const office = offices();
    office.operations = new InFlightOperations();
    office.dailyCTO = { pending: () => undefined, collect: () => undefined } as any;
    let release!: () => void;
    office.sessions.refresh = () => new Promise<void>(done => { release = done; }) as any;
    const tick = office.tick();
    office.fence.acquire(TOKEN, 'release x');
    expect(office.operations.count).toBe(1);
    release(); await tick;
    expect(office.operations.count).toBe(0);
    // A tick that starts while fenced registers nothing.
    await office.tick();
    expect(office.operations.count).toBe(0);
});

test('a pump and a tick record their steps when the Office has timings, and run without them', async () => {
    const untimed = offices();
    await untimed.pump();
    const office = offices();
    office.stepTimings = storeTimings();
    const pending = vi.fn(() => undefined);
    office.dailyCTO = { collect() {}, pending } as never;
    office.sessions.refresh = (async () => {}) as never;
    delete office.get('cms-field-vocabulary').coordinator;
    const coordinatorTick = vi.spyOn(office.get('cec').coordinator!, 'tick').mockResolvedValue(undefined);
    await office.pump(); await office.tick();
    const { timings } = office.stepTimings.report();
    for (const name of ['pump: recover features', 'pump: blocker follow-ups', 'pump: stopping claims', 'pump: projection delivery', 'pump: schedule delivery (start)', 'pump: assessment work', 'tick: daily CTO collect', 'tick: session refresh (start)'])
        expect(timings).toHaveProperty(name);
    for (const lane of ['cto', 'it', 'knowledge', 'delivery'])
        expect(timings[`pump: stopping ${lane}`].calls).toBe(1);
    expect(timings['pump: blocker follow-ups'].calls).toBe(2);
    expect(pending).toHaveBeenCalledOnce();
    expect(timings['pump: pending CTO report'].calls).toBe(1);
    expect(coordinatorTick).toHaveBeenCalledOnce();
    expect(timings['tick: coordinator (start)'].calls).toBe(1);
});

test('a stopping CTO lane records the scan and skips its pending report lookup', async () => {
    const office = offices(), { store } = office.get('cms-field-vocabulary');
    office.stepTimings = storeTimings();
    const pending = vi.fn(() => undefined);
    office.dailyCTO = { pending } as never;
    const claim = store.claimWork({ projectId: store.project.id, kind: 'issue', id: 'GH-1' }, 'owner', 'implement', 'cto')!;
    retainStoppingClaim(store, claim, [], 'process group could not be observed');
    await office.pump();
    const { timings } = office.stepTimings.report();
    expect(timings['pump: stopping cto'].calls).toBe(1);
    expect(timings['pump: projection cto']).toBeUndefined();
    expect(timings['pump: pending CTO report']).toBeUndefined();
    expect(pending).not.toHaveBeenCalled();
});

/** Use the real startup and persisted fence on this test file's isolated data root.
 * The sharing input is a set of synthetic stores with committed local evidence. */
async function sharingStartup(fenced: boolean, corroborated: boolean | 'one') {
    const recipient = repair(73);
    const b = corroborated ? repair(72, { template: 1 }) : undefined;
    const projects = [recipient.store];
    if (b) {
        const a = repair(71);
        await a.observe();
        if (corroborated === true) await b.observe();
        projects.push(a.store, b.store);
    }
    recipient.local.officeLessons = [learningLesson('obsolete', { scope: 'office' })];
    recipient.store.save();
    const save = vi.spyOn(recipient.store, 'save');
    const control = new ControlStore();
    try {
        control.updateKnowledge(k => { k.lessons = []; });
        const fence = new DeploymentFence(control.db);
        if (fenced) fence.acquire(TOKEN, 'sharing upgrade');
    } finally { control.close(); }
    vi.spyOn(Offices.prototype, 'stores').mockReturnValue(new Map(projects.map(store => [store.project.id, store])));
    const office = new Offices(async () => { throw Error('unexpected provider'); });
    const close = () => {
        if (office.fenced()) office.fence.release(TOKEN);
        office.dispose();
        for (const { store } of office.entries.values()) store.close();
        office.control.close();
    };
    return { office, recipient, b, save, close };
}

test.each(['pump', 'tick'] as const)('a fenced startup defers sharing until the first unfenced %s before admission', async first => {
    const corroborated = first === 'pump';
    const { office, recipient, save, close } = await sharingStartup(true, corroborated);
    try {
        const stop = Error('scheduling boundary');
        const boundary = () => {
            expect(save).toHaveBeenCalledOnce();
            expect(recipient.local.officeLessons?.some(l => l.id === 'obsolete')).toBe(false);
            expect(office.control.knowledge().lessons.filter(l => l.automatic)).toHaveLength(corroborated ? 1 : 0);
            throw stop;
        };
        vi.spyOn(QuotaRouting.prototype, 'refresh').mockImplementation(boundary);
        vi.spyOn(Coordinator.prototype, 'initializeTriage').mockImplementation(boundary);
        await office.tick();
        await office.pump();
        // A provider observation could finish after the fence was acquired.
        office.get().engine.synchronizeMethods!();
        expect(office.control.knowledge().lessons).toEqual([]);
        expect(recipient.local.officeLessons?.map(l => l.id)).toEqual(['obsolete']);
        expect(save).not.toHaveBeenCalled();
        office.fence.release(TOKEN);
        recipient.store.db.exec('BEGIN');
        try { await office[first](); } finally { recipient.store.db.exec('ROLLBACK'); }
        expect(save).not.toHaveBeenCalled();
        await expect(office[first]()).rejects.toBe(stop);
        await expect(office[first]()).rejects.toBe(stop);
        expect(save).toHaveBeenCalledOnce();
    } finally { close(); }
});

test('an unfenced startup refreshes an outdated mirror without corroboration history', async () => {
    const { recipient, save, close } = await sharingStartup(false, false);
    try {
        expect(save).toHaveBeenCalledOnce();
        expect(recipient.local.officeLessons?.some(l => l.id === 'obsolete')).toBe(false);
        expect(recipient.local.officeLessons?.length).toBeGreaterThan(0);
    } finally { close(); }
});

test('sharing reconciles after a local commit, retries a failed control write once, and skips idle ticks', async () => {
    const reconcile = vi.spyOn(sharing, 'reconcileMethods');
    const { office, b, recipient, close } = await sharingStartup(false, 'one');
    try {
        vi.spyOn(Coordinator.prototype, 'initializeTriage').mockImplementation(() => {});
        vi.spyOn(Coordinator.prototype, 'tick').mockResolvedValue(undefined);
        vi.spyOn(office.sessions, 'refresh').mockResolvedValue(office.sessions.current);
        expect(reconcile).toHaveBeenCalledOnce();
        await office.tick();
        await office.tick();
        expect(reconcile).toHaveBeenCalledOnce();

        const update = vi.spyOn(office.control, 'updateKnowledge').mockImplementationOnce(() => { throw Error('control unavailable'); });
        await observeWikiRepair(b!.store, b!.execute, office.get().engine.synchronizeMethods);
        expect(update).toHaveBeenCalledOnce();
        expect(recipient.local.officeLessons?.some(item => item.automatic)).toBe(false);
        const observations = structuredClone(b!.local.observedActions);
        recipient.store.db.exec('BEGIN');
        try { await office.tick(); } finally { recipient.store.db.exec('ROLLBACK'); }
        expect(reconcile).toHaveBeenCalledTimes(2);
        await office.tick();
        expect(update).toHaveBeenCalledTimes(2);
        expect(office.control.knowledge().lessons.filter(item => item.automatic)).toHaveLength(1);
        expect(recipient.local.officeLessons?.filter(item => item.automatic)).toHaveLength(1);
        expect(b!.local.observedActions).toEqual(observations);
        await office.tick();
        await office.tick();
        expect(reconcile).toHaveBeenCalledTimes(3);
    } finally { close(); }
});
