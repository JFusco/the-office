import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { redoBase } from '../../../../../server/delivery/repairs/bot-redo/ledger';
import { CommandFailure } from '../../../../../server/workers/process';
import { lifecycleRecorder } from '../../../../../server/workers/lifecycle/recorder';
import type { EffectIntent } from '../../../../../src/shared';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture, supplementalFixture as start } from './fixture';

afterEach(cleanupFakes);

test('keeps the refusal and verifies both copies, the independent review and final seal', async () => {
    const { job, step, gate, store, delivery } = await start();
    expect(job).toMatchObject({ stage: 'validate', status: 'queued', steps: [
        { result: { outcome: 'blocked' }, supplementalQA: { number: 1, state: 'queued' } },
    ] });
    const execute = delivery.execute, seen: string[] = [];
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) {
            expect(args.join(' ')).not.toContain('(allow network-outbound)');
            seen.push(readFileSync(resolve(options!.cwd!, 'office-qa/probe.test.cjs'), 'utf8'));
        }
        return execute(program, args, options);
    };
    await step();
    expect(seen).toEqual(['isolated test', 'isolated test']);
    expect(job.steps[0].result.blocker).toBe('The rejection case is missing');
    expect(store.state.workLog![0].status).toBe('blocked');
    expect(job.stage).toBe('lead-pr');
    await step();
    expect(new Set(store.state.workLog!.map(w => w.claimId)).size).toBe(3);
    expect(await gate(true)).toBe(false);
    const root = job.steps[1].major!.root;
    expect(JSON.parse(readFileSync(resolve(root, 'before.json'), 'utf8')).runtime).toBe(process.version);
    const attempt = job.steps[0].supplementalQA!, artifacts = attempt.artifacts;
    delete attempt.artifacts;
    await expect(gate(true)).rejects.toThrow('Missing original supplemental pair artifacts');
    attempt.artifacts = artifacts;
    writeFileSync(resolve(root, 'supplemental.json'), '{}');
    await expect(gate(true)).rejects.toThrow(/changed/);
});

test('the original refusal stays blocked when the capability is off', async () => {
    const { job } = await start(false);
    expect(job).toMatchObject({ status: 'blocked', steps: [] });
});

test.each([
    ['finding', 'The upgrade removed a required export'],
    ['blocker', 'The upgrade removed a required export'],
    ['receipt', 'unexpected receipts'],
    ['wrong commit', 'wrong commit'],
])('a passed proposal with a %s stops once and records the reason', async (kind, summary) => {
    const { job, live, step, store, delivery } = await start();
    if (kind === 'finding') live.verdict = {
        findings: [{ id: 'export', summary, expected: 'present', actual: 'missing', attempts: 0, status: 'open', advisory: false }],
    };
    if (kind === 'blocker') live.verdict = { blocker: summary };
    if (kind === 'receipt') live.verdict = {
        receipts: [{ id: 'inspection', action: 'inspect files', target: 'fixture', verified: true, uncertain: false, detail: 'Read only' }],
    };
    if (kind === 'wrong commit') live.verdict = { commit: 'f'.repeat(40) };
    const run = vi.spyOn(delivery, 'execute');
    await step();
    expect(job.status).toBe('blocked');
    expect(job.detail).toContain(summary);
    expect(job.steps[0].supplementalQA).toMatchObject({ state: 'failed', worker: store.state.workLog!.at(-1)!.id });
    expect(job.steps[0].result.blocker).toBe('The rejection case is missing');
    expect(run.mock.calls.some(([program]) => program === '/usr/bin/sandbox-exec')).toBe(false);
    await expect(step()).rejects.toThrow(/already settled/);
    expect(live.tasks).toHaveLength(2);
});

