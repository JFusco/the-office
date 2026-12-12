import { expect, test, vi } from 'vitest';
import { Engine } from '../../../server/scheduling/engine';
import { CurrentResultSchema } from '../../../server/workers/stage-result-schema';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { retryReadOnlyStops } from '../../../server/jira-azure/retry-read-only-stop';
import { CommandFailure } from '../../../server/workers/process';
import { exitFailure } from '../../../server/workers/exit-failure';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { consecutiveReadOnlyStops, NO_RESULT_RECEIPT, readOnlyFailure, readOnlyStop } from '../../../server/jira-azure/read-only-stop';
import { jiraReadbackPrompt } from '../../../server/jira-azure/prompts/jira-reads';
import { needsResumeReconciliation } from '../../../server/jira-azure/resume-reconciliation';
import { resumeStep } from '../../../server/jira-azure/resume-step';
import { LEGACY_JIRA_CONNECTION } from '../../../server/office/config';
import type { FailureCategory, Stage, WorkTime } from '../../../src/shared';
import { decision } from './parking/fixtures';
import { DEATH, stoppedRead } from './read-only-stop-fixture';

test('the receipt wording a stopped read is known by is the one the stage runner writes', () => {
    expect(readFileSync(resolve(import.meta.dirname, '../../../server/jira-azure/ticket-stage-runner.ts'), 'utf8')).toContain(`'${NO_RESULT_RECEIPT}'`);
});

test('the worker layer\'s own typing decides what wrote nothing', () => {
    const { work } = stoppedRead();
    const qualifies = (error: Error) => readOnlyFailure(error, {
        ...work,
        failure: error instanceof CommandFailure
            ? { category: error.category, code: error.code, dispatched: error.dispatched, detail: error.message }
            : undefined,
    });
    expect(qualifies(exitFailure('codex', DEATH, true))).toBe(true);
    expect(qualifies(new CommandFailure('codex read timed out; saved observations retained; safe to retry the read', 'transient-read', true))).toBe(true);
    expect(qualifies(new CommandFailure('codex exited 1: usage limit', 'provider-limit', true))).toBe(true);
    expect(qualifies(new CommandFailure('Provider quota wait', 'provider-limit', false))).toBe(false);
    // A writer's exit, a paused worker, processes left behind, and anything that is not a typed worker failure.
    expect(qualifies(exitFailure('codex', DEATH, false))).toBe(false);
    expect(qualifies(new CommandFailure('Worker paused; reconcile any external effects before resuming', 'cancelled', true))).toBe(false);
    expect(qualifies(new CommandFailure('Worker exited with surviving subprocesses; effects require reconciliation', 'uncertain-effect', true, 'surviving-subprocesses'))).toBe(false);
    expect(qualifies(new CommandFailure('helper left running', 'other', true, 'surviving-subprocesses'))).toBe(false);
    expect(qualifies(new Error(DEATH))).toBe(false);
});

test.each([[true, 'saved by an earlier release as an unknown write'], [false, 'saved by this release']])('a stage whose read-only worker died has nothing to reconstruct (legacy %s: %s)', legacy => {
    const { store, t, work } = stoppedRead(legacy);
    expect(readOnlyStop(t, store.state.workLog!)).toBe(work);
    expect(needsResumeReconciliation(t, store.state.workLog!)).toBe(false);
    expect(resumeStep(store, t)).toBe('run-stage');
    // The run made for the resume does not hide the stop while it runs.
    store.state.workLog!.push({ id: 'run-2', ticket: t.key, role: 'pm', stage: 'understand', status: 'running' } as any);
    expect(readOnlyStop(t, store.state.workLog!)).toBe(work);
});

