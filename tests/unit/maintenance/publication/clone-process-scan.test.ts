import { expect, test } from 'vitest';
import { parseCwdHolders, parseProcesses, psRendering } from '../../../../server/maintenance/publication/clone-process-scan';

test('process rows keep each process\'s group and its arguments as ps renders them', () => {
    const rows = parseProcesses('    1     1 /sbin/launchd\n  412   412 /usr/bin/python3 -c \\012import time\\012\n  413   400 \n');
    expect([...rows.values()]).toEqual([
        { pid: 1, pgid: 1, args: '/sbin/launchd' },
        { pid: 412, pgid: 412, args: '/usr/bin/python3 -c \\012import time\\012' },
        { pid: 413, pgid: 400, args: '' },
    ]);
    expect(() => parseProcesses('')).toThrow(/empty/);
    expect(() => parseProcesses('pid pgid args\n')).toThrow(/malformed/);
});

test('holders are the processes working in the clone root or below it, and nothing beside it', () => {
    const raw = ['p10', 'fcwd', 'n/tmp/office-maintenance/editor-1', 'p11', 'n/tmp/office-maintenance/editor-1/repo/src', 'p12', 'n/tmp/office-maintenance/editor-10', 'p13', 'n/'].join('\n');
    expect([...parseCwdHolders(raw, '/tmp/office-maintenance/editor-1')]).toEqual([10, 11]);
    expect(() => parseCwdHolders('n/tmp/x', '/tmp')).toThrow(/malformed/);
    expect(() => parseCwdHolders('p0\nn/tmp', '/tmp')).toThrow(/malformed/);
});

test('ps shows each newline of an argument as \\012', () => {
    expect(psRendering('\nimport time\ntime.sleep(1)\n')).toBe('\\012import time\\012time.sleep(1)\\012');
});