test.each(['live', 'recovered'])('an authenticated failed QA result settles once (%s)', async path => {
    const f = await start();
    const blocker = 'The test cannot demonstrate the required behavior';
    f.live.verdict = { outcome: 'failed', blocker };
    const verify = f.delivery.verifyPR, execute = vi.spyOn(f.delivery, 'execute');
    if (path === 'recovered') {
        f.delivery.verifyPR = async () => {
            if (f.store.state.workLog!.some(w => w.status === 'failed')) throw Error('Provider refresh interrupted');
            return f.pr;
        };
        await expect(f.step()).rejects.toThrow('Provider refresh interrupted');
        expect(f.job.steps[0].supplementalQA?.state).toBe('running');
        f.delivery.verifyPR = verify;
    }
    await f.step();
    const worker = f.store.state.workLog!.at(-1)!;
    expect(worker).toMatchObject({ status: 'failed', executionStatus: 'completed' });
    expect(f.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining(blocker) });
    expect(f.job.steps[0].supplementalQA).toMatchObject({ state: 'failed', worker: worker.id });
    await expect(f.step()).rejects.toThrow(/already settled/);
    expect(f.live.tasks).toHaveLength(2);
    expect(execute.mock.calls.some(([program]) => program === '/usr/bin/sandbox-exec')).toBe(false);
});

test('a corrected proposal uses the second worker after a failed baseline', async () => {
    const { job, step, delivery, live } = await start();
    const execute = delivery.execute;
    delivery.execute = async (program, args, options) => {
        if (args.includes('--test')) {
            options!.onSpawn!(999999);
            options!.onOutput!('stdout', 'not ok 1 - wrong fixture');
            throw Object.assign(new CommandFailure('failed', 'uncertain-effect', true), { nativeExitCode: 1 });
        }
        return execute(program, args, options);
    };
    await step();
    expect(job.steps.map(s => s.supplementalQA?.state)).toEqual(['failed', 'queued']);
    delivery.execute = execute;
    live.proposalText = 'corrected fixture';
    await step();
    expect(live.tasks.at(-1)).toContain('Never require the new version or pin on the baseline');
    expect(live.tasks.at(-1)).toContain('before-test.json');
    expect(live.tasks.at(-1)).toContain('supplemental.json');
    expect(job.stage).toBe('lead-pr');
    expect(job.steps[1].supplementalQA?.number).toBe(2);
    await step();
    expect(job.stage).toBe('merge');
});

test('two fresh assignments exhaust the allowance and preserve every result', async () => {
    const { job, step, live } = await start();
    live.refuse = true;
    await step();
    await step();
    expect(job.steps.map(s => s.supplementalQA?.state)).toEqual(['failed', 'failed', undefined]);
    expect(job.status).toBe('blocked');
    expect(job.detail).toContain('two attempts');
    live.refuse = false;
    live.proposalText = 'a different draft';
    await expect(step()).rejects.toThrow(/already settled/);
    expect(job.steps).toHaveLength(3);
    expect(live.tasks).toHaveLength(3);
});

test('a change during dispatch requalifies the candidate without a second worker', async () => {
    const { job, step, live, delivery, pr, store } = await start();
    delivery.verifyPR = async () => { live.base = 'a'.repeat(40); return pr; };
    await step();
    expect(job.stage).toBe('merge');
    expect(store.state.workLog).toHaveLength(1);
});

test('a granted attempt cannot run after the capability is withdrawn', async () => {
    const { step, store } = await start();
    vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
    await expect(step()).rejects.toThrow(/own/);
    expect(store.state.workLog).toHaveLength(1);
});

test('a migration blocker with a conflicting coverage marker cannot start a proposal', async () => {
    const { job, store } = await start(true, 'Migration required');
    expect(job).toMatchObject({ status: 'blocked', steps: [] });
    expect(store.state.workLog).toHaveLength(1);
});

test('one claim cannot dispatch twice, even if source preparation is interrupted after reservation', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async () => {
        await expect(f.step()).rejects.toThrow(/one QA worker/);
        throw Error('interrupted before dispatch');
    };
    await expect(f.step()).rejects.toThrow(/before dispatch/);
    const attempt = f.job.steps[0].supplementalQA!;
    expect(attempt).toMatchObject({ state: 'running', number: 1 });
    const prior = attempt.claim;
    expect(f.store.state.workLog).toHaveLength(1);
    f.delivery.execute = execute;
    await f.step();
    expect(attempt).toMatchObject({ state: 'passed', number: 1 });
    expect(attempt.claim).not.toBe(prior);
    expect(f.live.tasks).toHaveLength(2);
});