test('anything else keeps today\'s reconciliation', () => {
    const cases: [string, (x: ReturnType<typeof stoppedRead>) => void][] = [
        ['a writer\'s exit', x => { x.work.failure.category = 'uncertain-effect'; }],
        ['processes left behind', x => { x.work.failure.code = 'surviving-subprocesses'; }],
        ['a run that finished', x => { x.work.executionStatus = 'completed'; }],
        ['a timed-out run whose saved result was accepted', x => { x.work.completionAccepted = true; }],
        ['a run that did not fail', x => { x.work.status = 'completed'; delete x.work.failure; }],
        ['a later run of the stage that returned', x => { x.store.state.workLog!.push({ id: 'run-2', ticket: x.t.key, role: 'pm', stage: 'understand', status: 'blocked', executionStatus: 'completed' } as any); }],
        ['a later worker on the ticket failed with an unknown write', x => { x.store.state.workLog!.push({ id: 'run-2', ticket: x.t.key, role: 'pm', stage: 'transition', status: 'failed', failure: { category: 'uncertain-effect', dispatched: true, detail: 'x' } } as any); }],
        ['a result the worker returned', x => { x.t.results.understand!.receipts[0].detail = 'Jira comment could not be read back'; }],
        ['a second receipt', x => { x.t.results.understand!.receipts.push({ id: 'w', action: 'jira-comment', target: x.t.key, verified: false, uncertain: true, detail: '' }); }],
        ['a placeholder written for another failure', x => { x.t.results.understand!.summary = 'Interrupted stage; external effects require reconciliation. Error: something else'; }],
        ['a receipt for another ticket', x => { x.t.results.understand!.receipts[0].target = 'CEC-901'; }],
        ['no saved result', x => { delete x.t.results.understand; }],
        ['another ticket\'s run', x => { x.work.ticket = 'CEC-901'; }],
    ];
    for (const [name, change] of cases) {
        const x = stoppedRead(true);
        change(x);
        expect(readOnlyStop(x.t, x.store.state.workLog!), name).toBeUndefined();
        expect(needsResumeReconciliation(x.t, x.store.state.workLog!), name).toBe(true);
    }
});

test('Sam\'s single revised-approach assessment is never run a second time', () => {
    const x = stoppedRead(true, DEATH, 'code-review');
    Object.assign(x.t, { repairCycle: { phase: 'diagnosis', diagnosisAttempted: true } });
    expect(readOnlyStop(x.t, x.store.state.workLog!)).toBeUndefined();
    expect(needsResumeReconciliation(x.t, x.store.state.workLog!)).toBe(true);
    delete x.t.repairCycle;
    expect(readOnlyStop(x.t, x.store.state.workLog!)).toBe(x.work);
});

test('stops of the stage in a row are counted from the work log and end at a run that returned', () => {
    const { store, t, work } = stoppedRead();
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(1);
    store.state.workLog!.push({ ...work, id: 'run-2' }, { ...work, id: 'run-3', failure: { ...work.failure, category: 'transient-read' } }, { ...work, id: 'run-4', status: 'running', failure: undefined });
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(3);
    store.state.workLog!.splice(2, 0, { ...work, id: 'run-returned', status: 'blocked', executionStatus: 'completed', failure: undefined });
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(2);
    store.state.workLog!.push({ ...work, id: 'run-quota', failure: { ...work.failure, category: 'provider-limit', dispatched: false } });
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(0);
    store.state.workLog!.push({ ...work, id: 'run-provider-limit', failure: { ...work.failure, category: 'provider-limit' } });
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(1);
    store.state.workLog!.push({ ...work, id: 'run-5', failure: { ...work.failure, category: 'uncertain-effect' } });
    expect(consecutiveReadOnlyStops(t, store.state.workLog!)).toBe(0);
});

const live = (t: any) => ({ key: t.key, assignee: LEGACY_JIRA_CONNECTION.account, subtask: false, boardMember: true, status: 'In Progress', statusId: '3', updated: '', existingPrId: t.prId, existingOwner: '', blocker: '' });
const moved = () => decision('', { outcome: 'passed', resolution: null, blocker: '', receipts: [{ id: 'status', action: 'jira-transition', target: 'In Progress', verified: true, uncertain: false, detail: 'Synthetic read-back' }] });

