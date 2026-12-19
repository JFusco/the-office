import { randomUUID } from 'node:crypto';
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { workKey, type DailyCheckpoint, type HarnessRequest, type MaintenanceRun, type WorkTime } from '../../../src/shared';
import { acceptRetrospective } from '../../../server/knowledge/accept-retrospective';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { maintenanceBlockedId } from '../../../server/knowledge/maintenance-triggers';
import { reviewSubject } from '../../../server/knowledge/review-queue';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { supersedablePriorRuns } from '../../../server/maintenance/unverified-prior-runs';
import { projectById } from '../../../server/office/projects';
import { enqueueHistoryRetirement, historicalRecordDigest, retireIncompleteHistory } from '../../../server/operations/retire-history';
import { checkFailedNative } from '../../../server/operations/failed-native-archive';
import { verifyFailedCatalog } from '../../../server/operations/failed-native-provider';
import { digest } from '../../../server/store/readback-evidence';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { SessionBridge, type LiveSession } from '../../../server/workers/session-bridge';
import { job, maintenanceRun } from '../knowledge/knowledge-fixture';
import { failedNativeFilesFixture } from './failed-native-fixture';

vi.mock('../../../server/operations/failed-native-provider', () => ({ verifyFailedCatalog: vi.fn(async () => 'e'.repeat(64)) }));
const stopped = () => false;
const priorCase = (store: Store, key: string) =>
    store.db.prepare('SELECT * FROM overlord_recoveries WHERE case_key=? ORDER BY sequence DESC').all(key);

async function fixture() {
    const repo = mkdtempSync(join(realpathSync(tmpdir()), 'office-native-archive-'));
    const store = new Store(':memory:', { ...projectById('brain'), repo }, repo);
    onTestFinished(() => { store.close(); rmSync(repo, { recursive: true, force: true }); });
    const date = '2026-11-03', endedAt = date + 'T22:10:00Z';
    const projectId = store.project.id;
    const run = { id: randomUUID(), checkpointId: randomUUID(), nativeRunId: randomUUID(), status: 'blocked', endedAt,
        stage: 'brain-maintenance', readbackRetry: { exhausted: true, attempts: 3 }, steps: [] } as unknown as MaintenanceRun;
    const point = { id: run.checkpointId!, runId: run.id, date, endedAt, status: 'blocked' } as DailyCheckpoint;
    store.state.coordination = { ...coordination(), enabled: true, checkpoints: [point] };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    store.state.paused = false;
    const authors = Array.from({ length: 4 }, (_, index) => {
        const stage = index ? 'maintenance-readback' : run.stage;
        const claim = store.claimWork({ projectId, kind: index ? 'reconciliation' : 'maintenance',
            id: index ? 'recovery:' + run.id : run.id }, 'scheduler', stage)!;
        store.finishClaim(claim.id, 'completed');
        return { id: randomUUID(), claimId: claim.id, sessionId: randomUUID(), requestId: run.id, lane: 'delivery',
            role: 'pm', stage, startedAt: date + 'T22:00:00Z', endedAt, status: 'blocked', processId: 100 + index } as WorkTime;
    });
    store.state.workLog = authors;
    const catalog = failedNativeFilesFixture(repo, run, point, authors[0]);
    const { issue, branch, card, comments } = catalog;
    const receipts = [
        ['native-claim', run.nativeRunId], ['native-failed', run.nativeRunId],
        ['issue-' + issue, 'https://github.com/' + store.project.repository + '/issues/' + issue],
        ['checkout-' + issue, branch], ['project-add-' + issue, card], ['project-status-' + issue, card],
        ['comment-start', comments[0].url], ['comment-blocker', comments[1].url], ['frozen-install', 'pnpm install --frozen-lockfile'],
    ].map(([id, target]) => ({ id, target, verified: id !== 'frozen-install', uncertain: false }));
    run.steps = authors.map(({ stage }, index) => ({ stage, at: endedAt,
        result: { outcome: 'blocked', candidates: [], receipts: index ? [] : receipts } })) as unknown as MaintenanceRun['steps'];
    const key = digest([projectId, 'maintenance', run.id, endedAt]);
    store.db.exec('CREATE TABLE IF NOT EXISTS overlord_recoveries (sequence INTEGER PRIMARY KEY, case_key TEXT NOT NULL, updated_at TEXT NOT NULL, body TEXT NOT NULL)');
    const claim = store.claimWork({ projectId, kind: 'reconciliation', id: 'overlord-recovery' }, 'Overlord', 'overlord-recovery', 'operations')!;
    store.finishClaim(claim.id, 'completed');
    const held = { key, projectId, id: run.id, route: 'native', evidence: 'a'.repeat(64),
        rows: [{ projectId, kind: 'checkpoint', id: point.id }, { projectId, kind: 'maintenance', id: run.id }],
        incidents: [], owner: 'Overlord', state: 'held', claim: claim.id, nextAt: null, attempt: 1, at: endedAt,
        reason: 'Incomplete failure', release: 'b'.repeat(40) };
    store.db.prepare('INSERT INTO overlord_recoveries(case_key,updated_at,body) VALUES(?,?,?)').run(key, endedAt, JSON.stringify(held));
    const sessions = new SessionBridge(() => [store]);
    sessions.current = { observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 60_000).toISOString(),
        sessions: [], sources: [], complete: true };
    const ownership = (ticket: string) => sessions.forProject(store, ticket);
    const preview = () => checkFailedNative(store, key, ownership, undefined, stopped);
    const target = await preview();
    const intent = { acceptIncompleteHistory: true, reason: 'Keep the missing evidence and original failed attempt.', targets: [target] };
    const enqueue = () => enqueueHistoryRetirement(store, intent, stopped);
    const execute = (request: HarnessRequest) => retireIncompleteHistory(store, request, stopped, undefined, ownership);
    return { store, run, point, authors, target, intent, key, enqueue, execute, preview, sessions, catalog };
}