test.each(['worker', 'harness', 'interrupted harness'])('a restart after a saved %s rechecks the original evidence', async phase => {
    const f = await start(), verify = f.delivery.verifyPR;
    const execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('--test') && options?.cwd?.endsWith('/after')) options.onSpawn!(999999);
        return execute(program, args, options);
    };
    f.delivery.verifyPR = async () => {
        const stage = phase === 'worker' ? 'github-major-checks' : 'harness-major-checks-after-test';
        if (f.store.state.workLog!.some(w => w.stage === stage && w.status === 'completed')) throw Error('restart');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('restart');
    const claim = f.job.steps[0].supplementalQA!.claim;
    const interrupted = phase === 'interrupted harness';
    if (interrupted) f.store.state.workLog!.at(-1)!.status = 'interrupted';
    f.delivery.verifyPR = verify;
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
    expect(f.job.steps[0].supplementalQA).toMatchObject({ state: 'passed', number: 1 });
    if (interrupted) expect(f.job.steps[0].supplementalQA?.claim).not.toBe(claim);
    else expect(f.job.steps[0].supplementalQA?.claim).toBe(claim);
    expect(f.live.tasks).toHaveLength(interrupted ? 3 : 2);
    const stages = [
        'harness-major-checks-before-install', 'harness-major-checks-before-test',
        'harness-major-checks-after-install', 'harness-major-checks-after-test',
    ];
    expect(f.store.state.workLog!.filter(w => w.provider === 'harness').map(w => w.stage))
        .toEqual(interrupted ? [...stages, ...stages] : stages);
    await f.step();
    expect(await f.gate(true)).toBe(false);
});

test('a competing ticket claim or a missing prerequisite blocks dispatch', async () => {
    const { store, job, step } = await start();
    const other = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: 'ticket:' + job.key }, 'other', 'validate', 'delivery')!;
    await expect(step()).rejects.toThrow(/own|authority/);
    store.finishClaim(other.id, 'completed');
    job.prerequisites = [{ target: { projectId: store.project.id, kind: 'pr', id: '19' }, condition: 'pr-merged',
        evidence: 'Requires earlier upgrade', observedAt: store.clock.now().toISOString() }];
    await expect(step()).rejects.toThrow(/prerequisite/);
    expect(store.state.workLog).toHaveLength(1);
});

test.each(['settled', 'no settlement', 'corrupt settlement', 'dispatching', 'other write'])(
    'supplemental admission after a same-job Pin Courier redo (%s)', async state => {
        vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'true');
        const f = majorFixture(items => {
            items.splice(0, 2, { ...items[0], id: 'missing-coverage', path: '', url: '', summary: 'Coverage is missing' });
        });
        f.live.refuse = true;
        f.live.blocker = 'Coverage is missing';
        await f.gate();
        const { store, job, pr } = f, adoption = store.state.coordination!.adoptions![0];
        const sha = 'f'.repeat(40), id = redoBase(store, job.pr, sha), at = store.clock.now().toISOString();
        const { id: project, repository } = store.project, route = 'renovate-checkbox';
        const effect: EffectIntent = { id, work: { projectId: project, kind: 'delivery', id: job.id }, attemptId: job.id,
            operation: 'github-pr-body', target: `https://github.com/${repository}/pull/${job.pr}`, authorization: 'office-harness',
            payload: { project, repository, pr: job.pr, sha, adoption: adoption.id, issue: adoption.issue,
                bot: 'pin-courier', branch: job.branch, target: 'main', route, args: [] },
            expectedState: {}, status: state === 'dispatching' ? 'dispatching' : 'uncertain',
            createdAt: at, dispatchedAt: at, verifiedAt: '', receipt: null, error: 'Lost write response', elapsedMs: 0 };
        store.putEffect(effect);
        adoption.redos = [{ sha, pr: job.pr, issue: adoption.issue, bot: 'pin-courier', branch: job.branch,
            issueUrl: `https://github.com/${repository}/issues/${adoption.issue}`, firstSeenAt: at, effectId: id, route }];
        if (state !== 'no settlement') adoption.redos[0].settled = {
            effectId: state === 'corrupt settlement' ? id + ':retry-1' : id, project, repository, pr: job.pr,
            adoption: adoption.id, bot: 'pin-courier', sha, replacement: pr.head.sha, at,
            evidence: 'Qualified replacement with the same native issue link', cause: 'unknown',
        };
        if (state === 'other write') store.putEffect({ ...effect, id: 'unsettled-issue-write' });
        const execute = vi.spyOn(f.delivery, 'execute');
        if (state === 'settled') {
            await f.step();
            expect(job.steps[0].supplementalQA).toMatchObject({ state: 'queued', number: 1 });
            expect(f.live.tasks).toHaveLength(1);
        } else {
            await expect(f.step()).rejects.toThrow(/Unresolved external writes/);
            expect(job.steps).toHaveLength(0);
            expect(f.live.tasks).toHaveLength(0);
        }
        expect(store.getEffect(id)).toEqual(effect);
        expect(execute.mock.calls.map(([program]) => program).every(program => ['/usr/bin/git', '/usr/bin/tar'].includes(program))).toBe(true);
    },
);

