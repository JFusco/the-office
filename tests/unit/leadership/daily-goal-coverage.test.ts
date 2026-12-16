import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import type { DailyCTOResult, DailyGoalUpdate, GoalEvidenceRef } from '../../../src/shared';
import { DailyCTO } from '../../../server/leadership/daily-cto';
import { collectCTOFacts } from '../../../server/leadership/cto-collector';
import { applyGoalReview, goalHistory } from '../../../server/leadership/goal-reviews';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { Engine } from '../../../server/scheduling/engine';
import { ControlStore } from '../../../server/store/control-store';
import { Store } from '../../../server/store/store';

const cleanups: (() => void)[] = [];
afterEach(() => { cleanups.splice(0).forEach(cleanup => cleanup()); });
const assessment = (updates: DailyGoalUpdate[] = []): DailyCTOResult => ({
    summary: 'No new completion.', updates, unmapped: [], evidenceRequests: [],
});

/** A real first review anchors the next day's evidence. Only Avery's read-only worker is replaced. */
async function reviewed(withEvidence = true, configure?: (store: Store, job: GoalEvidenceRef) => GoalEvidenceRef[]) {
    let now = '2026-11-02T22:00:00.000Z';
    const clock = { now: () => new Date(now), monotonic: () => 0 };
    const root = mkdtempSync(join(tmpdir(), 'office-goal-coverage-'));
    const store = new Store(':memory:', projectById('brain'), root, clock), control = new ControlStore(':memory:', clock);
    cleanups.push(() => { store.close(); control.close(); rmSync(root, { recursive: true, force: true }); });
    const engine = new Engine(store), daily = new DailyCTO(control, () => [{ store, engine, conversations: {} as never }]);
    store.state.github = { status: 'idle', observedAt: now, error: '', issues: [], prs: [], runs: [] };
    store.state.coordination = coordination();
    const ref = { projectId: 'brain', kind: 'job' as const, id: 'job', version: now, head: 'a'.repeat(40) };
    store.state.coordination.jobs = [{ id: ref.id, key: 'GH-1', status: 'watching', stage: 'lead-pr', head: ref.head, updatedAt: now, steps: [{ stage: 'review', result: { outcome: 'passed', receipts: [] } }] } as never];
    store.state.goals = [{ id: 'one', projectId: 'brain', project: 'Brain', title: 'Delivery', detail: 'All work', priority: 1,
        mapping: 'mapped', requestId: 'human', status: 'active', updatedAt: '2026-11-01T22:00:00.000Z' }];
    const goal = store.state.goals[0], refs = withEvidence ? configure?.(store, ref) ?? [ref] : [];
    const proposal = (): DailyGoalUpdate => ({ projectId: 'brain', goalId: goal.id, expectedUpdatedAt: goal.updatedAt,
        progress: withEvidence ? 'In review.' : 'No evidence yet.', evidence: refs, linkedWork: refs, blockers: [], status: null, rationale: 'Collected facts.' });
    const run = vi.spyOn(engine.ctoAgents, 'run').mockResolvedValueOnce(assessment([proposal()])).mockResolvedValue(assessment());
    daily.collect();
    await daily.pump(daily.pending()!);
    expect(control.list()[0].applied).toEqual(['brain:one']);
    now = '2026-11-03T22:00:00.000Z';
    store.state.github.observedAt = now;
    run.mockClear();
    return { store, control, daily, goal, run, proposal };
}

function interruptedAssessment(store: Store, control: ControlStore, id: string, revision: number, result: DailyCTOResult) {
    control.update(id, revision, next => { next.status = 'interrupted'; next.attemptId = 'attempt'; });
    store.state.workLog = [{ id: 'worker', role: 'cto', stage: 'daily-cto', requestId: 'attempt', sessionId: 'session', status: 'completed' } as never];
    const dir = join(store.dataRoot, 'sessions', 'worker');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'provider.json'), JSON.stringify({ readOnly: true, project: store.project.id, role: 'cto' }));
    writeFileSync(join(dir, 'result.json'), JSON.stringify({ session: 'session', result }));
}

test.each(['omission', 'exact repeat'])('a current, reviewed goal survives %s without a new version or application', async mode => {
    const { store, control, daily, goal, run, proposal } = await reviewed();
    const before = structuredClone(goal);
    if (mode === 'exact repeat') run.mockResolvedValueOnce(assessment([proposal()]));
    daily.collect();
    await daily.pump(daily.pending()!);
    expect(run.mock.calls[0][1]).toContain('"unchangedGoalIds":["one"]');
    expect(control.list()[0]).toMatchObject({ status: 'completed', applied: [], detail: expect.stringContaining('1 goal was unchanged') });
    expect(goal).toEqual(before);
    expect(goalHistory(store)).toHaveLength(1);
});

