import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CommandFailure } from '../../../../../server/workers/process';
import { lifecycleRecorder } from '../../../../../server/workers/lifecycle/recorder';
import { stoppedDeliveryTitle } from '../../../../../server/conversations/stopped-delivery-title';
import { deliveryRetryDecision } from '../../../../../server/delivery/attempts/delivery-retry';
import { requeuePRReview } from '../../../../../server/scheduling/review-transitions';
import { sha } from '../../../../../server/store/readback-evidence';
import type { EffectIntent, StageResult } from '../../../../../src/shared';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { observeAutomationMerge, routeAutomationMerge } from '../../../../../server/delivery/readiness/automation-merge';
import { CurrentChecksWait } from '../../../../../server/delivery/readiness/github-check-selection';
import * as policy from '../../../../../server/office/project-policy';
import { majorFixture, supplementalFixture } from './fixture';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(cleanupFakes);

async function scheduledMajor(supplemental = false) {
    const f = supplemental ? await supplementalFixture() : majorFixture();
    const { job, delivery, store, pr } = f;
    let checksPending = false;
    const bot = { id: 351979519, login: 'pin-courier[bot]' };
    job.mergeAuthorization = { head: job.head, at: store.clock.now().toISOString() } as typeof job.mergeAuthorization;
    Object.assign(pr, { user: bot });
    Object.assign(pr.base, { repo: pr.head.repo });
    const execute = delivery.execute, api = delivery.api;
    delivery.execute = async (program, args, opts) => {
        if (program === 'gh' && args[1].includes('/pulls/200/commits')) return JSON.stringify([[{
            sha: pr.head.sha, author: bot, committer: { login: 'web-flow' },
            commit: { message: 'bump vite\n\nOffice-Update-Type: major', verification: { verified: true } },
        }]]);
        return execute(program, args, opts);
    };
    delivery.api = async path => {
        if (path.includes('/check-runs')) return { total_count: 1, check_runs: [
            { id: 1, head_sha: pr.head.sha, status: checksPending ? 'queued' : 'completed', conclusion: checksPending ? null : 'success' }] };
        if (path.endsWith('/status')) return { sha: job.head, state: 'pending', total_count: 0, statuses: [] };
        return api(path);
    };
    if (!supplemental) await claimedDelivery(store, job, () => delivery.merge(job));
    expect(job.stage).toBe('validate');
    return { ...f, setChecksPending(value: boolean) { checksPending = value; } };
}

test('a signed green major visits QA and Lead via the scheduled stages before any merge write', async () => {
    const { store, job, delivery } = await scheduledMajor();
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('lead-pr');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stage, job.detail).toBe('merge');
    expect(job.steps.map(s => s.stage)).toEqual(['major-checks', 'major-review']);
    expect(job.mergeAttempt).toBeUndefined();
});

test.each(['merge policy', 'existing PR'])('withdrawing %s blocks validate before QA dispatch', async authority => {
    const { job, store, delivery, engine } = await scheduledMajor(true);
    const steps = structuredClone(job.steps);
    const worker = vi.spyOn(engine.agents, 'run');
    const projectPolicy = authority === 'merge policy' ? vi.spyOn(policy, 'projectPolicy')
        .mockReturnValue(policy.resolveProjectPolicy(store.project, { merge: 'human', handsOff: true })) : undefined;
    if (authority === 'existing PR') job.existingPR = false;
    try {
        await claimedDelivery(store, job, () => delivery.step(job));
        expect(job).toMatchObject({ stage: 'validate', status: 'blocked', detail: expect.stringContaining('major delivery authority') });
        expect(job.steps).toEqual(steps);
        expect(worker).not.toHaveBeenCalled();
        job.steps = [];
        job.branch = 'ordinary-branch';
        job.pr = 201;
        expect(await routeAutomationMerge(delivery, job)).toBe(false);
    } finally { projectPolicy?.mockRestore(); }
});

