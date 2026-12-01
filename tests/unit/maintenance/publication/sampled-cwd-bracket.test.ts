import { expect, test } from 'vitest';
import { sampledCwdBracket } from '../../../../server/maintenance/publication/sampled-cwd-bracket';
import type { command } from '../../../../server/workers/process';
import type { ProcessWitness } from '../../../../server/maintenance/publication/process-generation';

const start = 'Sun Nov 29 08:00:00 2026', key = '42@0000000000000001';
const cwd = (holder: boolean) => 'p1\nfcwd\nn/\n' + (holder ? 'p42\nfcwd\nn/fixture/repo\n' : '');
const ps = (exists: boolean, time: string) => '1 1 S ' + start + '\n' + (exists ? '42 42 S ' + time + '\n' : '');

function bracket(selected: boolean, before: string, after: string, active = new Set<string>()) {
    const values = [cwd(selected), before, cwd(true), after], calls: string[] = [], sightings: number[][] = [];
    const execute = (async (program: string) => { calls.push(program); return values.shift()!; }) as typeof command;
    const witness: ProcessWitness = {
        async arm(pids) { calls.push('arm ' + pids.join(',')); },
        async observe(pids) { calls.push('observe ' + pids.join(',')); return { holders: [key], ended: [] }; },
        async close() {},
    };
    const result = sampledCwdBracket(execute, '/fixture', 501, witness, () => 1000, pids => sightings.push([...pids]), active);
    return { result, calls, sightings };
}

test('an existing live obligation can be armed even when its PID is outside the preliminary cwd selection', async () => {
    const f = bracket(false, ps(true, start), ps(true, start), new Set([key]));
    expect(await f.result).toEqual({ holders: [key], ended: [], count: 1 });
    expect(f.calls).toEqual(['lsof', 'arm ', 'ps', 'lsof', 'ps', 'observe 42']);
    expect(f.sightings).toEqual([[], [42]]);
});

test.each([
    ['unarmed', false, ps(true, start), ps(true, start)],
    ['missing before the cwd read', true, ps(false, start), ps(true, start)],
    ['missing after the cwd read', true, ps(true, start), ps(false, start)],
    ['changed during the cwd read', true, ps(true, start), ps(true, 'Sun Nov 29 08:00:01 2026')],
] as const)('an authoritative holder that is %s refuses the bracket', async (_detail, selected, before, after) => {
    const f = bracket(selected, before, after);
    await expect(f.result).rejects.toThrow(/pre-armed/);
    expect(f.sightings.at(-1)).toEqual([42]);
    expect(f.calls).not.toContain('observe 42');
});

test.each(['Mon Nov 29 08:00:00 2026', 'Sun Nov 31 08:00:00 2026', 'Sun Nov 29 35:00:00 2026'])(
    'a malformed printed process time cannot complete an otherwise matching bracket (%s)', async malformed => {
        const f = bracket(true, ps(true, malformed), ps(true, malformed));
        await expect(f.result).rejects.toThrow(/malformed start/);
        expect(f.calls).not.toContain('observe 42');
    });
