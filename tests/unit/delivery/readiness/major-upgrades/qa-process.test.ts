import { afterEach, expect, test, vi } from 'vitest';
import { lifecycleRecorder } from '../../../../../server/workers/lifecycle/recorder';
import { CommandFailure } from '../../../../../server/workers/process';
import { qaProcess, pairedStage, requirePreviousTermination } from '../../../../../server/delivery/readiness/major-upgrades/qa-process';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['failed', 'timeout', 'interrupted', 'surviving-helpers'] as const)('a local %s is derived from settlement, never stderr', async outcome => {
    const rec = lifecycleRecorder(123, async () => '');
    const survivors = outcome === 'surviving-helpers';
    const error = new CommandFailure('unrelated uncertain write', 'uncertain-effect', true, survivors ? 'surviving-subprocesses' : undefined);
    if (outcome === 'timeout') {
        error.timedOut = true;
        rec.signal('term', () => {});
    }
    const signal = survivors || outcome === 'failed' ? null : 'SIGTERM';
    const exit = survivors ? 0 : signal ? null : 1;
    rec.exit(exit, signal);
    rec.close(exit, signal);
    if (survivors) {
        rec.probe({ state: 'alive' });
        rec.signal('term', () => {});
    }
    rec.probe({ state: 'absent', errno: 'ESRCH' });
    const life = await rec.finish(error.category);
    expect(qaProcess(123, life, error, false)).toMatchObject({ outcome, exit, signal, terminated: true });
    expect(qaProcess(456, life, error, false).terminated).toBe(false);
});

test('a still running group blocks new QA, even if the leader exited zero', async () => {
    const rec = lifecycleRecorder(123, async () => '');
    rec.exit(0, null); rec.close(0, null); rec.probe({ state: 'alive' });
    expect(qaProcess(123, await rec.finish('other'), undefined, true)).toMatchObject({ outcome: 'surviving-helpers', terminated: false });
    const f = majorFixture();
    await f.gate(); await f.step();
    const work = f.store.state.workLog!.find(w => w.stage === pairedStage + '-after-test')!;
    Object.assign(work, { status: 'interrupted', processId: 123 });
    const probe = vi.spyOn(process, 'kill').mockReturnValue(true);
    expect(() => requirePreviousTermination(f.store, f.job.id)).toThrow('Confirm termination');
    expect(probe).toHaveBeenCalledWith(-123, 0);
    probe.mockImplementation(() => { throw Object.assign(Error(), { code: 'ESRCH' }); });
    expect(() => requirePreviousTermination(f.store, f.job.id)).not.toThrow();
    work.stage = pairedStage;
    expect(() => requirePreviousTermination(f.store, f.job.id)).toThrow('Confirm termination');
});

test('an interruption before a test checkpoints its group blocks the next assignment', async () => {
    const f = majorFixture(), original = f.delivery.execute;
    const worker = vi.spyOn(f.engine.agents, 'run');
    const execute = vi.fn(async (...args: Parameters<typeof original>) => {
        const [program, command, options] = args;
        if (program !== '/usr/bin/sandbox-exec') return original(...args);
        const work = f.store.state.workLog!.at(-1)!;
        expect(work).toMatchObject({ status: 'running', stage: pairedStage + (command.includes('--test') ? '-before-test' : '-before-install') });
        expect(work.processId).toBeUndefined();
        if (!command.includes('--test')) {
            options!.onSpawn!(999999);
            return '';
        }
        // Model startup recovery after dispatch and before the process-group checkpoint.
        work.status = 'interrupted';
        f.store.save();
        throw new CommandFailure('Local launch interrupted', 'cancelled', true);
    });
    f.delivery.execute = execute;
    await f.gate();
    await expect(f.step()).rejects.toMatchObject({ evidence: { outcome: 'interrupted' } });
    const [install, test] = f.store.state.workLog!.filter(w => w.stage.startsWith(pairedStage));
    expect(install).toMatchObject({ processId: 999999, status: 'completed' });
    expect(test.id).not.toBe(install.id);
    expect(test).toMatchObject({ status: 'interrupted' });
    expect(test.processId).toBeUndefined();
    worker.mockClear();
    execute.mockClear();
    await expect(f.step()).rejects.toThrow('Confirm termination');
    expect(worker).not.toHaveBeenCalled();
    expect(execute).not.toHaveBeenCalled();
});

test('a recorded cancellation before launch leaves no process group to confirm', async () => {
    const f = majorFixture(), original = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (program !== '/usr/bin/sandbox-exec') return original(program, args, options);
        f.engine.agents.active.get('qa')!.abort();
        throw new CommandFailure('Worker cancelled before dispatch', 'cancelled', false);
    };
    await f.gate();
    await expect(f.step()).rejects.toMatchObject({ evidence: { outcome: 'interrupted' } });
    const work = f.store.state.workLog!.at(-1)!;
    expect(work).toMatchObject({ stage: pairedStage + '-before-install', status: 'interrupted', failure: { dispatched: false } });
    expect(work.processId).toBeUndefined();
    expect(() => requirePreviousTermination(f.store, f.job.id)).not.toThrow();
});