test('independent review can refuse an irrelevant control even when both tests passed', async () => {
    const f = await start();
    await f.step();
    f.live.refuse = true;
    f.live.blocker = 'The rejection test never exercises the upgraded feature.';
    await f.step();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'lead-pr' });
    expect(f.job.detail).toContain('never exercises');
    await expect(f.gate(true)).rejects.toThrow(/stale/);
});

test.each(['install', 'regression', 'incomplete after-test'])('a %s stop retains diagnostics for its owner and spends no correction', async kind => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (kind === 'install' ? args.includes('install') : args.includes('--test') && options!.cwd!.endsWith('/after')) {
            if (kind === 'incomplete after-test') return 'ok 1 - supports usage';
            options!.onSpawn!(999999);
            options!.onOutput!('stderr', 'fixture diagnostic');
            throw Object.assign(new CommandFailure('failed', 'uncertain-effect', true), { nativeExitCode: 1 });
        }
        return execute(program, args, options);
    };
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.job.stop).toMatchObject({ kind: 'local-qa', localQA: { step: kind === 'install' ? 'install' : 'test' } });
    expect(f.job.detail).toContain(kind === 'install' ? 'Ellis' : 'Morgan');
    expect(f.job.steps.filter(s => s.supplementalQA)).toHaveLength(1);
    const attempt = f.job.steps[0].supplementalQA!;
    const path = resolve(f.store.dataRoot, 'ticket-work', f.job.id, f.job.stop!.localQA!.diagnostic);
    f.delivery.execute = execute;
    f.job.status = 'queued';
    if (kind === 'install') {
        expect(attempt).toMatchObject({ state: 'queued', number: 1 });
        expect(attempt.claim).toBeUndefined();
        await f.step();
        expect(f.job.stage).toBe('lead-pr');
        expect(f.job.steps.flatMap(s => s.supplementalQA ?? [])).toEqual([expect.objectContaining({ number: 1, state: 'passed' })]);
        expect(readFileSync(path, 'utf8')).toContain('fixture diagnostic');
    } else {
        expect(attempt.state).toBe('failed');
        await expect(f.step()).rejects.toThrow(/already settled/);
        expect(f.live.tasks).toHaveLength(2);
    }
});