test('new work on a second goal is assessed while the first goal keeps its evidence and version', async () => {
    const { store, daily, control, goal, run, proposal } = await reviewed();
    const before = structuredClone(goal);
    store.state.goals!.push({ ...goal, id: 'two', progress: undefined });
    daily.collect();
    run.mockResolvedValueOnce(assessment([{ ...proposal(), goalId: 'two', progress: 'New assessment.' }]));
    await daily.pump(daily.pending()!);
    expect(control.list()[0]).toMatchObject({ status: 'completed', applied: ['brain:two'] });
    expect(goal).toEqual(before);
    expect(store.state.goals![1].progress?.note).toBe('New assessment.');
});

test('a material assessment still reaches the normal status and evidence checks', async () => {
    const { control, daily, goal, run, proposal } = await reviewed();
    daily.collect();
    run.mockResolvedValueOnce(assessment([{ ...proposal(), status: 'done' }]));
    await daily.pump(daily.pending()!);
    expect(control.list()[0]).toMatchObject({ status: 'conflicted', conflicts: [expect.stringContaining('lacks scope acceptance')] });
    expect(goal.status).toBe('active');
});

test.each(['no citations', 'human edit', 'different job', 'stale provider', 'provider error', 'legacy receipt'])('an omitted goal is refused with %s', async reason => {
    const { store, control, daily, goal } = await reviewed(reason !== 'no citations');
    if (reason === 'human edit') goal.updatedAt = store.clock.now().toISOString();
    if (reason === 'different job') store.state.coordination!.jobs!.push({ ...store.state.coordination!.jobs![0], id: 'other' });
    if (reason === 'stale provider') store.state.github!.observedAt = '2026-11-02T22:00:00.000Z';
    if (reason === 'provider error') store.state.github!.error = 'Read failed';
    if (reason === 'legacy receipt') store.db.exec("UPDATE goal_review_applications SET body=json_remove(body, '$.reviewFingerprint')");
    daily.collect();
    await daily.pump(daily.pending()!);
    expect(control.list()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('omitted goal brain:one') });
    expect(goalHistory(store)).toHaveLength(1);
});

test.each(['unchanged', 'stale citation', 'duplicate', 'omitted new goal'])('an interrupted review checks coverage on recovery and again before application (%s)', async mode => {
    const { store, control, daily, goal, run, proposal } = await reviewed();
    if (mode === 'omitted new goal') store.state.goals!.push({ ...goal, id: 'two', progress: undefined });
    daily.collect();
    const report = daily.pending()!, before = structuredClone(goal);
    interruptedAssessment(store, control, report.id, report.revision, assessment(mode === 'duplicate' ? [proposal(), proposal()] : []));
    daily.recover();
    if (mode === 'duplicate' || mode === 'omitted new goal') {
        expect(control.get(report.id)).toMatchObject({ status: 'blocked', result: null });
    } else {
        expect(control.get(report.id)?.status).toBe('assessed');
        if (mode === 'stale citation') store.state.coordination!.jobs![0].head = 'b'.repeat(40);
        await daily.pump(daily.pending()!);
        expect(control.get(report.id)?.status).toBe(mode === 'unchanged' ? 'completed' : 'blocked');
    }
    expect(run).not.toHaveBeenCalled();
    expect(goal).toEqual(before);
    expect(goalHistory(store)).toHaveLength(1);
});

