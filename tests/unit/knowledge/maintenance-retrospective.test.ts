import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { migrateSnapshot } from '../../../server/store/migrations';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { completedId, terminalCandidates } from '../../../server/knowledge/retrospective-triggers';
import { maintenanceBlockedId, maintenanceCompletedId } from '../../../server/knowledge/maintenance-triggers';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { retrospectiveFacts, PACKET_LIMIT } from '../../../server/knowledge/retrospective-facts';
import { MAINTENANCE_LIMIT, maintenanceArtifacts } from '../../../server/knowledge/maintenance-facts';
import { deliveryMetrics } from '../../../server/knowledge/delivery-metrics';
import { retrospectivePrompt } from '../../../server/knowledge/retrospective-prompt';
import { findSubject } from '../../../server/knowledge/retrospective-subject';
import { maintenanceSubject } from '../../../server/knowledge/maintenance-subject';
import { selectLessons, lessonPurpose } from '../../../server/knowledge/lesson-selection';
const knowledgeContext = (store: Parameters<typeof selectLessons>[0], stage?: string) => selectLessons(store, { stage }).text;
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { SessionBridge, type LiveSession } from '../../../server/workers/session-bridge';
import { sessionInventoryGuidance } from '../../../server/workers/session-inventory-guidance';
import { officeCapacity } from '../../../server/office/projects';
import { apiRoute } from '../../../server/office/http/api-routes';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { scheduledWork, type OfficeEntry } from '../../../server/scheduling/scheduled-work';
import type { command } from '../../../server/workers/process';
import type { Lesson, MaintenanceRun, OfficeSnapshot } from '../../../src/shared';
import { job, knowledgeStore, maintenanceResult, maintenanceRun } from './knowledge-fixture';
import { captureMaintenanceStep } from '../../../server/knowledge/maintenance-learning';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { previewReviews } from '../../../server/knowledge/review-eligibility';
import { configureKnowledge } from '../../../server/knowledge/lesson-commands';

const cleanup: (() => void)[] = [];
afterEach(() => {
    vi.unstubAllEnvs();
    cleanup.splice(0).forEach(fn => fn());
});
function setup(projectId = 'cms-field-vocabulary') { const fixture = knowledgeStore(projectId); cleanup.push(fixture.close); return fixture; }
const never: KnowledgeRunner = async () => { throw new Error('Harper must not run here'); };

/** Today's shape of the problem: follow-up passed, the weekly vendor review blocked on an evidence gap. */
function blockedRun(overrides: Partial<MaintenanceRun> = {}): MaintenanceRun {
    return maintenanceRun({ status: 'blocked', stage: 'vendor-review', endedAt: '2026-11-06T09:30:00Z', steps: [
        { role: 'pm', stage: 'follow-up', at: '2026-11-06T09:10:00Z', result: maintenanceResult({ summary: 'No Dependabot PRs; release verified.', ledger: 'follow-up ledger' }) },
        { role: 'pm', stage: 'vendor-review', at: '2026-11-06T09:30:00Z', result: maintenanceResult({ outcome: 'blocked', summary: 'Scan artifacts carry no source bodies.', blocker: 'WebFetch returned HTTP 403 for the Contentful changelog; scan artifact lacks the source body.', ledger: 'vendor-review ledger' }) },
    ], ...overrides });
}
function seedRun(store: ReturnType<typeof setup>['store'], run: MaintenanceRun) {
    (store.state.maintenance ??= { runs: [], lastDaily: '', lastWeekly: '', ledger: '' }).runs.push(run);
    return run;
}
let sequence = 0;
const lesson = (statement: string, stages: Lesson['stages']): Lesson => ({ id: `lesson-${++sequence}`, scope: 'project', tier: 'guidance', revision: 1, kind: 'process', when: 'Fixture situation', check: 'Fixture check', statement, detail: '', stages, paths: [], status: 'active', evidence: [], sourceRetrospectiveId: 'r', createdAt: '2026-11-01T00:00:00Z', updatedAt: '' });

