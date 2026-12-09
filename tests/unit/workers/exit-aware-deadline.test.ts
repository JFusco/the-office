import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { exitAwareDeadline } from '../../../server/workers/exit-aware-deadline';

beforeEach(() => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setImmediate', 'clearImmediate'] }); });
afterEach(() => { vi.useRealTimers(); });

test('a leader still running at the deadline is stopped once a pending exit has had its turn', () => {
    const stop = vi.fn();
    const deadline = exitAwareDeadline(1000, () => false, stop);
    deadline.expire();
    expect(stop).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(stop).toHaveBeenCalledTimes(1);
});

test('an exit delivered before the check is not stopped on the deadline, and close clears the second one', () => {
    const stop = vi.fn();
    let exited = false;
    const deadline = exitAwareDeadline(1000, () => exited, stop);
    deadline.expire();
    exited = true; // Delivered in the poll phase, before the immediate runs.
    vi.advanceTimersByTime(999);
    deadline.clear();
    vi.advanceTimersByTime(5000);
    expect(stop).not.toHaveBeenCalled();
});

test('an exited leader whose close never comes is stopped after one more deadline, and only once', () => {
    const stop = vi.fn();
    const deadline = exitAwareDeadline(1000, () => true, stop);
    deadline.expire();
    vi.advanceTimersByTime(999);
    expect(stop).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(stop).toHaveBeenCalledTimes(1);
    deadline.expire();
    vi.advanceTimersByTime(5000);
    expect(stop).toHaveBeenCalledTimes(1);
});

test('a command that closed before the check is left alone', () => {
    const stop = vi.fn();
    const deadline = exitAwareDeadline(1000, () => false, stop);
    deadline.expire();
    deadline.clear();
    deadline.expire();
    vi.advanceTimersByTime(5000);
    expect(stop).not.toHaveBeenCalled();
});