test.each([
    ['failed', false], ['failed', true], ['timeout', false],
] as const)('a saved %s baseline is recovered under the original allowance (interrupted row: %s)', async (outcome, interrupted) => {
    const f = await start(), verify = f.delivery.verifyPR, execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test')) return execute(program, args, options);
        if (outcome === 'timeout') throw Object.assign(new CommandFailure('Timed out before launch', 'cancelled', false), { timedOut: true });
        options!.onSpawn!(999999);
        return 'not ok 1 - invalid fixture';
    };
    f.delivery.verifyPR = async () => {
        if (f.store.state.workLog!.some(w => w.stage === 'harness-major-checks-before-test' && w.status === 'failed')) throw Error('interrupted');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('interrupted');
    if (interrupted) f.store.state.workLog!.at(-1)!.status = 'interrupted';
    f.delivery.verifyPR = verify;
    f.delivery.execute = execute;
    await f.step();
    expect(f.live.tasks).toHaveLength(2);
    if (outcome === 'failed') {
        expect(f.job.steps.map(row => row.supplementalQA?.state)).toEqual(['failed', 'queued']);
        expect(f.job.steps[1].supplementalQA?.number).toBe(2);
    } else {
        expect(f.job).toMatchObject({ stage: 'validate', status: 'blocked', detail: expect.stringContaining('Ellis'),
            stop: { kind: 'local-qa', localQA: { side: 'before', step: 'test', outcome } } });
        expect(f.job.steps.at(-1)).toMatchObject({ stage: 'major-checks-refused',
            supplementalEnvironment: { attempt: 1, diagnostic: f.job.stop!.localQA!.diagnostic } });
        expect(f.job.steps[0].supplementalQA).toMatchObject({ number: 1, state: 'queued' });
        f.job.status = 'queued';
    }
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
});