test('a blocked run is one runnable retrospective, keyed by its step count; a completed run is another; consumed ids never repeat', () => {
    const { store } = setup();
    const blocked = seedRun(store, blockedRun()), done = seedRun(store, maintenanceRun({ status: 'completed', stage: 'follow-up', endedAt: '2026-11-05T09:20:00Z', weekly: false, steps: [{ role: 'pm', stage: 'follow-up', at: '2026-11-05T09:20:00Z', result: maintenanceResult() }] }));
    seedRun(store, maintenanceRun({ status: 'working', stage: 'follow-up' }));
    seedRun(store, maintenanceRun({ status: 'interrupted', error: 'Interrupted assignment' }));
    const runs = store.state.maintenance!.runs;
    const candidates = terminalCandidates(store.state.knowledge!, [], [], runs);
    expect(candidates).toMatchObject([
        { id: `${blocked.id}:blocked:2`, trigger: 'blocked', subject: 'maintenance', subjectId: blocked.id, key: 'CMS maintenance (weekly)', stage: 'vendor-review', steps: 2, at: '2026-11-06T09:30:00Z' },
        { id: `${done.id}:completed`, trigger: 'completed', subject: 'maintenance', key: 'CMS maintenance', steps: 1 },
    ]);
    expect(candidates[0].reason).toContain('HTTP 403');
    expect(maintenanceBlockedId(blocked)).toBe(candidates[0].id);
    expect(maintenanceCompletedId(done)).toBe(candidates[1].id);
    const scheduled = scheduledRetrospectives(store, never);
    expect(scheduled.map(item => [item.work.id, item.eligibility.state, item.claimEligible!()])).toEqual([[candidates[0].id, 'runnable', true], [candidates[1].id, 'runnable', true]]);
    store.state.knowledge!.consumed.push(candidates[0].id);
    expect(terminalCandidates(store.state.knowledge!, [], [], runs).map(c => c.id)).toEqual([candidates[1].id]);
    // A reconciled block that continues and blocks again is a new occurrence, by step count.
    blocked.steps.push({ role: 'pm', stage: 'vendor-review', at: '2026-11-06T10:00:00Z', result: maintenanceResult({ outcome: 'blocked', blocker: 'Still no source body' }) });
    expect(terminalCandidates(store.state.knowledge!, [], [], runs).map(c => c.id)).toEqual([`${blocked.id}:blocked:3`, candidates[1].id]);
});

test('a pending maintenance retrospective waits while its run is queued or working again', () => {
    const { store } = setup();
    const run = seedRun(store, blockedRun());
    const id = maintenanceBlockedId(run);
    store.state.knowledge!.pending.push({ id, jobId: run.id, key: 'CMS maintenance (weekly)', trigger: 'blocked', subject: 'maintenance', createdAt: '2026-11-06T09:31:00Z', event: { stage: 'vendor-review', head: '', steps: 2, reason: 'x' }, attempts: 0, nextAt: '', lastError: '' });
    run.status = 'queued';
    const [item] = scheduledRetrospectives(store, never);
    expect(item.eligibility).toMatchObject({ state: 'waiting', reason: 'Waiting for the maintenance run to finish' });
    expect(item.claimEligible!()).toBe(false);
    run.status = 'blocked';
    expect(scheduledRetrospectives(store, never)[0].claimEligible!()).toBe(true);
});

test('the first migration after deploy baselines retained runs, so history is never replayed', () => {
    const { store } = setup();
    const run = seedRun(store, blockedRun());
    store.state.knowledge!.baselines = ['jobs', 'tickets'];
    migrateSnapshot(store.state, store.project);
    expect(store.state.knowledge!.baselines).toContain('maintenance');
    expect(store.state.knowledge!.consumed).toContain(maintenanceBlockedId(run));
    expect(terminalCandidates(store.state.knowledge!, [], [], store.state.maintenance!.runs)).toEqual([]);
    migrateSnapshot(store.state, store.project);
    expect(store.state.knowledge!.consumed.filter(id => id === maintenanceBlockedId(run))).toHaveLength(1);
    delete store.state.knowledge;
    migrateSnapshot(store.state, store.project);
    expect(store.state.knowledge!.consumed).toContain(maintenanceBlockedId(run));
});

