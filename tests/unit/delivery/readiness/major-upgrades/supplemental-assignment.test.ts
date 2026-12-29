import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { CommandFailure } from '../../../../../server/workers/process';
import { cleanupFakes } from '../../support/fake-github';
import { supplementalFixture as start } from './fixture';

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
    writeFileSync(resolve(root, 'supplemental.json'), '{}');
    await expect(gate(true)).rejects.toThrow(/changed/);
});

test('the original refusal stays blocked when the capability is off', async () => {
    const { job } = await start(false);
    expect(job).toMatchObject({ status: 'blocked', steps: [] });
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

test.each(['worker', 'harness'])('a restart after a saved %s recovers evidence before any new QA assignment', async phase => {
    const f = await start(), verify = f.delivery.verifyPR;
    f.delivery.verifyPR = async () => {
        const stage = phase === 'worker' ? 'github-major-checks' : 'harness-major-checks-after-test';
        if (f.store.state.workLog!.some(w => w.stage === stage && w.status === 'completed')) throw Error('restart');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('restart');
    const claim = f.job.steps[0].supplementalQA!.claim;
    f.delivery.verifyPR = verify;
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
    expect(f.job.steps[0].supplementalQA).toMatchObject({ state: 'passed', claim, number: 1 });
    expect(f.live.tasks).toHaveLength(2);
    expect(f.store.state.workLog!.filter(w => w.provider === 'harness').map(w => w.stage)).toEqual([
        'harness-major-checks-before-install', 'harness-major-checks-before-test',
        'harness-major-checks-after-install', 'harness-major-checks-after-test',
    ]);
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

test.each(['install', 'regression'])('a %s stop retains diagnostics for its owner and spends no correction', async kind => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (kind === 'install' ? args.includes('install') : args.includes('--test') && options!.cwd!.endsWith('/after')) {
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
    expect(f.job.steps[0].supplementalQA?.state).toBe('failed');
});

test('a saved failed baseline admits only the remaining correction after restart', async () => {
    const f = await start(), verify = f.delivery.verifyPR, execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) =>
        args.includes('--test') ? 'not ok 1 - invalid fixture' : execute(program, args, options);
    f.delivery.verifyPR = async () => {
        if (f.store.state.workLog!.some(w => w.stage === 'harness-major-checks-before-test' && w.status === 'failed')) throw Error('interrupted');
        return f.pr;
    };
    await expect(f.step()).rejects.toThrow('interrupted');
    f.delivery.verifyPR = verify;
    f.delivery.execute = execute;
    await f.step();
    expect(f.live.tasks).toHaveLength(2);
    expect(f.job.steps.map(row => row.supplementalQA?.state)).toEqual(['failed', 'queued']);
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
});

test('a moved head cannot reuse a pending proposal after requalification', async () => {
    const f = await start();
    const previous = f.job.steps[0].supplementalQA!;
    f.pr.head.sha = 'f'.repeat(40);
    await expect(f.step()).rejects.toThrow(/head expected/);
    expect(f.live.tasks).toHaveLength(1);
    f.job.head = f.pr.head.sha;
    f.live.refuse = true;
    await f.gate();
    await f.step();
    expect(f.job.steps[1].supplementalQA?.candidate).not.toBe(previous.candidate);
    expect(f.job.steps[1].supplementalQA?.number).toBe(1);
    expect(f.live.tasks.at(-1)).toContain('Use existing tests');
});