test.each(['complete', 'intake detail', 'job detail', 'maintenance error', 'maintenance ledger'])(
    'unchanged coverage requires complete bounded work evidence (%s)', async clipped => {
        const text = (size: number, field: string) => 'x'.repeat(size) + (clipped === field ? 'a' : '');
        const { store, daily, control, goal } = await reviewed(true, (store, job) => {
            store.state.coordination!.jobs![0].detail = text(1500, 'job detail');
            store.state.coordination!.listener.reviews.push({ id: 'intake', key: 'GH-1', status: 'owned', detail: text(1500, 'intake detail') } as never);
            store.state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [{
                id: 'run', startedAt: job.version, status: 'working', stage: 'research', error: text(1500, 'maintenance error'),
                steps: [{ result: { ledger: text(4000, 'maintenance ledger') } }],
            } as never] };
            return [job, { projectId: 'brain', id: 'run', kind: 'maintenance', version: job.version, head: '' }];
        });
        const before = structuredClone(goal);
        const suffix = (value: string) => value.slice(0, -1) + 'b';
        const run = store.state.maintenance!.runs[0];
        if (clipped === 'job detail') {
            const job = store.state.coordination!.jobs![0];
            job.detail = suffix(job.detail);
        }
        if (clipped === 'intake detail') {
            const intake = store.state.coordination!.listener.reviews[0];
            intake.detail = suffix(intake.detail);
        }
        if (clipped === 'maintenance error') run.error = suffix(run.error);
        if (clipped === 'maintenance ledger') run.steps[0].result.ledger = suffix(run.steps[0].result.ledger);
        daily.collect();
        await daily.pump(daily.pending()!);
        expect(control.list()[0]).toMatchObject(clipped === 'complete'
            ? { status: 'completed', applied: [] }
            : { status: 'blocked', detail: expect.stringContaining('omitted goal brain:one') });
        expect(goal).toEqual(before);
        expect(goalHistory(store)).toHaveLength(1);
    },
);

test.each([
    { recover: false, cited: 26, change: true }, { recover: true, cited: 26, change: true },
    { recover: false, cited: 25, change: true }, { recover: true, cited: 25, change: true },
    { recover: false, cited: 25, change: false }, { recover: true, cited: 25, change: false },
])('Azure PR coverage includes the cited row (%j)', async ({ recover, cited, change }) => {
    const now = '2026-11-03T22:00:00.000Z', head = 'a'.repeat(40);
    const clock = { now: () => new Date(now), monotonic: () => 0 };
    const root = mkdtempSync(join(tmpdir(), 'office-azure-goal-'));
    const store = new Store(':memory:', { ...projectById('cec'), goalEvidencePaths: ['/docs/acceptance.md'] }, root, clock);
    const control = new ControlStore(':memory:', clock);
    cleanups.push(() => { store.close(); control.close(); rmSync(root, { recursive: true, force: true }); });
    const engine = new Engine(store), entry = { store, engine, conversations: {} as never };
    const daily = new DailyCTO(control, () => [entry]), worker = vi.spyOn(engine.ctoAgents, 'run').mockResolvedValue(assessment());
    store.state.azure.observedAt = now;
    store.state.azure.prs = Array.from({ length: 26 }, (_, n) => ({
        id: n + 1, title: 'Closed work', status: 'completed', draft: false, source: 'branch', target: 'staging',
        url: 'https://azure.example/pull/' + (n + 1), commit: head, mergeCommit: head, policies: [],
    }));
    const goal = { id: 'one', project: 'CEC', projectId: 'cec', title: 'Delivery', detail: 'All work', priority: 1,
        mapping: 'mapped', requestId: 'human', status: 'active', updatedAt: '2026-11-03T21:00:00.000Z' } as const;
    store.state.goals = [{ ...goal }];
    const ref: GoalEvidenceRef = { projectId: 'cec', kind: 'pr', id: String(cited), version: now, head };
    const prior = collectCTOFacts([entry], now).projects[0];
    expect(prior.pullRequests.prs).toHaveLength(25);
    expect(prior.reviewFingerprint).toMatch(/^[a-f0-9]{64}$/);
    applyGoalReview(store, 'prior', { projectId: 'cec', goalId: goal.id, expectedUpdatedAt: goal.updatedAt, progress: 'Reviewed.',
        blockers: [], evidence: [ref], linkedWork: [ref], status: null, rationale: 'Collected facts.' }, prior.reviewFingerprint);
    const before = structuredClone(store.state.goals[0]);
    daily.collect();
    const report = daily.pending()!;
    if (change) store.state.azure.prs[cited - 1].status = 'abandoned';
    if (recover) {
        interruptedAssessment(store, control, report.id, report.revision, assessment());
        daily.recover();
        expect(worker).not.toHaveBeenCalled();
        if (!change) await daily.pump(daily.pending()!);
    } else await daily.pump(report);
    expect(control.get(report.id)).toMatchObject(change
        ? { status: 'blocked', detail: expect.stringContaining('omitted goal cec:one') }
        : { status: 'completed', applied: [] });
    expect(store.state.goals[0]).toEqual(before);
    expect(goalHistory(store)).toHaveLength(1);
});