test('the packet carries each step, the ledgers, the harness error and the saved artifacts as catalog refs with no invented URLs', () => {
    const { store } = setup();
    const run = seedRun(store, blockedRun({ error: 'Vendor review blocked' }));
    const root = resolve(store.dataRoot, 'runs', run.id);
    mkdirSync(root, { recursive: true });
    for (const name of ['1-follow-up.json', '2-vendor-review.json', 'scan-contentful.json']) writeFileSync(resolve(root, name), '{}');
    const subject = findSubject(store, maintenanceBlockedId(run))!;
    expect(subject).toMatchObject({ kind: 'maintenance', id: run.id, status: 'blocked', stage: 'vendor-review', detail: expect.stringContaining('HTTP 403'), steps: [{ stage: 'follow-up' }, { stage: 'vendor-review', result: { outcome: 'blocked', findings: [] } }] });
    const packet = retrospectiveFacts(store, subject, { id: maintenanceBlockedId(run), trigger: 'blocked', event: { stage: 'vendor-review', head: '', steps: 2, reason: 'x' } });
    expect(packet.job).toMatchObject({ kind: 'maintenance', key: 'CMS maintenance (weekly)', issueUrl: '', pr: 0, prUrl: '' });
    expect(packet.steps.map(step => (step as { stage: string; outcome: string; blocker: string }).stage)).toEqual(['follow-up', 'vendor-review']);
    expect((packet.steps[1] as { blocker: string }).blocker).toContain('HTTP 403');
    expect(packet.maintenance).toMatchObject({ weekly: true, error: 'Vendor review blocked', artifactsRoot: root, artifacts: [{ ref: `artifact:${run.id}:1-follow-up.json`, name: '1-follow-up.json' }, { ref: `artifact:${run.id}:2-vendor-review.json` }, { ref: `artifact:${run.id}:scan-contentful.json` }], steps: [{ index: 0, role: 'pm', ledger: 'follow-up ledger' }, { index: 1, ledger: 'vendor-review ledger', candidates: 0, checks: 0 }], omitted: { ledgers: 0, artifacts: 0 } });
    expect(Object.keys(packet.catalog).sort()).toEqual([`artifact:${run.id}:1-follow-up.json`, `artifact:${run.id}:2-vendor-review.json`, `artifact:${run.id}:scan-contentful.json`, `maintenance:${run.id}`, `step:${run.id}:0`, `step:${run.id}:1`].sort());
    expect(packet.catalog[`artifact:${run.id}:scan-contentful.json`]).toEqual({ kind: 'artifact', ref: `artifact:${run.id}:scan-contentful.json`, url: '', detail: resolve(root, 'scan-contentful.json') });
    expect(Object.values(packet.catalog).every(item => item.url === '')).toBe(true);
    const prompt = retrospectivePrompt(packet, store.project.repo);
    expect(prompt).toContain('CMS maintenance run');
    expect(prompt).toContain('MAINTENANCE FOCUS');
    expect(prompt).toContain('evidence gap');
    expect(prompt).toContain('Do not restate an active lesson');
    expect(prompt).toContain('what Morgan should do differently');
    expect(prompt).toContain('intake|implement|review|validate|repair|maintenance|any');
});

test('a run with long ledgers, many steps and many artifacts stays within the packet bound', () => {
    const { store } = setup();
    const steps = Array.from({ length: 12 }, (_, index) => ({ role: 'pm' as const, stage: index ? 'vendor-review' : 'follow-up', at: '', result: maintenanceResult({ outcome: 'blocked', summary: 'S'.repeat(3000), blocker: 'B'.repeat(3000), ledger: 'L'.repeat(9000) }) }));
    const approach = { plan: 'none', review: 'focused', validation: 'checks', checks: Array.from({ length: 30 }, () => 'C'.repeat(400)), reason: 'R'.repeat(3000) };
    const run = seedRun(store, blockedRun({ error: 'E'.repeat(5000), steps: steps.map(step => ({ ...step, result: { ...step.result, approach } as never })) }));
    const root = resolve(store.dataRoot, 'runs', run.id);
    mkdirSync(root, { recursive: true });
    for (let index = 0; index < 60; index++) writeFileSync(resolve(root, `${index}-${'artifact-name-'.repeat(12)}.json`), '{}');
    const packet = retrospectiveFacts(store, maintenanceSubject(store, run), { id: maintenanceBlockedId(run), trigger: 'blocked', event: { stage: 'vendor-review', head: '', steps: 12, reason: '' } });
    expect(JSON.stringify(packet).length).toBeLessThanOrEqual(PACKET_LIMIT);
    expect(JSON.stringify(packet.maintenance).length).toBeLessThanOrEqual(MAINTENANCE_LIMIT);
    // The latest ledger survives; artifact names (pointers only) go first, oldest first, with their catalog entries.
    expect(packet.maintenance!.steps.filter(step => step.ledger).map(step => step.index)).toContain(11);
    expect(packet.maintenance!.artifacts.length + packet.maintenance!.omitted.artifacts).toBe(20);
    if (packet.maintenance!.artifacts.length) expect(packet.maintenance!.artifacts.at(-1)!.name).toMatch(/^59-/);
    expect(Object.keys(packet.catalog).filter(ref => ref.startsWith('artifact:')).sort()).toEqual(packet.maintenance!.artifacts.map(artifact => artifact.ref).sort());
    // Older steps are dropped as for a delivery job; the triggering step always stays.
    const kept = packet.steps.map(step => (step as { index: number }).index);
    expect(kept).toContain(11);
    expect(kept.length).toBeLessThan(12);
    expect(packet.omitted.steps).toBe(12 - kept.length);
});

