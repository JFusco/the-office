import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { afterEach, expect, test, vi } from 'vitest';
import { spawnCommand, type CommandOptions } from '../../../server/workers/spawn-command';

const childIO = vi.hoisted(() => ({ spawn: vi.fn(), group: vi.fn() }));
vi.mock('node:child_process', async original => ({
    ...await original<typeof import('node:child_process')>(), spawn: childIO.spawn,
}));
vi.mock('../../../server/workers/lifecycle/process-group', () => ({ probeProcessGroup: childIO.group }));

const workerId = 'worker-fixture';
const pid = 841;

afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
});

function fixture(options: CommandOptions = {}) {
    const child = Object.assign(new EventEmitter(), {
        pid, stdin: new PassThrough(), stdout: new PassThrough(), stderr: new PassThrough(),
        exitCode: null, signalCode: null,
    });
    const observer = { spawned: vi.fn(), exited: vi.fn(), drained: vi.fn() };
    childIO.spawn.mockReset().mockReturnValue(child);
    childIO.group.mockReset().mockReturnValue({ state: 'absent' });
    const execute = () => spawnCommand('native-editor-fixture', [], {
        ...options, editorNativeObservation: { workerId, observer },
    });
    return { child, observer, execute };
}

test('the worker records its actual exit separately from final native pipe and group settlement', async () => {
    const accountedSpawn = vi.fn();
    const { child, observer, execute } = fixture({ onSpawn: accountedSpawn });
    const outcome = execute();
    expect(accountedSpawn).toHaveBeenCalledExactlyOnceWith(pid);
    expect(observer.spawned).not.toHaveBeenCalled();
    child.emit('spawn');
    child.stdout.write('fixture output\n');
    child.emit('exit', 0, null);
    expect(observer.spawned).toHaveBeenCalledExactlyOnceWith(workerId, pid);
    expect(observer.exited).toHaveBeenCalledExactlyOnceWith(workerId, pid, 0, null);
    expect(observer.drained).not.toHaveBeenCalled();
    child.emit('close', 0, null);
    await expect(outcome).resolves.toBe('fixture output\n');
    expect(childIO.group).toHaveBeenLastCalledWith(pid);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, true);
});

test.each([
    { code: 7, signal: null },
    { code: null, signal: 'SIGTERM' },
])('preserves the native failure when the observer throws on exit and drain %#', async ({ code, signal }) => {
    const { child, observer, execute } = fixture();
    const observedError = new Error('fixture observer failure');
    observer.exited.mockImplementation(() => { throw observedError; });
    observer.drained.mockImplementation(() => { throw observedError; });
    const outcome = expect(execute()).rejects.toMatchObject({
        message: expect.stringContaining(`native-editor-fixture exited ${code}:`), dispatched: true,
    });
    child.emit('spawn');
    child.emit('exit', code, signal);
    child.emit('close', code, signal);
    await outcome;
    expect(observer.exited).toHaveBeenCalledExactlyOnceWith(workerId, pid, code, signal);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, false);
});

test('a callback failure at clean drain cannot produce a successful editor command', async () => {
    const { child, observer, execute } = fixture();
    observer.drained.mockImplementation(() => { throw new Error('fixture observer failure'); });
    const outcome = expect(execute()).rejects.toMatchObject({
        category: 'uncertain-effect', dispatched: true,
        message: expect.stringContaining('retain the attempt for reconciliation'),
    });
    child.emit('spawn');
    child.emit('exit', 0, null);
    child.emit('close', 0, null);
    await outcome;
    expect(observer.drained).toHaveBeenCalledTimes(1);
});

test('a zero exit with forced straggler cleanup keeps ordinary output and reports an unclean drain', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
    const stragglers = vi.fn();
    const { child, observer, execute } = fixture({ terminateStragglers: true, onStragglersTerminated: stragglers });
    const terminate = vi.spyOn(process, 'kill').mockImplementation(() => {
        childIO.group.mockReturnValue({ state: 'absent' });
        return true;
    });
    childIO.group.mockReturnValue({ state: 'alive' });
    const outcome = execute();
    child.emit('spawn');
    child.stdout.write('fixture output\n');
    child.emit('exit', 0, null);
    child.emit('close', 0, null);
    await vi.advanceTimersByTimeAsync(500);
    expect(observer.drained).not.toHaveBeenCalled();
    expect(terminate).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(550);
    await expect(outcome).resolves.toBe('fixture output\n');
    expect(terminate).toHaveBeenCalledExactlyOnceWith(-pid, 'SIGTERM');
    expect(stragglers).toHaveBeenCalledExactlyOnceWith(pid);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, false);
});