test('a replacement between claims waits for signed qualification and hosted checks before QA', async () => {
    const { job, store, delivery, engine, live, pr, setChecksPending } = await scheduledMajor(true);
    const head = job.head, step = () => claimedDelivery(store, job, () => delivery.step(job));
    const previous = structuredClone(job.steps[0]);
    const worker = vi.spyOn(engine.agents, 'run');
    store.state.coordination!.merges = { enabled: true, authorizedAt: store.clock.now().toISOString() };
    delete job.mergeAuthorization;
    pr.head.sha = 'f'.repeat(40);
    setChecksPending(true);
    await step();
    expect(job).toMatchObject({ head, stage: 'merge', status: 'watching' });
    expect(job.steps).toEqual([previous]);
    expect(worker).not.toHaveBeenCalled();
    await expect(observeAutomationMerge(delivery, job, pr)).rejects.toBeInstanceOf(CurrentChecksWait);
    expect(job).toMatchObject({ head: pr.head.sha, stage: 'merge', status: 'watching' });
    expect(worker).not.toHaveBeenCalled();
    setChecksPending(false);
    expect(await observeAutomationMerge(delivery, job, pr)).toBe(true);
    expect(job).toMatchObject({ stage: 'merge', status: 'queued' });
    await claimedDelivery(store, job, () => delivery.merge(job));
    expect(job.stage).toBe('validate');
    live.refuse = true;
    await step();
    expect(worker).toHaveBeenCalledTimes(1);
    expect(worker.mock.calls[0][1]).toContain('Use existing tests');
    expect(job.steps[0]).toEqual(previous);
    expect(job.steps[1].supplementalQA).toMatchObject({ number: 1,
        candidate: expect.not.stringContaining(previous.supplementalQA!.candidate) });
});

test('a signed replacement uses existing cases when the supplemental capability is withdrawn', async () => {
    const { job, store, delivery, engine, pr } = await scheduledMajor(true);
    const previous = structuredClone(job.steps[0]);
    const worker = vi.spyOn(engine.agents, 'run');
    vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
    pr.head.sha = 'f'.repeat(40);
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job).toMatchObject({ head: pr.head.sha, stage: 'lead-pr', status: 'queued' });
    expect(job.steps[0]).toEqual(previous);
    expect(job.steps[1]).toMatchObject({ stage: 'major-checks', result: { commit: pr.head.sha } });
    expect(worker).toHaveBeenCalledTimes(1);
    expect(worker.mock.calls[0][1]).toContain('Use existing tests');
    expect(worker.mock.calls[0][1]).not.toContain('fresh supplemental QA proposal');
});