test("Harper's unverified suggestion stays private while approved maintenance guidance reaches the next worker", async () => {
    const { store } = setup();
    const run = seedRun(store, blockedRun());
    const root = resolve(store.dataRoot, 'runs', run.id);
    mkdirSync(root, { recursive: true });
    writeFileSync(resolve(root, '2-vendor-review.json'), '{}');
    captureMaintenanceStep(store, run, run.steps[1].result, 'partial vendor observation', true);
    maintainLearning(store);
    const batch = store.state.knowledge!.pending[0], id = batch.id, evidenceRef = batch.opportunities![0].evidence[0].ref;
    const prompts: string[] = [];
    const harper: KnowledgeRunner = (async (prompt: string) => { prompts.push(prompt); return { summary: 'The vendor review blocked on a refused fetch.', lessons: [{ when: 'Fixture situation', check: 'Fixture check', statement: 'Read the saved scan artifact before fetching a vendor changelog', detail: 'WebFetch is refused with 403 by this vendor.', kind: 'process', stages: ['maintenance'], paths: [], evidenceIds: [evidenceRef], repositoryInstruction: false }] }; }) as KnowledgeRunner;
    await runRetrospective(store, harper, id);
    expect(prompts).toHaveLength(1);
    const knowledge = store.state.knowledge!;
    expect(knowledge.consumed).toContain(id);
    expect(knowledge.pending).toEqual([]);
    expect(knowledge.retrospectives).toMatchObject([{ id, jobId: run.id, trigger: 'learning', subject: 'maintenance' }]);
    expect(knowledge.lessons.filter(lesson => !lesson.id.startsWith('seed:'))).toMatchObject([{ status: 'active', stages: ['maintenance'], evidence: [{ kind: 'learning', ref: evidenceRef }] }]);
    expect(prompts[0]).toContain('partial vendor observation');
    expect(prompts[0]).not.toContain(`artifact:${run.id}:2-vendor-review.json`);
    expect(scheduledRetrospectives(store, never)).toEqual([]);
    expect(knowledge.lessons.find(entry => entry.statement.startsWith('Read the saved scan artifact'))?.tier).toBe('hypothesis');
    expect(knowledgeContext(store, 'vendor-review')).not.toContain('Read the saved scan artifact');
    knowledge.lessons.push(lesson('Approved guidance for maintenance review', ['maintenance']));
    for (const stage of ['vendor-review', 'follow-up', 'proposal', 'proposal-plan', 'proposal-plan-review', 'proposal-review', 'package-verification', 'draft-pr'])
        expect(knowledgeContext(store, stage)).toContain('Approved guidance for maintenance review');
    for (const stage of ['github-implement', 'daily-cto', 'retrospective', 'mailbox'])
        expect(knowledgeContext(store, stage)).not.toContain('Read the saved scan artifact');
    // The actual worker prompt for Morgan's read-only vendor review carries the lesson.
    const inputs: string[] = [];
    const execute: typeof command = async (_program, _args, options = {}) => {
        inputs.push(String(options.input || ''));
        for (const event of [{ type: 'thread.started', thread_id: crypto.randomUUID() }, { type: 'item.completed', item: { type: 'agent_message', text: '{"ok":true}' } }])
            options.onLine?.(JSON.stringify(event));
        return '';
    };
    await new WorkerRuntime(store, execute).run('pm', 'CMS maintenance · vendor-review', z.object({ ok: z.boolean() }).strict(), { readOnly: true, stage: 'vendor-review', requestId: run.id });
    expect(inputs[0]).toContain('PROJECT LESSONS');
    expect(inputs[0]).toContain('Approved guidance for maintenance review');
    expect(inputs[0]).not.toContain('Read the saved scan artifact before fetching a vendor changelog');
});

