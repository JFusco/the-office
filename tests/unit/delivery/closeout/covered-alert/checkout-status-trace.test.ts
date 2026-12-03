import { expect, test } from 'vitest';
import { assertCompleteStatusTrace } from '../../../../../server/delivery/closeout/covered-alert/checkout-status-trace';

const argv = ['/trusted/git', 'status', '--porcelain'];
const before = [
    { event: 'version', evt: '2' },
    { event: 'start', argv },
    { event: 'cmd_name', name: 'status' },
];
const after = [{ event: 'exit', code: 0 }, { event: 'atexit', code: 0 }];
const apple = [{ event: 'version', evt: '3' }, ...before.slice(1)];
const telemetry = { event: 'data_json', category: 'trace2', key: 'fixture', value: { elapsed: 1 } };
const trace = (rows: Record<string, unknown>[]) => rows.map(row => JSON.stringify({ ...row, sid: 'fixture' })).join('\n') + '\n';

test('accepts one complete Trace2 status session with passive progress', () => {
    expect(() => assertCompleteStatusTrace(trace([...before, { event: 'data' }, ...after]), argv)).not.toThrow();
});

test('accepts Apple Git v3 status with passive telemetry before terminal atexit', () => {
    expect(() => assertCompleteStatusTrace(trace([...apple, after[0], telemetry, after[1]]), argv)).not.toThrow();
});

test.each(['child_start', 'child_exit', 'exec', 'exec_result'])('refuses a successful fallback after a %s event', event => {
    expect(() => assertCompleteStatusTrace(trace([...before, { event }, ...after]), argv)).toThrow(/attempted a subprocess/);
    expect(() => assertCompleteStatusTrace(trace([...apple, after[0], { event }, after[1]]), argv)).toThrow(/attempted a subprocess/);
});

test.each([
    { reason: 'partial last record', input: trace([...before, ...after]).slice(0, -1) },
    { reason: 'missing last record', input: trace([...before, after[0]]) },
    { reason: 'wrong command', input: trace([before[0], { event: 'start', argv: ['other'] }, before[2], ...after]) },
    { reason: 'wrong process', input: trace([...before, { event: 'data' }, ...after]).replace('"event":"data","sid":"fixture"', '"event":"data","sid":"other"') },
    { reason: 'diagnostic output', input: 'checkout-specific detail\n' + trace([...before, ...after]) },
    { reason: 'command warning', input: trace([...before, { event: 'error' }, ...after]) },
    { reason: 'exit failure', input: trace([...before, { event: 'exit', code: 1 }, after[1]]) },
    { reason: 'unknown Trace2 version', input: trace([{ event: 'version', evt: '4' }, ...apple.slice(1), ...after]) },
    { reason: 'v2 post-exit telemetry', input: trace([...before, after[0], telemetry, after[1]]) },
    { reason: 'v3 duplicate exit', input: trace([...apple, after[0], after[0], after[1]]) },
    { reason: 'v3 command warning in the epilogue', input: trace([...apple, after[0], { event: 'error' }, after[1]]) },
    { reason: 'v3 wrong telemetry session', input: trace([...apple, after[0], telemetry, after[1]])
        .replace('"sid":"fixture"}\n{"event":"atexit"', '"sid":"foreign"}\n{"event":"atexit"') },
    { reason: 'v3 extra telemetry', input: trace([...apple, after[0], telemetry, telemetry, after[1]]) },
    { reason: 'v3 telemetry after atexit', input: trace([...apple, ...after, telemetry]) },
])('refuses $reason without exposing the native output', ({ input }) => {
    expect(() => assertCompleteStatusTrace(input, argv)).toThrow(/complete helper-free cleanliness/);
});