test('retires once, preserving the exhausted failure, claim, prior hold, checkpoint and normal nightly eligibility', async () => {
    const { store, run, point, target, key, enqueue, execute } = await fixture();
    const before = structuredClone({ run, point, held: priorCase(store, key), last: store.state.maintenance!.lastDaily });
    const request = enqueue();
    request.status = 'working';
    await execute(request);
    expect(run.retirement).toMatchObject({ kind: 'incomplete-history', requestId: request.id, failedNative: target.failedNative });
    const { retirement, ...original } = run;
    expect(retirement?.recordSha256).toBe(historicalRecordDigest(run));
    expect({ run: original, point, held: priorCase(store, key), last: store.state.maintenance!.lastDaily }).toEqual(before);
    request.status = 'completed';
    expect(enqueue().id).toBe(request.id);
    expect(supersedablePriorRuns(store, [run], true)).toEqual([run.id]);
    expect(store.activeClaims()).toEqual([]);
});

test('a missing historical ledger or superseding row cannot authorize retirement', async () => {
    const { store, key, enqueue } = await fixture();
    store.db.prepare('INSERT INTO overlord_recoveries(case_key,updated_at,body) VALUES(?,?,?)').run(key, 'later', '{}');
    expect(enqueue).toThrow(/lacks independent evidence/);
    store.db.exec('DROP TABLE overlord_recoveries');
    expect(enqueue).toThrow(/lacks independent evidence/);
});

test.each(['no-approval', 'active', 'claim', 'uncertain', 'receipt', 'wrong-hold', 'link', 'owner', 'live-group'])(
    '%s blocks the original disposition', async reason => {
        const { store, run, point, authors, target, intent, enqueue } = await fixture();
        if (reason === 'no-approval') Reflect.deleteProperty(target, 'failedNative');
        if (reason === 'active') authors[2].status = 'running';
        if (reason === 'claim') store.claimWork({ projectId: store.project.id, kind: 'checkpoint', id: point.id }, 'owner', 'check');
        if (reason === 'uncertain') store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
            .run('write', 'brain:checkpoint:' + point.id, 'uncertain', '{}');
        if (reason === 'receipt') { run.steps[0].result.receipts.pop(); target.sha256 = historicalRecordDigest(run); }
        if (reason === 'wrong-hold') target.failedNative.evidence = '0'.repeat(64);
        if (reason === 'link') point.runId = randomUUID();
        if (reason === 'owner') authors[0].sessionId = randomUUID();
        expect(reason === 'live-group' ? () => enqueueHistoryRetirement(store, intent, id => id === 103) : enqueue).toThrow();
        expect(run.retirement).toBeUndefined();
    });

test.each(['provider', 'proof', 'checkpoint', 'paused', 'request', 'late-write'])(
    'execution refuses drift in %s even after admission', async reason => {
        const { store, run, point, target, enqueue, execute } = await fixture();
        if (reason === 'proof') target.failedNative.proof = '0'.repeat(64);
        const request = enqueue();
        request.status = 'working';
        vi.mocked(verifyFailedCatalog).mockImplementationOnce(async () => {
            if (reason === 'checkpoint') point.detail = 'Changed';
            if (reason === 'paused') store.state.paused = true;
            if (reason === 'request') request.status = 'completed';
            if (reason === 'late-write') store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
                .run('unclear', 'brain:maintenance:' + run.id, 'dispatching', '{}');
            return (reason === 'provider' ? 'f' : 'e').repeat(64);
        });
        await expect(execute(request)).rejects.toThrow();
        expect(run.retirement).toBeUndefined();
    });