test('delivery lessons tagged any reach maintenance stages; bare draft-pr stays an implement stage on CEC', () => {
    const { store } = setup();
    store.state.knowledge!.lessons.push(lesson('ANY-LESSON', ['any']), lesson('IMPLEMENT-LESSON', ['implement']), lesson('MAINTENANCE-LESSON', ['maintenance']));
    expect(knowledgeContext(store, 'vendor-review')).toContain('ANY-LESSON');
    expect(knowledgeContext(store, 'vendor-review')).not.toContain('IMPLEMENT-LESSON');
    expect(knowledgeContext(store, 'github-implement')).not.toContain('MAINTENANCE-LESSON');
    expect(lessonPurpose('draft-pr', 'github')).toBe('maintenance');
    expect(lessonPurpose('draft-pr', 'azure')).toBe('implement');
    const jiraFixture = setup('cec');
    jiraFixture.store.state.knowledge!.lessons.push(lesson('CEC-IMPLEMENT', ['implement']), lesson('CEC-MAINTENANCE', ['maintenance']));
    expect(knowledgeContext(jiraFixture.store, 'draft-pr')).toContain('CEC-IMPLEMENT');
    expect(knowledgeContext(jiraFixture.store, 'draft-pr')).not.toContain('CEC-MAINTENANCE');
});

test('artifacts are listed in natural order and the newest stage files are kept', () => {
    const { store } = setup();
    const root = resolve(store.dataRoot, 'runs', 'natural');
    mkdirSync(root, { recursive: true });
    for (let index = 1; index <= 25; index++) writeFileSync(resolve(root, `${index}-vendor-review.json`), '{}');
    const names = maintenanceArtifacts(root);
    expect(names).toHaveLength(20);
    expect(names[0]).toBe('6-vendor-review.json');
    expect(names.at(-1)).toBe('25-vendor-review.json');
    expect(maintenanceArtifacts(resolve(root, 'missing'))).toEqual([]);
});

test('weekly delivery metrics never count maintenance runs as deliveries', () => {
    const { store } = setup();
    const at = '2026-11-04T12:00:00Z';
    store.state.knowledge!.retrospectives.push(
        { id: 'run-1:completed', jobId: 'run-1', key: 'CMS maintenance', trigger: 'completed', subject: 'maintenance', eventAt: at, attemptId: 'a', summary: '', lessonIds: [], at },
        { id: 'run-2:blocked:2', jobId: 'run-2', key: 'CMS maintenance (weekly)', trigger: 'blocked', subject: 'maintenance', eventAt: at, attemptId: 'b', summary: '', lessonIds: [], at },
    );
    const metrics = deliveryMetrics(store, new Date('2026-11-01T00:00:00Z'), new Date('2026-11-08T00:00:00Z'));
    expect(metrics).toMatchObject({ completed: 0, parked: 0, retired: 0, repairBudgets: 0, retrospectives: 2 });
});

function inventoryUrl(guidance: string): URL {
    return new URL(guidance.match(/OFFICE SESSION BRIDGE \(read only\): GET (\S+)\. /)![1]);
}

async function runInventoryRetrospective(store: ReturnType<typeof setup>['store'], requestId: string) {
    vi.stubEnv('CODEX_HOME', store.dataRoot);
    const threadId = crypto.randomUUID();
    const self: LiveSession = {
        id: threadId, provider: 'codex', cwd: store.project.repo, project: 'brain',
        title: 'Fixture Harper', branch: '', status: 'active', source: 'fixture',
    };
    const sessions = new SessionBridge(() => [store]);
    sessions.current = {
        observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 45_000).toISOString(),
        complete: true, sources: [], sessions: [
            self,
            { ...self, id: 'ticket-owner', title: 'Fixture developer', ticket: 'GH-12' },
            { ...self, id: 'other-project', project: 'cms-field-vocabulary', cwd: '/fixture/other-project' },
        ],
    };
    vi.spyOn(sessions, 'refresh').mockResolvedValue(sessions.current);
    const stores = new Map([[store.project.id, store]]);
    const context = { store, project: store.project.id, offices: { sessions, stores: () => stores } } as Parameters<typeof apiRoute>[2];
    const openInventory = async (url: URL) => (await apiRoute(new Request(url), url, context))!;
    let observation: {
        prompt: string; url: URL; response: Response; control: Response;
        running?: { sessionId: string; requestId: string; ticket: string; status: string };
    } | undefined;
    const execute: typeof command = async (_program, _args, options = {}) => {
        const prompt = String(options.input || '');
        const url = inventoryUrl(prompt);
        options.onLine?.(JSON.stringify({ type: 'thread.started', thread_id: threadId }));
        const running = store.state.workLog?.find(row => row.requestId === requestId);
        const controlUrl = new URL(url);
        controlUrl.searchParams.set('requestId', 'other-request');
        observation = { prompt, url, response: await openInventory(url), control: await openInventory(controlUrl),
            running: running && { sessionId: running.sessionId, requestId: running.requestId, ticket: running.ticket, status: running.status } };
        options.onLine?.(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: '{"summary":"Reviewed","lessons":[]}' } }));
        return '';
    };
    const capacity = officeCapacity();
    const runtime = new WorkerRuntime(store, execute, capacity);
    const entry = { store, engine: { knowledgeAgents: runtime }, conversations: {} } as OfficeEntry;
    const items = scheduledWork(entry, stores, store.clock.now(), 'knowledge').filter(item => item.work.id === requestId);
    expect(items).toHaveLength(1);
    await new Scheduler(capacity, store.clock, 'knowledge').pump([{ store, items }]);
    expect(store.state.knowledge!.retrospectives).toContainEqual(expect.objectContaining({ id: requestId, summary: 'Reviewed' }));
    expect(observation).toBeDefined();
    return { ...observation!, threadId, openInventory };
}