/** Runs the stage with a worker that fails as `error`, the work log holding the failed run as the runtime would leave it. */
async function runFailing(error: Error, category: FailureCategory | undefined,
    { stage = 'understand', dispatched = true, executionStatus, previous, diagnosis = false }:
    { stage?: Stage; dispatched?: boolean; executionStatus?: WorkTime['executionStatus']; previous?: WorkTime['failure']; diagnosis?: boolean } = {}) {
    const { store, t, work } = stoppedRead(false, error.message, stage);
    Object.assign(t, { activity: 'waiting', blocker: '' }); delete t.stop; t.results = {};
    store.state.workLog = previous ? [{ ...work, id: 'run-previous', failure: previous }] : [];
    if (diagnosis) t.repairCycle = {
        owner: 'developer', phase: 'diagnosis', attempts: 2, findingAttempts: {}, pendingFindingIds: [],
        sourceStage: 'code-review', sourceHead: t.commit,
    };
    const engine = new Engine(store);
    engine.jira.verifyStatus = async (_ticket, _target, update) => update;
    engine.agents.transition = vi.fn(async () => moved());
    engine.agents.stage = vi.fn(async () => {
        const contractId = error instanceof CommandFailure ? error.contractId : undefined;
        if (category) store.state.workLog!.push({ ...work, executionStatus, endedAt: store.clock.now().toISOString(),
            failure: { category, dispatched, detail: error.message, contractId } });
        throw error;
    });
    await engine.run(t.key);
    return { store, t, engine };
}

test.each([
    { stage: 'understand', category: undefined },
    { stage: 'implement', category: 'uncertain-effect' },
    { stage: 'understand', category: 'transient-read', executionStatus: 'completed' },
] as const)('a harness read error keeps reconciliation at $stage with worker category $category', async ({ stage, category, ...options }) => {
    const error = new CommandFailure('git read timed out; saved observations retained; safe to retry the read', 'transient-read', true);
    const { t } = await runFailing(error, category, { stage, ...options });
    expect(t.stop?.kind).toBe('uncertain-effect');
    expect(t.blocker).toBe(`Interrupted stage; external effects require reconciliation. ${String(error)}`);
    expect(t.results[stage]!.receipts[0].uncertain).toBe(true);
});

test('a failed revised-approach assessment keeps reconciliation while ordinary code review can run again', async () => {
    const error = exitFailure('codex', DEATH, true);
    const { store, t, engine } = await runFailing(error, 'other', { stage: 'code-review', diagnosis: true });
    expect(engine.agents.transition).not.toHaveBeenCalled();
    expect(t.repairCycle?.diagnosisAttempted).toBe(true);
    expect(t.stop?.kind).toBe('uncertain-effect');
    expect(t.blocker).toBe(`Interrupted stage; external effects require reconciliation. ${String(error)}`);
    expect(t.results['code-review']!.receipts[0].uncertain).toBe(true);
    expect(resumeStep(store, t)).toBe('reconstruct');

    const ordinary = await runFailing(error, 'other', { stage: 'code-review' });
    expect(resumeStep(ordinary.store, ordinary.t)).toBe('run-stage');
});

test.each([
    new CommandFailure('Provider quota wait', 'provider-limit', false),
    Object.assign(new CommandFailure('Provider refused this worker schema', 'other', false), { contractId: 'contract' }),
])('a continuation refused before launch keeps the earlier writer timeout unresolved (%s)', async error => {
    const { store, t } = await runFailing(error, error.category, {
        stage: 'implement', dispatched: false,
        previous: { category: 'uncertain-effect', dispatched: true, detail: 'Writer timed out' },
    });
    expect(t.stop?.kind).toBe('uncertain-effect');
    expect(t.results.implement!.receipts[0].uncertain).toBe(true);
    expect(readOnlyStop(t, store.state.workLog!)).toBeUndefined();
    expect(resumeStep(store, t)).toBe('reconstruct');
});