test.each([
    ['failed', false, null],
    ['failed', false, 'diagnostic'],
    ['failed', true, null],
    ['failed', true, 'diagnostic'],
    ['timeout', false, null],
    ['timeout', true, null],
    ['timeout', true, 'process'],
    ['incomplete', true, null],
] as const)('a saved after-side %s is recovered (interrupted row: %s, tampered: %s)', async (outcome, interrupted, tamper) => {
    const f = await start(), execute = f.delivery.execute, run = vi.spyOn(f.engine.agents, 'run');
    f.delivery.execute = async (program, args, options) => {
        if (!args.includes('--test') || !options?.cwd?.endsWith('/after')) return execute(program, args, options);
        if (outcome === 'timeout' && !interrupted)
            throw Object.assign(new CommandFailure('Timed out before launch', 'cancelled', false), { timedOut: true });
        options.onSpawn!(999999);
        if (outcome === 'timeout') {
            const recorder = lifecycleRecorder(999999, async () => '');
            const error = new CommandFailure('Timed out', 'cancelled', true);
            error.timedOut = true;
            recorder.signal('term', () => {});
            recorder.exit(null, 'SIGTERM');
            recorder.close(null, 'SIGTERM');
            recorder.probe({ state: 'absent', errno: 'ESRCH' });
            options.onLifecycle!((await recorder.finish(error.category))!);
            throw error;
        }
        if (outcome === 'incomplete') return 'ok 1 - supports usage';
        throw Object.assign(new CommandFailure('Regression', 'uncertain-effect', true), { nativeExitCode: 1 });
    };
    f.delivery.verifyPR = async () => {
        if (f.store.state.workLog!.some(w => w.stage === 'harness-major-checks-after-test' && w.status === 'failed'))
            throw Error('Provider refresh interrupted');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('Provider refresh interrupted');
    const attempt = f.job.steps[0].supplementalQA!;
    const worker = f.store.state.workLog!.find(w => w.claimId === attempt.claim && w.stage === 'github-major-checks')!;
    const diagnostic = resolve(attempt.root!, 'diagnostics/after-test.json');
    const checkpoint = f.store.state.workLog!.at(-1)!;
    if (interrupted) checkpoint.status = 'interrupted';
    if (tamper === 'process') checkpoint.processId = 999998;
    if (tamper === 'diagnostic') {
        const saved = JSON.parse(readFileSync(diagnostic, 'utf8'));
        writeFileSync(diagnostic, JSON.stringify({ ...saved, stdout: 'replacement' }));
    }
    f.delivery.verifyPR = async () => f.pr;
    if (tamper) await expect(f.step()).rejects.toThrow(tamper === 'process' ? /command checkpoint/ : /artifact changed/);
    else {
        await f.step();
        const environment = outcome === 'timeout';
        expect(f.job).toMatchObject({ stage: 'validate', status: 'blocked', detail: expect.stringContaining(environment ? 'Ellis' : 'Morgan'),
            stop: { kind: 'local-qa', localQA: { side: 'after', outcome, diagnostic: expect.stringContaining('after-test.json') } } });
        expect(f.job.steps.at(-1)).toMatchObject({ stage: 'major-checks-refused', workerId: worker.id,
            result: await run.mock.results[0].value });
        expect(f.job.steps.at(-1)?.supplementalEnvironment).toEqual(environment
            ? { attempt: 1, diagnostic: f.job.stop!.localQA!.diagnostic } : undefined);
        expect(attempt).toMatchObject({ number: 1, state: environment ? 'queued' : 'failed' });
    }
    expect(f.live.tasks).toHaveLength(2);
    expect(f.store.state.workLog!.filter(w => w.provider === 'harness')).toHaveLength(4);
});

test.each([
    ['before', false, 'failed', false], ['before', true, 'failed', false], ['after', false, 'failed', false], ['after', true, 'failed', false],
    ['before', false, 'failed', true], ['after', false, 'failed', true],
    ['before', false, 'unavailable', false], ['before', true, 'unavailable', false],
    ['after', false, 'unavailable', false], ['after', true, 'unavailable', false],
] as const)('a saved %s installation failure goes to IT (changed diagnostic: %s, outcome: %s, interrupted row: %s)', async (side, tamper, outcome, interrupted) => {
    const f = await start(), execute = f.delivery.execute, run = vi.spyOn(f.engine.agents, 'run');
    const diagnostic = `diagnostics/${side}-install.json`;
    f.delivery.execute = async (program, args, options) => {
        if (outcome === 'unavailable') {
            const result = await execute(program, args, options);
            if (program === '/usr/bin/tar' && args.at(-1)?.endsWith(side))
                writeFileSync(resolve(options!.cwd!, args.at(-1)!, 'package.json'), '{"packageManager":"pnpm@0.0.1"}');
            return result;
        }
        if (!args.includes('install') || !options?.cwd?.endsWith('/' + side)) return execute(program, args, options);
        options.onSpawn!(999999);
        throw Object.assign(new CommandFailure('Frozen install failed', 'uncertain-effect', true), { nativeExitCode: 1 });
    };
    f.delivery.verifyPR = async () => {
        if (f.job.steps[0].supplementalQA?.artifacts?.[diagnostic])
            throw Error('Provider refresh interrupted');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('Provider refresh interrupted');
    const attempt = f.job.steps[0].supplementalQA!;
    const worker = f.store.state.workLog!.find(w => w.claimId === attempt.claim && w.stage === 'github-major-checks')!;
    if (interrupted) f.store.state.workLog!.at(-1)!.status = 'interrupted';
    if (tamper) writeFileSync(resolve(attempt.root!, diagnostic), '{}');
    f.delivery.verifyPR = async () => f.pr;
    if (tamper) await expect(f.step()).rejects.toThrow(/artifact changed/);
    else {
        await f.step();
        expect(f.job).toMatchObject({ stage: 'validate', status: 'blocked', detail: expect.stringContaining('Ellis'),
            stop: { kind: 'local-qa', localQA: { side, step: 'install', outcome, diagnostic: expect.stringContaining(diagnostic) } } });
        expect(f.job.steps.filter(s => s.supplementalEnvironment)).toEqual([
            expect.objectContaining({ stage: 'major-checks-refused', workerId: worker.id, result: await run.mock.results[0].value,
                supplementalEnvironment: { attempt: 1, diagnostic: f.job.stop!.localQA!.diagnostic } }),
        ]);
        expect(attempt).toMatchObject({ number: 1, state: 'queued' });
    }
    expect(f.live.tasks).toHaveLength(2);
    const commands = (side === 'before' ? 0 : 2) + (outcome === 'failed' ? 1 : 0);
    expect(f.store.state.workLog!.filter(w => w.provider === 'harness')).toHaveLength(commands);
});

test.each(['runtime', 'packageManager', 'output', 'restart'] as const)('a replaced supplemental receipt fails acceptance (%s)', async field => {
    const f = await start();
    f.delivery.verifyPR = async () => {
        if (f.store.state.workLog!.some(w => w.stage === 'harness-major-checks-after-test' && w.status === 'completed')) {
            if (field === 'restart') throw Error('Provider refresh interrupted');
            const path = resolve(f.job.steps[0].supplementalQA!.root!, 'after.json');
            writeFileSync(path, JSON.stringify({ ...JSON.parse(readFileSync(path, 'utf8')), [field]: 'changed evidence' }));
        }
        return f.pr;
    };
    if (field === 'restart') {
        await expect(f.step()).rejects.toThrow('Provider refresh interrupted');
        f.delivery.verifyPR = async () => f.pr;
        const path = resolve(f.job.steps[0].supplementalQA!.root!, 'before.json');
        writeFileSync(path, JSON.stringify({ ...JSON.parse(readFileSync(path, 'utf8')), output: 'changed output' }));
    }
    await expect(f.step()).rejects.toThrow(/artifact changed/);
    expect(f.job.steps.some(s => s.major)).toBe(false);
    expect(f.live.tasks).toHaveLength(2);
});

test('a baseline diagnostic changed before first admission cannot spend a correction', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) =>
        args.includes('--test') ? 'not ok 1 - invalid fixture' : execute(program, args, options);
    f.delivery.verifyPR = async () => {
        if (f.store.state.workLog!.some(w => w.stage === 'harness-major-checks-before-test' && w.status === 'failed')) {
            const path = resolve(f.job.steps[0].supplementalQA!.root!, 'diagnostics/before-test.json');
            writeFileSync(path, JSON.stringify({ ...JSON.parse(readFileSync(path, 'utf8')), stdout: 'changed output' }));
        }
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow(/artifact changed/);
    expect(f.job.steps).toHaveLength(1);
});

test.each(['worker', 'harness'])('a head change during %s returns to observation without QA credit', async phase => {
    const f = await start();
    const head = f.job.head;
    f.delivery.verifyPR = async () => {
        const stage = phase === 'worker' ? 'github-major-checks' : 'harness-major-checks-after-test';
        if (f.store.state.workLog!.some(w => w.stage === stage && w.status === 'completed')) f.pr.head.sha = 'f'.repeat(40);
        return f.pr;
    };
    await f.step();
    expect(f.job).toMatchObject({ head, stage: 'merge', status: 'watching' });
    expect(f.job.steps[0].supplementalQA?.state).toBe('running');
    expect(f.job.steps.some(s => s.major)).toBe(false);
});

test.each(['failed', 'running', 'stopping'] as const)('a %s worker without a result is handled under the original allowance', async status => {
    const f = await start(), run = f.engine.agents.run;
    const spy = vi.spyOn(f.engine.agents, 'run').mockImplementationOnce(async (...args) => {
        await run(...args);
        const worker = f.store.state.workLog!.at(-1)!;
        worker.status = status;
        delete worker.executionStatus;
        for (const name of ['result.json', 'execution-completion.json'])
            rmSync(resolve(f.store.dataRoot, 'sessions', worker.id, name));
        throw Error('Worker transport ended');
    });
    await expect(f.step()).rejects.toThrow('Worker transport ended');
    if (status !== 'failed') {
        await expect(f.step()).rejects.toThrow(/original worker (running|stopping)/);
        expect(spy).toHaveBeenCalledTimes(1);
        return;
    }
    await f.step();
    expect(spy).toHaveBeenCalledTimes(2);
    expect(f.job.stage).toBe('lead-pr');
    expect(f.job.steps[0].supplementalQA).toMatchObject({ number: 1, state: 'passed' });
});

test.each([false, true])('an invalid proposal admits one correction and optionally exhausts it (%s)', async exhaust => {
    const f = await start();
    f.live.proposalText = 'x'.repeat(24_001);
    await f.step();
    expect(f.job.steps.map(s => s.supplementalQA?.state)).toEqual(['failed', 'queued']);
    if (!exhaust) f.live.proposalText = 'corrected fixture';
    await f.step();
    expect(f.live.tasks.at(-1)).toContain('Expected one bounded supplemental test proposal');
    if (exhaust) {
        expect(f.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('after two attempts') });
        expect(f.job.steps.map(s => s.supplementalQA?.state)).toEqual(['failed', 'failed', undefined]);
        expect(f.job.steps.slice(1).map(s => s.result.outcome)).toEqual(['passed', 'passed']);
        await expect(f.step()).rejects.toThrow(/already settled/);
        expect(f.live.tasks).toHaveLength(3);
    } else {
        expect(f.job.stage).toBe('lead-pr');
        await f.step();
        expect(await f.gate(true)).toBe(false);
    }
});

