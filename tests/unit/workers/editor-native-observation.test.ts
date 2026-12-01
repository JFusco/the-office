import { expect, test, vi } from 'vitest';
import { monitorEditorNativeCommand } from '../../../server/workers/editor-native-observation';

const workerId = 'worker-fixture';
const pid = 284;
const observerFixture = () => ({ spawned: vi.fn(), exited: vi.fn(), drained: vi.fn() });

test('a positive native observation joins the exact worker, spawn, exit and drain', () => {
    const observer = observerFixture();
    const watch = monitorEditorNativeCommand({ workerId, observer }, pid)!;
    watch.spawned();
    watch.exited(0, null);
    expect(watch.drained(true)).toBe(true);
    expect(observer.spawned).toHaveBeenCalledExactlyOnceWith(workerId, pid);
    expect(observer.exited).toHaveBeenCalledExactlyOnceWith(workerId, pid, 0, null);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, true);
});

test('close alone is insufficient to replace a missing native exit event', () => {
    const observer = observerFixture();
    const watch = monitorEditorNativeCommand({ workerId, observer }, pid)!;
    watch.spawned();
    expect(watch.drained(true)).toBe(true);
    expect(observer.exited).not.toHaveBeenCalled();
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, false);
});

test('a throwing callback cannot allow a later callback to report clean evidence', () => {
    const observer = observerFixture();
    observer.spawned.mockImplementationOnce(() => { throw new Error('fixture observer failure'); });
    const watch = monitorEditorNativeCommand({ workerId, observer }, pid)!;
    watch.spawned();
    watch.exited(0, null);
    expect(watch.drained(true)).toBe(false);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, false);
});

test('a missing observer or known PID installs no child watcher', () => {
    const observer = observerFixture();
    expect(monitorEditorNativeCommand(undefined, pid)).toBeUndefined();
    expect(monitorEditorNativeCommand({ workerId, observer }, undefined)).toBeUndefined();
    expect(observer.spawned).not.toHaveBeenCalled();
});

test('an asynchronous callback cannot be mistaken for synchronous observer evidence', () => {
    const observer = observerFixture();
    observer.exited.mockImplementation(async () => { throw new Error('fixture observer failure'); });
    const watch = monitorEditorNativeCommand({ workerId, observer }, pid)!;
    watch.spawned();
    watch.exited(0, null);
    expect(watch.drained(true)).toBe(false);
    expect(observer.drained).toHaveBeenCalledExactlyOnceWith(workerId, pid, false);
});