test.each(['fresh', 'prior writer failure', 'prior transition', 'prior unsettled Effect'])(
    'a local worker stop preserves the actual Jira effect evidence (%s)', async prior => {
        const { store, clock, t, work } = stoppedRead();
        Object.assign(t, { activity: 'waiting', blocker: '', results: {} });
        delete t.stop;
        store.state.workLog = prior === 'prior writer failure'
            ? [{ ...work, id: 'prior-writer', stage: 'implement', failure: { category: 'uncertain-effect', dispatched: true, detail: 'Writer timed out' } }]
            : [];
        if (prior === 'prior transition') t.progressUpdates = [{
            stage: 'understand', target: 'In Progress', at: clock.now().toISOString(),
            result: decision('', { receipts: [{ ...moved().receipts[0], verified: false, uncertain: true }] }),
        }];
        if (prior === 'prior unsettled Effect') store.putEffect({
            id: 'prior-effect', work: { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + t.key },
            attemptId: 'prior-writer', operation: 'jira-transition', target: t.key, authorization: t.runId,
            payload: {}, expectedState: {}, status: 'uncertain', createdAt: '', dispatchedAt: '', verifiedAt: '',
            receipt: null, error: '', elapsedMs: null,
        });
        const execute = vi.fn(async () => { throw new Error('Unexpected dispatch'); });
        const worker = new WorkerRuntime(store, execute), engine = new Engine(store);
        engine.jira.verifyStatus = async (_ticket, _target, update) => update;
        engine.agents.transition = vi.fn(async () => moved());
        engine.agents.stage = (ticket, stage, role) => worker.run(role, 'X'.repeat(1_049_424), CurrentResultSchema, { ticket: ticket.key, stage });
        await engine.run(t.key);

        expect(execute).not.toHaveBeenCalled();
        expect(store.state.workLog!.at(-1)!.failure).toMatchObject({
            dispatched: false, contractId: store.state.workerContracts![0].id,
        });
        expect(t.results.understand!.receipts[0].uncertain).toBe(prior !== 'fresh');
        expect(t.stop).toMatchObject({ kind: prior === 'fresh' ? 'unclassified' : 'uncertain-effect' });
        expect(resumeStep(store, t)).toBe(prior === 'fresh' ? 'run-stage' : 'reconstruct');
        if (prior === 'fresh') expect(t.blocker).toContain('stopped before dispatch');
        clock.advance(300_000);
        const resume = vi.fn(), status = vi.fn(async () => moved());
        expect(await retryReadOnlyStops(store, resume, status)).toEqual([]);
        expect(resume).not.toHaveBeenCalled();
        expect(status).not.toHaveBeenCalled();
    });

test('the stage runner keeps the worker layer\'s typing: a read-only worker\'s death is not saved as an unknown write', async () => {
    const { store, t } = await runFailing(exitFailure('codex', DEATH, true), 'other');
    expect(t).toMatchObject({ stage: 'understand', activity: 'blocked', stop: { kind: 'unclassified' } });
    expect(t.blocker).toBe(`The understand worker stopped before it returned a result. It was a read and wrote nothing; the stage can be run again. Error: ${DEATH}`);
    expect(t.results.understand).toMatchObject({ outcome: 'blocked', summary: t.blocker, receipts: [{ action: 'understand', target: t.key, verified: false, uncertain: false, detail: 'Worker did not return a verified final result' }] });
    expect(readOnlyStop(t, store.state.workLog!)?.id).toBe('run-1');
    expect(resumeStep(store, t)).toBe('run-stage');

    const timeout = await runFailing(new CommandFailure('codex read timed out; saved observations retained; safe to retry the read', 'transient-read', true), 'transient-read');
    expect(timeout.t).toMatchObject({ activity: 'blocked', stop: { kind: 'transient' } });
    expect(timeout.t.results.understand!.receipts[0].uncertain).toBe(false);
    expect(resumeStep(timeout.store, timeout.t)).toBe('run-stage');
});