test.each(['current queued', 'historical queued', 'historical working'])(
    'retirement waits for a %s Harper diagnosis bound to the original stop', async binding => {
        const { store, run, enqueue, execute } = await fixture();
        const queueDiagnosis = () => {
            reconcileBlockerFollowups(store);
            const followup = store.state.knowledge!.followups!.find(item => item.id === 'maintenance:' + run.id)!;
            const message = store.state.messages.find(message => message.id === followup.handoffId)!;
            if (binding.startsWith('historical')) delete followup.handoffId;
            if (binding.endsWith('working')) message.status = 'working';
            return message;
        };
        const message = queueDiagnosis();
        expect(enqueue).toThrow();
        expect(run.retirement).toBeUndefined();
        message.status = 'answered';
        const request = enqueue();
        request.status = 'working';
        vi.mocked(verifyFailedCatalog).mockImplementationOnce(async () => {
            message.status = binding.endsWith('working') ? 'working' : 'queued';
            return 'e'.repeat(64);
        });
        await expect(execute(request)).rejects.toThrow();
        expect(run.retirement).toBeUndefined();
        message.status = 'answered';
        await execute(request);
        expect(run.retirement?.requestId).toBe(request.id);
    });

type Fixture = Awaited<ReturnType<typeof fixture>>;
const issueWork = (store: Store, issue: number) => workKey({ projectId: store.project.id, kind: 'issue', id: String(issue) });
function addEffect(store: Store, key: string, status: 'uncertain' | 'dispatching', attemptId?: string) {
    store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
        .run('catalog-effect', key, status, JSON.stringify({ attemptId }));
    return () => store.db.prepare('DELETE FROM effects WHERE id=?').run('catalog-effect');
}

const conflicts: [string, (fixture: Fixture) => () => unknown][] = [
    ['an uncertain issue Effect', ({ store, catalog }) => addEffect(store, issueWork(store, catalog.issue), 'uncertain')],
    ['a dispatching native-attempt Effect', ({ store, catalog, run }) =>
        addEffect(store, issueWork(store, catalog.issue + 1), 'dispatching', run.nativeRunId)],
    ['a queued delivery for the issue', ({ store, catalog }) => {
        store.state.coordination!.jobs = [job({ key: 'GH-' + catalog.issue })];
        return () => { store.state.coordination!.jobs = []; };
    }],
    ['a working delivery on the branch', ({ store, catalog }) => {
        store.state.coordination!.jobs = [job({ branch: catalog.branch, status: 'working' })];
        return () => { store.state.coordination!.jobs = []; };
    }],
    ['a queued delivery in the worktree', ({ store, catalog }) => {
        store.state.coordination!.jobs = [job({ worktree: catalog.worktree })];
        return () => { store.state.coordination!.jobs = []; };
    }],
    ['a queued request for the issue', ({ store, catalog }) => {
        const request: HarnessRequest = { id: randomUUID(), key: 'GH-' + catalog.issue, head: '', status: 'queued',
            action: 'reconcile-stopped-card', lane: 'delivery', detail: '', requestedAt: store.clock.now().toISOString() };
        (store.state.coordination!.requests ??= []).push(request);
        return () => { request.status = 'completed'; };
    }],
];

test.each(conflicts)('%s stops admission and stops execution if it appears during read-back', async (_reason, addConflict) => {
    const f = await fixture();
    const settle = addConflict(f);
    expect(f.enqueue).toThrow();
    expect(f.run.retirement).toBeUndefined();
    settle();
    const request = f.enqueue();
    request.status = 'working';
    vi.mocked(verifyFailedCatalog).mockImplementationOnce(async () => {
        addConflict(f);
        return 'e'.repeat(64);
    });
    await expect(f.execute(request)).rejects.toThrow();
    expect(f.run.retirement).toBeUndefined();
});

