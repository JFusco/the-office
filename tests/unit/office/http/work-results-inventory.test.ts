import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const head = 'a'.repeat(40), stage = 'implement', branch = 'candidate';
const step = { stage, result: { outcome: 'passed' } };
const job = { id: 'job', key: 'GH-4', requestedAt: iso(-6000), updatedAt: iso(-1000), status: 'completed',
    head, stage, branch, steps: [step] };
const ci = { id: 'ci', branch, head, phase: 'done', startedAt: iso(-3000) };
const writer = { workId: 'writer', stage, accepted: head, at: iso(-2000) };
const collections = [
    { key: 'ciRepairs', valid: ci, conflict: { ...ci, phase: 'diagnose' }, independent: { ...ci, id: 'other', startedAt: iso(-4000) } },
    { key: 'writerRestarts', valid: writer, conflict: { ...writer, accepted: 'b'.repeat(40) },
        independent: { ...writer, workId: 'other', at: iso(-4000) } },
];

it.each(collections)('resolves conflicting $key identities before accepting any copy', async ({ key, valid, conflict, independent }) => {
    const read = (rows: object[]) => projectHistory({ jobs: [{ ...job, [key]: rows }] });
    for (const rows of [[valid, conflict], [conflict, valid]]) {
        const rejected = await read(rows);
        expect(rejected.incidents).toEqual([]);
        expect(rejected.coverage).toMatchObject({ incomplete: true, excluded: 1 });
        expect(await read([valid, ...rows])).toEqual(rejected);
        const mixed = await read([...rows, independent]);
        expect(mixed.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: iso(-4000) }]);
        expect(mixed.coverage.incomplete).toBe(true);
    }
    expect(await read([valid, { ...valid }])).toEqual(await read([valid]));
});

it('withholds conflicting dates and plan kinds while keeping a separate restart', async () => {
    for (const copy of [{ ...ci, startedAt: iso(-4000) }, { ...ci, plan: { kind: 'source' } }]) {
        for (const ciRepairs of [[ci, copy], [copy, ci]]) {
            const earlier = { ...writer, at: iso(-5000) };
            const data = await projectHistory({ jobs: [{ ...job, ciRepairs, writerRestarts: [earlier] }] });
            expect(data.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: earlier.at }]);
            expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
        }
    }
});

function counted<T>(items: T[], read: (i: number) => void) {
    return new Proxy(items, { get(target, key, receiver) {
        if (typeof key === 'string' && /^\d+$/.test(key)) read(Number(key));
        return Reflect.get(target, key, receiver);
    } });
}

it.each(collections)('publishes $key only after the last charged read', async ({ key, valid, conflict }) => {
    for (const records of [[valid], [conflict, valid], [valid, conflict]]) {
        let reads = 0;
        const indices: number[] = [];
        const steps = counted(Array(9998).fill(step), () => reads++);
        const repairs = counted(records, index => indices.push(index));
        const jobs = counted([{ ...job, steps, [key]: repairs }], () => reads++);
        const data = await projectHistory({ jobs });
        const complete = records.length === 1;
        expect(indices).toEqual([records.length - 1]);
        expect(reads + indices.length).toBe(10000);
        expect(data.coverage).toMatchObject({ limited: true, incomplete: !complete, reasons: complete ? [] : ['scan-incomplete'] });
        expect(data.incidents.flatMap(row => row.members.map(m => m.status))).toEqual(
            complete ? [...Array(15).fill('passed'), 'repair'] : [],
        );
    }
});

it('retains a complete CI collection when the restart inventory crosses the cutoff', async () => {
    const jobs = [{ ...job, steps: Array(9997).fill(step), ciRepairs: [ci], writerRestarts: [{ ...writer, workId: 'other' }, writer] }];
    const data = await projectHistory({ jobs });
    expect(data.incidents[0].members.at(-1)).toMatchObject({ status: 'repair', at: ci.startedAt });
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, reasons: ['scan-incomplete'] });
});