test('the stage runner still saves a writer\'s exit and an untyped failure as an unknown write', async () => {
    for (const [error, category] of [[exitFailure('codex', DEATH, false), 'uncertain-effect'], [new Error('Feature approval changed'), 'other']] as const) {
        const { store, t } = await runFailing(error, category);
        expect(t).toMatchObject({ activity: 'blocked', stop: { kind: 'uncertain-effect' } });
        expect(t.blocker).toBe(`Interrupted stage; external effects require reconciliation. ${String(error)}`);
        expect(t.results.understand!.receipts[0]).toMatchObject({ uncertain: true, detail: 'Worker did not return a verified final result' });
        if (category === 'uncertain-effect') expect(resumeStep(store, t)).toBe('reconstruct');
    }
});

test('a confirmed reader can report uncertainty about its read without changing the resume step', async () => {
    const detail = 'codex exited 1: uncertain which Jira status field was returned';
    const { store, t } = await runFailing(exitFailure('codex', detail, true), 'other');
    expect(t.stop?.kind).toBe('unclassified');
    expect(t.blocker).toContain(detail);
    expect(t.results.understand!.receipts[0].uncertain).toBe(false);
    expect(resumeStep(store, t)).toBe('run-stage');
});

test.each(['cancelled after dispatch', 'uncertain transition receipt'])('a later PM transition with %s requires reconciliation', async failure => {
    const { store, t, work } = stoppedRead(), engine = new Engine(store);
    engine.agents.stage = vi.fn();
    engine.jira.verifyStatus = async (_ticket, _target, update) => update;
    engine.agents.transition = vi.fn(async () => {
        if (failure === 'cancelled after dispatch') {
            const error = new CommandFailure('Worker paused', 'cancelled', true);
            store.state.workLog!.push({ ...work, id: 'transition-rerun', stage: 'transition', status: 'interrupted',
                failure: { category: error.category, dispatched: error.dispatched, detail: error.message } });
            throw error;
        }
        return decision('', { blocker: 'PM status move could not be verified', receipts: [
            { ...moved().receipts[0], verified: false, uncertain: true },
        ] });
    });
    await engine.run(t.key);
    expect(engine.agents.transition).toHaveBeenCalledOnce();
    expect(engine.agents.stage).not.toHaveBeenCalled();
    expect(t.results.understand!.receipts[0].uncertain).toBe(false);
    // The next resume's successful ownership read does not resolve the missed transition.
    store.state.workLog!.push({ ...work, id: 'ownership-read', stage: 'readback', status: 'completed', executionStatus: 'completed', failure: undefined });
    expect(readOnlyStop(t, store.state.workLog!)).toBeUndefined();
    expect(resumeStep(store, t)).toBe('reconstruct');
    expect(jiraReadbackPrompt(store, t.key)).not.toContain('STOPPED READ:');
});

test('a resume of a stop an earlier release saved as an unknown write runs the stage and reconstructs nothing', async () => {
    const { store, t } = stoppedRead(true), engine = new Engine(store);
    engine.agents.readback = vi.fn(async () => live(t)) as any; engine.agents.reconcile = vi.fn(); engine.agents.stage = vi.fn();
    await engine.resume(t.key, false);
    expect(engine.agents.reconcile).not.toHaveBeenCalled();
    expect(t).toMatchObject({ stage: 'understand', activity: 'waiting', blocker: '' });
    expect(store.state.events.some(event => /^Ticket resumed after live reconciliation: the stage runs$/.test(event.message))).toBe(true);
});