test.each([
    ['lead', 'read release notes', false, false, 'unclassified', 'Major review is incomplete'],
    ['qa', 'inspect files', false, false, 'unclassified', 'Major QA case selection is incomplete'],
    ['lead', 'read release notes', true, false, undefined, 'Migration required'],
    ['qa', 'inspect files', true, false, undefined, 'Migration required'],
    ['qa', 'inspect files', true, true, 'uncertain-effect', 'Unresolved external writes require readback'],
    ['qa', 'edit pull request', false, false, 'uncertain-effect', 'Unresolved external writes require readback'],
] as const)('%s reports %s with blocked result %s and uncertainty %s', async (role, action, blocked, uncertain, kind, detail) => {
    const { store, job, delivery, engine, live } = await scheduledMajor();
    const step = () => claimedDelivery(store, job, () => delivery.step(job));
    if (role === 'lead') await step();
    live.refuse = blocked;
    const original = delivery.execute;
    const sandbox = vi.fn();
    delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec') sandbox();
        return original(program, args, options);
    };
    const receipt = { id: 'reported', action, target: 'fixture', verified: blocked, uncertain, detail: 'Worker observation' };
    const run = engine.agents.run;
    const worker = vi.spyOn(engine.agents, 'run').mockImplementationOnce(async (...args) => {
        expect(args[0]).toBe(role);
        const result = await run(...args);
        (result as StageResult).receipts.push(receipt);
        const work = store.state.workLog!.at(-1)!;
        const dir = resolve(store.dataRoot, 'sessions', work.id);
        const saved = JSON.stringify({ session: work.sessionId, provider: work.provider, result });
        writeFileSync(resolve(dir, 'result.json'), saved);
        writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({
            workerId: work.id, session: work.sessionId, provider: work.provider, resultSha256: sha(saved),
        }));
        return result;
    });
    await step();
    expect(job.status).toBe('blocked');
    expect(job.stop?.kind).toBe(kind);
    expect(job.detail).toContain(detail);
    expect(stoppedDeliveryTitle(job) === job.key + ' · The Office couldn’t finish checking this change').toBe(kind === 'uncertain-effect');
    expect(sandbox).not.toHaveBeenCalled();
    if (kind === 'uncertain-effect') {
        expect(job.steps).toHaveLength(1);
        expect(job.steps[0]).toMatchObject({ stage: 'major-checks-refused', workerId: store.state.workLog!.at(-1)!.id });
        expect(job.steps[0].result).toEqual(await worker.mock.results[0].value);
    } else if (role === 'lead') {
        expect(job.steps.map(s => s.stage)).toEqual(['major-checks']);
        if (!blocked) {
            expect(requeuePRReview(store, job)).toContain('Read-only PR reassessment queued');
            expect(job.status).toBe('queued');
        }
    } else {
        expect(job.steps).toHaveLength(0);
    }
});

test.each([
    ['read diff', false, 'unclassified'],
    ['read diff', true, 'uncertain-effect'],
    ['edit pull request', false, 'uncertain-effect'],
] as const)('a saved lead-pr receipt for %s with uncertainty %s blocks dispatch', async (action, uncertain, kind) => {
    const { store, job, delivery, engine } = await scheduledMajor();
    const step = () => claimedDelivery(store, job, () => delivery.step(job));
    await step();
    expect(job.stage).toBe('lead-pr');
    const receipt = { id: 'saved', action, target: 'fixture', verified: false, uncertain, detail: 'Worker observation' };
    job.steps.push({ stage: 'lead-pr', result: { ...job.steps[0].result, receipts: [{ ...receipt }] } });
    store.save();
    const worker = vi.spyOn(engine.agents, 'run');
    await step();
    expect(job).toMatchObject({ stage: 'lead-pr', status: 'blocked', stop: { kind } });
    expect(job.detail).toContain('Unresolved external writes');
    expect(stoppedDeliveryTitle(job)).toBe(job.key + ' delivery stopped at Sam’s PR review');
    expect(worker).not.toHaveBeenCalled();
    expect(job.steps).toHaveLength(2);
    expect(job.steps[1].result.receipts).toEqual([receipt]);
});

