import { expect, test, vi } from 'vitest';
import type { command } from '../../../../server/workers/process';
import { verifyEditorLeaderLifetime } from '../../../../server/maintenance/publication/editor-leader-lifetime';

test.each(['Rs', 'Ss', 'I', 'U<'])('accepts a live owned leader after all pending reap callbacks (%s)', async state => {
    const run = vi.fn(async () => `  91  91 ${state}\n`);
    expect(await verifyEditorLeaderLifetime(run as typeof command, 91, () => 850, () => true)).toBe(true);
    expect(run).toHaveBeenCalledExactlyOnceWith('/bin/ps', ['-p', '91', '-o', 'pid=,pgid=,state='], {
        timeout: 850, replaceEnv: { PATH: '/bin:/usr/bin:/usr/sbin:/sbin', LC_ALL: 'C' },
    });
});

test.each(['91 91 Z', '91 91 SEs', '91 91 SsX', '91 91 T', '91 91 ?', '91 92 S',
    '92 91 S', '91 91 S\n91 91 R', '', '91 91 R\n\n'])('refuses an ambiguous leader observation %#', async output => {
    expect(await verifyEditorLeaderLifetime(vi.fn(async () => output) as typeof command, 91, () => 100, () => true)).toBe(false);
});

test('a live-looking replacement PID cannot outrun the queued original child exit', async () => {
    let pending = true;
    const read = vi.fn(async () => {
        setImmediate(() => { pending = false; });
        return '91 91 Ss\n';
    });
    expect(await verifyEditorLeaderLifetime(read as typeof command, 91, () => 100, () => pending)).toBe(false);
});

test('an already delivered exit prevents another PID lookup', async () => {
    const read = vi.fn();
    expect(await verifyEditorLeaderLifetime(read, 91, () => 100, () => false)).toBe(false);
    expect(read).not.toHaveBeenCalled();
});