test.each([
    { source: 'retained daily run', key: 'CMS maintenance' },
    { source: 'historical weekly record', key: 'CMS maintenance (weekly)' },
])('Harper gets project inventory for a $source without losing the assignment identity', async ({ source, key }) => {
    const { store } = setup('brain');
    const run = blockedRun({ weekly: source === 'historical weekly record' });
    const requestId = maintenanceBlockedId(run);
    if (run.weekly) {
        store.state.knowledge!.pending.push({
            id: requestId, jobId: run.id, key, trigger: 'blocked', subject: 'maintenance',
            source: { kind: 'maintenance', id: run.id }, createdAt: run.endedAt,
            event: { stage: run.stage, head: '', steps: run.steps.length, reason: 'Retained fixture' },
            attempts: 0, nextAt: '', lastError: '',
        });
    } else {
        seedRun(store, run);
    }
    const { prompt, url, response, control, running, threadId, openInventory } = await runInventoryRetrospective(store, requestId);
    expect(response.status).toBe(200);
    expect(url.pathname).toBe('/api/sessions');
    expect(Object.fromEntries(url.searchParams)).toEqual({ project: 'brain', requestId });
    expect(prompt).toContain(`"key":"${key}"`);
    expect(prompt).toContain('It checks no assignment-specific ownership, and that is not a blocker.');
    expect(running).toEqual({ status: 'running', sessionId: threadId, requestId, ticket: key });
    expect(store.state.knowledge!.retrospectives).toContainEqual(expect.objectContaining({ id: requestId, key, jobId: run.id, subject: 'maintenance' }));
    expect(await response.json()).toMatchObject({
        project: 'brain', key: '', complete: true, fresh: true, sessions: [{ id: 'ticket-owner' }],
        ownership: {
            status: 'not-requested',
            matches: [],
            detail: 'Project inventory provides context only. No assignment-specific ownership was checked; that is not a blocker.',
        },
    });
    expect(control.status).toBe(200);
    expect((await control.json()).sessions.map((session: LiveSession) => session.id)).toEqual([threadId, 'ticket-owner']);

    const invalidUrl = inventoryUrl(sessionInventoryGuidance(store.project, { ticket: key, requestId }, url.port));
    expect(invalidUrl.searchParams.get('ticket')).toBe(key);
    const invalid = await openInventory(invalidUrl);
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toEqual({ error: 'Invalid ticket key' });
});

test('Harper still requests ticket-scoped ownership for a genuine ticket', async () => {
    const { store } = setup('brain');
    const done = job({ status: 'completed' });
    store.state.coordination!.jobs!.push(done);
    const requestId = completedId(done);
    const { url, response } = await runInventoryRetrospective(store, requestId);
    expect(Object.fromEntries(url.searchParams)).toEqual({ project: 'brain', ticket: done.key, requestId });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
        project: 'brain', key: done.key, ownership: { status: 'owned', matches: [{ id: 'ticket-owner' }] },
    });
});

test('eight distinct stopped runs each get one review across reworded readbacks and restart', async () => {
    const { store } = setup('brain');
    const runs = Array.from({ length: 8 }, () => seedRun(store, blockedRun()));
    let calls = 0;
    const runner = (async () => {
        calls++;
        return { summary: 'Source missing', lessons: [], unblock: { known: 'No source', decision: 'Wait', next: 'Check saved receipts' } };
    }) as KnowledgeRunner;
    maintainLearning(store);
    for (const batch of [...store.state.knowledge!.pending]) await runRetrospective(store, runner, batch.id);
    expect(calls).toBe(8);
    store.state.knowledge = structuredClone(store.state.knowledge!);
    for (const run of runs) {
        run.steps.push({ role: 'pm', stage: 'vendor-review', at: '2026-11-06T10:30:00Z', result: maintenanceResult({ outcome: 'blocked', blocker: 'Another read of the same missing source' }) });
        run.error = 'A rephrased diagnostic';
    }
    const k = store.state.knowledge!;
    const before = structuredClone(k);
    expect(scheduledRetrospectives(store, runner)).toEqual([]);
    expect(k).toEqual(before);
    maintainLearning(store);
    expect(scheduledRetrospectives(store, runner)).toHaveLength(0);
    expect(k.consumed).toEqual(expect.arrayContaining(runs.map(maintenanceBlockedId)));
    expect(k.retrospectives).toHaveLength(8);
    expect(Object.values(k.learningAttempts || {})).toEqual([]);
    expect(calls).toBe(8);
});