test.each(['before', 'after'] as const)('a stdout-only %s failure is saved and passed to the next authorized worker', async side => {
    const { store, job, delivery, live, pr, engine } = await scheduledMajor();
    const original = delivery.execute, worker = vi.spyOn(engine.agents, 'run');
    const step = () => claimedDelivery(store, job, () => delivery.step(job));
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test') && options?.cwd?.endsWith('/' + side)) {
            options.onSpawn!(999999);
            options.onOutput!('stdout', '# earlier completed test output\n'.repeat(1500));
            options.onOutput!('stdout', 'ok 1 - supports usage\nok 2 - rejects invalid\nnot ok 3 - unrelated sibling\n');
            options.onOutput!('stdout', '  ---\n  message: expected a valid result\n  apiKey=fixture');
            options.onOutput!('stdout', 'PrivateValue\n  ...\n');
            options.onOutput!('stdout', '# later completed test output\n'.repeat(1500));
            throw Object.assign(new CommandFailure('clippedPrivateValue', 'uncertain-effect', true),
                { nativeExitCode: 1, messageFromOutput: true });
        }
        return original(program, args, options);
    };
    await step();
    expect(job).toMatchObject({ stage: 'validate', status: 'blocked', steps: [], stop: { kind: 'local-qa',
        localQA: { step: 'test', side, outcome: 'failed', exit: 1 } } });
    expect(deliveryRetryDecision(store, job, store.clock.now()).state).toBe('none');
    expect(stoppedDeliveryTitle(job)).toContain('Tests failed (exit 1) ' + side);
    const path = resolve(store.dataRoot, 'ticket-work', job.id, job.stop!.localQA!.diagnostic);
    expect(path).not.toContain('.office-scratch');
    expect(existsSync(resolve(path, '../..', side + '.json'))).toBe(false);
    const bytes = readFileSync(path);
    expect(bytes.length).toBeLessThan(70 * 1024);
    const record = JSON.parse(bytes.toString());
    expect(record).toMatchObject({ step: 'test', side, exit: 1, signal: null, group: 999999, terminated: true,
        sha: side === 'before' ? live.base : pr.merge_commit_sha, head: job.head, candidate: expect.stringMatching(/^[a-f0-9]{64}$/),
        executable: expect.stringContaining('node'), packageManager: 'pnpm@12.29.0', runtime: process.version,
        command: expect.arrayContaining(['--test', '--test-reporter=tap', '--test-reporter=./.test-home/events.mjs', 'usage.test.ts']), stderr: '',
        cases: [{ id: 'positive', title: 'supports usage' }, { id: 'negative', title: 'rejects invalid' }] });
    expect(record.stdout.includes('not ok 3 - unrelated sibling\n'), 'saved stdout includes the failing TAP point').toBe(true);
    expect(record.stdout).toContain('expected a valid result');
    expect(record.stdout).toContain('[output truncated]');
    expect(record.stdout).toContain('apiKey=[redacted]');
    expect(record.stdout).not.toContain('fixturePrivateValue');
    expect(record.failureMessage).toBeUndefined();
    expect(record.stdout.length).toBeLessThanOrEqual(64 * 1024);
    delivery.execute = original;
    job.status = 'queued';
    await step();
    expect(worker.mock.calls.at(-1)![1]).toContain(path);
    expect(job.stage, job.detail).toBe('lead-pr');
});

test.each([
    ['spawn /usr/bin/sandbox-exec ENOENT', 'unavailable', null, 'Dependency installation failed to start'],
    ['Worker output limit exceeded', 'interrupted', 'SIGTERM', 'Dependency installation interrupted (SIGTERM)'],
] as const)('the runner error %s is kept in the private diagnostic', async (message, outcome, signal, summary) => {
    const { store, job, delivery } = await scheduledMajor();
    const original = delivery.execute;
    delivery.execute = async (program, args, options) => {
        if (program !== '/usr/bin/sandbox-exec') return original(program, args, options);
        const failure = message + ' apiKey=fixturePrivateValue';
        if (!signal) throw new Error(failure);
        const recorder = lifecycleRecorder(999999, async () => '');
        options!.onSpawn!(999999);
        recorder.signal('term', () => {});
        recorder.exit(null, signal);
        recorder.close(null, signal);
        recorder.probe({ state: 'absent', errno: 'ESRCH' });
        const error = new CommandFailure(failure, 'uncertain-effect', true);
        options!.onLifecycle!((await recorder.finish(error.category))!);
        throw error;
    };
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job).toMatchObject({ status: 'blocked', stop: { kind: 'local-qa', localQA: { outcome, signal } } });
    const path = resolve(store.dataRoot, 'ticket-work', job.id, job.stop!.localQA!.diagnostic);
    expect(path).toMatch(/\/diagnostics\/before-install\.json$/);
    const diagnostic = JSON.parse(readFileSync(path, 'utf8'));
    expect(diagnostic).toMatchObject({ failureMessage: message + ' apiKey=[redacted]', stdout: '', stderr: '', terminated: true });
    expect(job.detail).toContain(summary);
    expect(job.detail).not.toContain(message);
    expect(stoppedDeliveryTitle(job)).toBe(job.key + ' · ' + summary + ' before the major upgrade');
});