test.each(['pause', 'drain'] as const)('a %s during before-install follows the existing claim policy', async action => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('install') && options?.cwd?.endsWith('/before')) {
            if (action === 'pause') f.store.state.paused = true;
            else f.store.state.draining = true;
        }
        return execute(program, args, options);
    };
    if (action === 'pause') {
        await expect(f.step()).rejects.toThrow(/paused/i);
        f.store.state.paused = false;
        expect(f.store.state.workLog!.filter(w => w.provider === 'harness')).toHaveLength(1);
        f.delivery.execute = execute;
        await f.step();
        expect(f.store.state.workLog!.filter(w => w.provider === 'harness')).toHaveLength(5);
    } else await f.step();
    expect(f.job.stage).toBe('lead-pr');
    expect(f.job.steps[0].supplementalQA).toMatchObject({ number: 1, state: 'passed' });
});

test.each(['refusal', 'proposal'])('a drain after the saved %s allows the claimed assignment to settle', async phase => {
    const f = phase === 'proposal' ? await start() : majorFixture(items => {
        items.splice(0, 2, { ...items[0], id: 'missing-coverage', path: '', url: '', summary: 'Coverage is missing' });
    });
    if (phase === 'refusal') {
        vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'true');
        f.live.refuse = true;
        f.live.blocker = 'Coverage is missing';
        await f.gate();
    }
    const run = f.engine.agents.run;
    vi.spyOn(f.engine.agents, 'run').mockImplementationOnce(async (...args) => {
        const result = await run(...args);
        f.store.state.draining = true;
        return result;
    });
    await f.step();
    expect(f.job.steps[0].supplementalQA?.state).toBe(phase === 'refusal' ? 'queued' : 'passed');
    expect(f.job.stage).toBe(phase === 'refusal' ? 'validate' : 'lead-pr');
});