test.each([true, false])('maintenance that completes while Harper is off closes its batch (maintenance first: %s)', async maintenanceFirst => {
    const { store } = setup('brain');
    const result = maintenanceResult();
    const run = seedRun(store, maintenanceRun({ status: 'working', stage: 'follow-up', steps: [
        { role: 'pm', stage: 'follow-up', at: store.clock.now().toISOString(), result },
    ] }));
    captureMaintenanceStep(store, run, result);
    const k = store.state.knowledge!, [{ id }] = previewReviews(k);
    expect(previewReviews(k)[0].wait).toMatch(/Collecting/);
    configureKnowledge(store, { enabled: false });
    run.status = 'completed';
    const unrelated = seedRun(store, maintenanceRun({ status: 'completed' }));
    const terminalId = maintenanceCompletedId(run);
    if (maintenanceFirst) maintainLearning(store);
    const runner = vi.fn(async () => ({ summary: 'Reviewed completed maintenance', lessons: [] })) as KnowledgeRunner;
    const waiting = scheduledRetrospectives(store, runner);
    expect(waiting.some(slot => slot.claimEligible?.())).toBe(false);
    for (const slot of waiting) await slot.execute();
    expect(runner).not.toHaveBeenCalled();
    configureKnowledge(store, { enabled: true });
    maintainLearning(store);
    expect(previewReviews(k)).toMatchObject([{ id, references: 2 }]);
    expect(previewReviews(k)[0].wait).toBeUndefined();
    expect(k.pending).toMatchObject([{ id, trigger: 'completed' }]);
    expect(k.consumed).toContain(maintenanceCompletedId(unrelated));
    expect(k.consumed).not.toContain(terminalId);
    const ready = scheduledRetrospectives(store, runner);
    expect(ready.map(slot => [slot.work.id, slot.eligibility.state, slot.claimEligible?.()])).toEqual([[id, 'runnable', true]]);
    await ready[0].execute();
    maintainLearning(store);
    expect(runner).toHaveBeenCalledTimes(1);
    expect(k.retrospectives).toMatchObject([{ id, trigger: 'completed', eventIds: [k.learningConsumed![0], terminalId] }]);
    expect(k.consumed).toContain(terminalId);
    expect(scheduledRetrospectives(store, runner)).toEqual([]);
});

test('a verified closing read-back gives a reconciled run one terminal review', async () => {
    const { store } = setup();
    const run = seedRun(store, blockedRun()), historical = seedRun(store, blockedRun({ status: 'reconciled' }));
    const readBack = maintenanceResult({ summary: 'Verified the original receipts', blocker: 'A new run must finish the remaining work' });
    run.steps.push({ role: 'pm', stage: 'maintenance-readback', at: store.clock.now().toISOString(), result: readBack });
    captureMaintenanceStep(store, run, readBack, 'Original effects reconciled', true);
    run.status = 'reconciled';
    maintainLearning(store);

    let calls = 0;
    const runner = (async (prompt: string) => {
        calls++;
        expect(prompt).toContain(readBack.summary);
        return { summary: 'Verified read-back', lessons: [] };
    }) as KnowledgeRunner;
    const items = scheduledRetrospectives(store, runner);
    expect(items).toHaveLength(1);
    expect(items[0].eligibility.state).toBe('runnable');
    await items[0].execute();
    maintainLearning(store);
    expect(calls).toBe(1);
    expect(store.state.knowledge!.retrospectives).toMatchObject([{ jobId: run.id, summary: 'Verified read-back' }]);
    expect(previewReviews(store.state.knowledge!)).toEqual([]);
    expect(store.state.knowledge!.consumed).not.toContain(maintenanceCompletedId(historical));
});