function pendingEffect({ store, job }: ReturnType<typeof majorFixture>, status: 'prepared' | 'uncertain'): EffectIntent {
    return {
        id: status === 'uncertain' ? 'original' : 'preparation',
        work: { projectId: store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id,
        operation: 'github-pr-comment', target: job.prUrl, authorization: 'office-harness', payload: {}, expectedState: {},
        status, createdAt: '', dispatchedAt: status === 'prepared' ? '' : store.clock.now().toISOString(),
        verifiedAt: '', receipt: null, error: '', elapsedMs: null,
    };
}

test('a write unsettled during QA owns the stop when the selection is invalid', async () => {
    const f = await scheduledMajor(), { store, job, delivery, engine } = f;
    const effect = pendingEffect(f, 'uncertain'), run = engine.agents.run;
    vi.spyOn(engine.agents, 'run').mockImplementationOnce(async (...args) => {
        const result = await run(...args) as StageResult;
        store.putEffect(effect);
        result.evidence[1].summary = result.evidence[0].summary;
        return result;
    });
    const execute = vi.spyOn(delivery, 'execute');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job).toMatchObject({ status: 'blocked', stop: { kind: 'uncertain-effect' }, steps: [] });
    expect(stoppedDeliveryTitle(job)).toBe(job.key + ' · The Office couldn’t finish checking this change');
    expect(execute.mock.calls.some(([program]) => program === '/usr/bin/sandbox-exec')).toBe(false);
    expect(store.getEffect(effect.id)).toEqual(effect);
});

test.each([
    ['an unsent preparation', ['prepared'], 'unclassified'],
    ['an unsent preparation followed by a dispatched write', ['prepared', 'uncertain'], 'uncertain-effect'],
    ['a dispatched write followed by an unsent preparation', ['uncertain', 'prepared'], 'uncertain-effect'],
] as const)('%s blocks before launching paired QA', async (_label, statuses, kind) => {
    const f = await scheduledMajor(), { store, job, delivery } = f;
    const effects = statuses.map(status => pendingEffect(f, status));
    for (const effect of effects) store.putEffect(effect);
    const execute = vi.spyOn(delivery, 'execute');
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job).toMatchObject({ stage: 'validate', status: 'blocked', stop: { kind } });
    expect(execute.mock.calls.some(([program]) => program === '/usr/bin/sandbox-exec')).toBe(false);
    expect(job.detail).toContain(kind === 'unclassified' ? 'prepared but never dispatched' : 'Unresolved external writes require readback');
    expect(stoppedDeliveryTitle(job) === job.key + ' · The Office couldn’t finish checking this change').toBe(kind === 'uncertain-effect');
    for (const effect of effects) expect(store.getEffect(effect.id)).toEqual(effect);
});

test.each(['prepared', 'uncertain'] as const)('a concurrent %s operation is retained when the local test fails', async status => {
    const f = await scheduledMajor(), { store, job, delivery } = f;
    const original = delivery.execute, effect = pendingEffect(f, status);
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) {
            store.putEffect(effect);
            throw Object.assign(new CommandFailure('local exit', 'uncertain-effect', true), { nativeExitCode: 1 });
        }
        return original(program, args, options);
    };
    await claimedDelivery(store, job, () => delivery.step(job));
    expect(job.stop?.kind).toBe(status === 'uncertain' ? 'uncertain-effect' : 'local-qa');
    expect(stoppedDeliveryTitle(job) === job.key + ' · The Office couldn’t finish checking this change').toBe(status === 'uncertain');
    expect(store.getEffect(effect.id)).toEqual(effect);
    expect(job.steps).toHaveLength(0);
});