test.each([false, true])('the initial refusal survives a read failure (worker proof changed: %s)', async tamper => {
    vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'true');
    const f = majorFixture(items => {
        items.splice(0, 2, { ...items[0], id: 'missing-coverage', path: '', url: '', summary: 'Coverage is missing' });
    });
    f.live.refuse = true;
    f.live.blocker = 'Coverage is missing';
    await f.gate();
    f.delivery.verifyPR = async () => { throw Error('Provider read unavailable'); };
    await expect(f.step()).rejects.toThrow('Provider read unavailable');
    const worker = f.store.state.workLog!.at(-1)!;
    expect(f.job.steps[0]).toMatchObject({ workerId: worker.id, supplementalRefusal: expect.any(Object) });
    expect(f.job.steps[0].supplementalQA).toBeUndefined();
    if (tamper) writeFileSync(resolve(f.store.dataRoot, 'sessions', worker.id, 'result.json'), '{}');
    f.delivery.verifyPR = async () => f.pr;
    if (tamper) await expect(f.step()).rejects.toThrow(/completed worker proof/);
    else {
        await f.step();
        expect(f.job.steps).toEqual([expect.objectContaining({ workerId: worker.id,
            supplementalQA: expect.objectContaining({ origin: worker.id, number: 1 }) })]);
        expect(f.job.steps[0].supplementalRefusal).toBeUndefined();
    }
    expect(f.live.tasks).toHaveLength(1);
});