test('a legacy consumed block covers later blocked read-backs of the same maintenance run', async () => {
    const { store } = setup('brain');
    const run = seedRun(store, blockedRun()), knowledge = store.state.knowledge!;
    const originalId = maintenanceBlockedId(run);
    const readBack = maintenanceResult({ outcome: 'blocked', blocker: 'Reworded evidence gap' });
    run.steps.push({ role: 'pm', stage: 'maintenance-readback', at: store.clock.now().toISOString(), result: readBack });
    const [stale] = scheduledRetrospectives(store, never);
    expect(stale.claimEligible?.()).toBe(true);
    knowledge.consumed.push(originalId);
    expect(knowledge.reviewedEvents).toBeUndefined();
    expect(stale.claimEligible?.()).toBe(false);
    captureMaintenanceStep(store, run, readBack);
    const replacement = seedRun(store, blockedRun());
    expect(scheduledRetrospectives(store, never).map(slot => [slot.work.id, slot.claimEligible?.()]))
        .toEqual([[maintenanceBlockedId(replacement), true]]);
    maintainLearning(store);
    expect(knowledge.consumed).toEqual(expect.arrayContaining([originalId, maintenanceBlockedId(run)]));
    expect(knowledge.pending.map(batch => batch.jobId)).toEqual([replacement.id]);

    let calls = 0;
    const runner = (async () => { calls++; return { summary: 'Reviewed replacement', lessons: [] }; }) as KnowledgeRunner;
    await runRetrospective(store, runner, maintenanceBlockedId(run));
    await runRetrospective(store, runner, maintenanceBlockedId(replacement));
    expect(calls).toBe(1);
    expect(knowledge.retrospectives).toMatchObject([{ jobId: replacement.id }]);
});

test.each(['queued', 'frozen retry'])('a historical %s block retains later readbacks in one review', async state => {
    const { store, advance } = setup('brain');
    const run = seedRun(store, blockedRun());
    const originalId = maintenanceBlockedId(run);
    vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'maintenance');
    maintainLearning(store);
    const knowledge = store.state.knowledge!;
    expect(knowledge.pending).toMatchObject([{ id: originalId, trigger: 'blocked' }]);
    const [original] = knowledge.pending;
    expect(original.review).toBeUndefined();
    if (state === 'frozen retry') Object.assign(original, {
        frozen: true, attempts: 1, nextAt: new Date(store.clock.now().getTime() + 60_000).toISOString(),
    });
    const before = structuredClone(original);

    vi.stubEnv('OFFICE_LEGACY_REVIEWS', '');
    const readBack = maintenanceResult({ outcome: 'blocked', blocker: 'Reworded evidence gap' });
    run.steps.push({ role: 'pm', stage: 'maintenance-readback', at: store.clock.now().toISOString(), result: readBack });
    captureMaintenanceStep(store, run, readBack);
    maintainLearning(store);
    const readbackId = maintenanceBlockedId(run);
    expect(knowledge.pending.map(batch => batch.id)).toEqual([originalId]);
    expect(original.nextAt).toBe(before.nextAt);
    if (before.frozen) expect(original).toEqual(before);
    expect(knowledge.consumed).not.toContain(readbackId);

    const runner = vi.fn(async () => ({ summary: 'Reviewed the original stop', lessons: [] }));
    expect(scheduledRetrospectives(store, runner as KnowledgeRunner).map(item => item.work.id)).toEqual([originalId]);
    if (before.frozen) {
        await runRetrospective(store, runner as KnowledgeRunner, originalId);
        expect(runner).not.toHaveBeenCalled();
        advance(60_000);
    }
    for (const item of scheduledRetrospectives(store, runner as KnowledgeRunner)) await item.execute();
    expect(runner).toHaveBeenCalledTimes(1);
    const saved = JSON.parse(savedText(readSaved(store.db))!) as OfficeSnapshot;
    store.state.knowledge = saved.knowledge!;
    maintainLearning(store);
    expect(store.state.knowledge!.retrospectives).toMatchObject([{ id: originalId, eventIds: expect.arrayContaining([originalId, readbackId]) }]);
    expect(store.state.knowledge!.consumed).toEqual(expect.arrayContaining([originalId, readbackId]));
    expect(scheduledRetrospectives(store, runner as KnowledgeRunner)).toEqual([]);

    const replacement = seedRun(store, blockedRun());
    maintainLearning(store);
    const [next] = scheduledRetrospectives(store, runner as KnowledgeRunner);
    expect(next.work.id).toBe(maintenanceBlockedId(replacement));
    expect(next.eligibility.state).toBe('runnable');
    await next.execute();
    expect(runner).toHaveBeenCalledTimes(2);
});