test('unrelated delivery, issue requests and Effects can coexist with the archive', async () => {
    const { store, catalog, run, enqueue, execute } = await fixture();
    const other = catalog.issue + 1;
    const coordination = store.state.coordination!;
    coordination.jobs = [job({ key: 'GH-' + other, status: 'working' })];
    coordination.requests = [{ id: randomUUID(), key: 'GH-' + other, head: '', status: 'working',
        action: 'reconcile-stopped-card', lane: 'delivery', detail: '', requestedAt: store.clock.now().toISOString() }];
    addEffect(store, issueWork(store, other), 'uncertain');
    const request = enqueue();
    request.status = 'working';
    await execute(request);
    expect(run.retirement?.requestId).toBe(request.id);
});

const catalogOwner = ({ catalog, store }: Fixture): LiveSession => ({
    id: randomUUID(), provider: 'codex', cwd: store.project.repo, project: store.project.id, title: 'Catalog',
    branch: catalog.branch, status: 'active', source: 'Synthetic inventory',
});

test('preview and execution require clear ownership before and after provider inspection', async () => {
    const f = await fixture();
    const owner = catalogOwner(f);
    const addOwnerDuringRead = () => vi.mocked(verifyFailedCatalog).mockImplementationOnce(async () => {
        f.sessions.current.sessions = [owner];
        return 'e'.repeat(64);
    });
    f.sessions.current.sessions = [owner];
    await expect(f.preview()).rejects.toThrow();
    f.sessions.current.sessions = [];
    addOwnerDuringRead();
    await expect(f.preview()).rejects.toThrow();
    const request = f.enqueue();
    request.status = 'working';
    await expect(f.execute(request)).rejects.toThrow();
    f.sessions.current.sessions = [];
    addOwnerDuringRead();
    await expect(f.execute(request)).rejects.toThrow();
    expect(f.run.retirement).toBeUndefined();
    f.sessions.current.sessions = [];
    await expect(f.preview()).resolves.toEqual(f.target);
    await f.execute(request);
    expect(f.run.retirement?.requestId).toBe(request.id);
});

test.each(['missing', 'stale', 'incomplete'])('%s ownership coverage refuses execution', async coverage => {
    const { store, run, sessions, enqueue, execute } = await fixture();
    const request = enqueue();
    request.status = 'working';
    if (coverage === 'stale') sessions.current.expiresAt = '2000-01-01T00:00:00Z';
    if (coverage === 'incomplete') sessions.current.complete = false;
    await expect(coverage === 'missing' ? retireIncompleteHistory(store, request, stopped) : execute(request)).rejects.toThrow();
    expect(run.retirement).toBeUndefined();
});

test('an outstanding retrospective holds the archive until it settles and its report stays in history', async () => {
    const { store, run, enqueue, execute } = await fixture();
    const trigger = maintenanceBlockedId(run);
    const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: trigger }, 'scheduler', 'retrospective')!;
    expect(enqueue).toThrow();
    store.finishClaim(claim.id, 'completed');
    maintainLearning(store);
    const knowledge = store.state.knowledge!;
    const pending = knowledge.pending.find(batch => reviewSubject(batch).id === run.id)!;
    expect(pending).toBeDefined();
    expect(enqueue).toThrow();
    expect(run.retirement).toBeUndefined();
    acceptRetrospective(store, pending, { catalog: {} }, { summary: 'Earlier review', lessons: [] }, 'prior-attempt');
    const reports = structuredClone(knowledge.retrospectives);
    const request = enqueue();
    request.status = 'working';
    await execute(request);
    expect(run.retirement?.requestId).toBe(request.id);
    expect(knowledge.retrospectives).toEqual(reports);
    expect(knowledge.consumed.filter(id => id === trigger)).toHaveLength(1);
});

test('archiving consumes the unseen blocked trigger and leaves unrelated learning eligible', async () => {
    const { store, run, enqueue, execute } = await fixture();
    const knowledge = store.state.knowledge!;
    const scheduled = () => scheduledRetrospectives(store, vi.fn()).filter(item => item.eligibility.state === 'runnable').map(item => item.work.id);
    const trigger = maintenanceBlockedId(run);
    expect(knowledge.consumed).not.toContain(trigger);
    expect(scheduled()).toContain(trigger);
    const request = enqueue();
    request.status = 'working';
    await execute(request);
    const other = maintenanceRun({ status: 'blocked', endedAt: run.endedAt });
    store.state.maintenance!.runs.push(other);
    maintainLearning(store);
    expect(knowledge.consumed).toContain(trigger);
    expect(knowledge.pending.map(batch => reviewSubject(batch).id)).toEqual([other.id]);
    expect(scheduled()).toContain(maintenanceBlockedId(other));
    expect(scheduled()).not.toContain(trigger);
    expect(knowledge.retrospectives).toEqual([]);
});
