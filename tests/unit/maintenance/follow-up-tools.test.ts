import { expect, test } from 'vitest';
import { followUpTools } from '../../../server/maintenance/follow-up-tools';
import type { WorkTime } from '../../../src/shared';
import { project, tools } from './follow-up-fixture';

const stamp = '2026-10-01T10:00:00Z';
const worker = { sessionId: 'session', startedAt: stamp, endedAt: stamp } as WorkTime;
const inventory = (ops: (number | 'board')[]) => tools(ops, stamp, project.repo, worker.sessionId);

test.each(['no result', 'nested command differs', 'composed command', 'async result', 'wrong exit', 'another working directory', 'bad JSON', 'duplicate result'])(
    'one partial tool does not certify its write or lose a separate comment (%s)', reason => {
        const rows = inventory([17, 18]);
        const [call, event, result] = rows.slice(2, 5).map(row => row.payload);
        if (reason === 'no result') rows.splice(4, 1);
        if (reason === 'nested command differs') event.item.command[2] += ' && true';
        if (reason === 'composed command') call.input += 'text("pretend this is a receipt")';
        if (reason === 'async result') result.output[1].text = JSON.stringify({ session_id: 10 });
        if (reason === 'wrong exit') event.item.exit_code = 1;
        if (reason === 'another working directory') event.item.cwd = 'file:///foreign';
        if (reason === 'bad JSON') result.output[1].text = '{}';
        if (reason === 'duplicate result') rows.splice(5, 0, structuredClone(rows[4]));
        const { calls: [opaque, intact], unboundCalls } = followUpTools(project, worker, rows);
        expect(unboundCalls).toBe(0);
        expect(opaque.receipt).toBeUndefined();
        expect(intact.receipt?.objectId).toBe('1018');
    });

test('a repeated object is ambiguous for both writes', () => {
    expect(followUpTools(project, worker, inventory([17, 17])).calls.every(row => !row.receipt)).toBe(true);
});

test.each(['literal', 'opaque', 'missing completion'])('a repeated result chunk stays ambiguous with a %s sibling', kind => {
    const rows = inventory([17, 18, 19]);
    rows[7].payload.output[1].text = rows[7].payload.output[1].text.replace('chunk-1', 'chunk-0');
    if (kind === 'opaque') rows[5].payload.input = 'opaque wrapper';
    if (kind === 'missing completion') rows.splice(6, 1);
    expect(followUpTools(project, worker, rows).calls.map(row => row.receipt?.objectId)).toEqual([undefined, undefined, '1019']);
});

test.each(['before start', 'after terminal', 'late output', 'early completion event', 'missing terminal'])(
    'only tools inside the original turn can certify a write (%s)', kind => {
        const rows = inventory([17, 18]);
        if (kind === 'before start') rows.splice(4, 0, ...rows.splice(1, 1));
        if (kind === 'after terminal') rows.splice(5, 0, rows.pop()!);
        if (kind === 'late output') rows[4].timestamp = new Date(Date.parse(stamp) + 3000).toISOString();
        if (kind === 'early completion event') rows[3].timestamp = new Date(Date.parse(stamp) - 3000).toISOString();
        if (kind === 'missing terminal') rows.pop();
        const first = ['after terminal', 'missing terminal'].includes(kind) ? '1017' : undefined;
        const second = kind === 'after terminal' ? undefined : '1018';
        expect(followUpTools(project, worker, rows).calls.map(row => row.receipt?.objectId)).toEqual([first, second]);
    });

test.each(['completion', 'output', 'both'])('unbound %s stays visible alongside an intact call', kind => {
    const rows = inventory([17, 18]);
    rows.splice(2, 1);
    if (kind === 'completion') rows.splice(3, 1);
    if (kind === 'output') rows.splice(2, 1);
    const { calls, unboundCalls } = followUpTools(project, worker, rows);
    expect(unboundCalls).toBe(1);
    expect(calls.map(row => row.receipt?.objectId)).toEqual(['1018']);
});

test('a mismatched thread or duplicated call identity cannot be assigned to this worker', () => {
    const rows = inventory([17, 18]);
    rows[3].payload.thread_id = 'another-thread';
    expect(() => followUpTools(project, worker, rows)).toThrow();
    rows[3].payload.thread_id = worker.sessionId;
    rows[5].payload.call_id = rows[2].payload.call_id;
    expect(() => followUpTools(project, worker, rows)).toThrow();
});
