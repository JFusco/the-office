import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const head = 'a'.repeat(40), other = 'b'.repeat(40), stage = 'implement', branch = 'candidate';
const job = {
    id: 'job', key: 'GH-5', status: 'completed', head, stage, branch, worktree: 'work', pr: 2,
    requestedAt: iso(-9000), updatedAt: iso(-1000), steps: [{ stage, result: { outcome: 'passed' } }],
};
const ci = { id: 'ci', branch, head, phase: 'done', startedAt: iso(-3000) };
const writer = { workId: 'writer', stage, accepted: head, at: iso(-4000) };
const at = iso(-5000);
const binding = { stage, head, job: job.id, branch, worktree: job.worktree, pr: job.pr, stop: at };
const retry = { stage, head, binding, nextAt: '' };
const project = (fields: object) => projectHistory({ jobs: [{ ...job, ...fields }] });
const bound = (fields: object, changes = {}) => project({ stop: { at }, retry: { ...retry, ...fields }, ...changes });

it.each([
    { repairCycle: { attempts: 0, pendingFindingIds: ['pending'] } }, { repairCycle: { attempts: 1 } },
    { repairCycle: { attempts: 1, pendingFindingIds: ['pending'], sourceHead: head } },
])('requires dated corroboration for undated repair metadata %j', async fields => {
    expect((await project(fields)).incidents).toEqual([]);
    const stopped = await project({ ...fields, status: 'blocked' });
    expect(stopped.incidents[0].members.map(row => row.status)).toEqual(['passed', 'blocked']);
    const data = await project({ ...fields, ciRepairs: [ci] });
    expect(data.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: ci.startedAt }]);
});

it.each([
    { ciRepairs: [{}] }, { writerRestarts: [{}] }, { ciRepairs: [null] }, { writerRestarts: [null] },
    ...[{ id: '' }, { head: other }, { branch: 'other' }, { repairedHead: other }, { head: 'invalid', repairedHead: head },
        { phase: 'diagnose' }, { phase: 'apply' }, { phase: 'publish' }, { phase: 'blocked' }, { phase: 'unknown' }]
        .map(fields => ({ ciRepairs: [{ ...ci, ...fields }] })),
    ...[{ workId: '' }, { stage: 'update-base' }, { accepted: other }, { accepted: 'bad' }]
        .map(fields => ({ writerRestarts: [{ ...writer, ...fields }] })),
])('withholds malformed, pending or unrelated repair evidence %j', async fields => {
    const data = await project(fields);
    expect(data.incidents).toEqual([]);
    expect(data.coverage.incomplete).toBe(true);
});

it.each(['', 'bad', false, 0, iso(-9001), iso(-999), iso(1), iso(-90 * 86400000 - 1)])('validates record time independently of the job update (%j)', async time => {
    const data = await project({ ciRepairs: [{ ...ci, startedAt: time }], writerRestarts: [{ ...writer, at: time }] });
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 2 });
});

it('uses the actual recovery date for an accepted writer restart or completed head replacement', async () => {
    const restarted = await project({ writerRestarts: [writer] });
    expect(restarted.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: writer.at }]);
    expect(restarted.coverage.incomplete).toBe(false);
    const replaced = await project({ ciRepairs: [{ ...ci, head: other, repairedHead: head }], writerRestarts: [writer] });
    expect(replaced.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: ci.startedAt }]);
    expect(replaced.coverage.incomplete).toBe(false);
});

it('withholds a restart when the worker inventory contradicts or cannot establish its association', async () => {
    const work = { id: writer.workId, requestId: job.id, ticket: job.key, status: 'interrupted',
        stage: 'github-implement', startedAt: job.requestedAt, endedAt: at };
    const jobs = [{ ...job, writerRestarts: [writer] }];
    const foreign = { ...work, requestId: 'unrelated' };
    const truncated = [foreign, ...Array(10000).fill({ id: 'filler' }), work];
    for (const workLog of [[foreign], [work, foreign], [{ ...work, stage: 'github-review' }],
        [{ ...work, endedAt: iso(-3999) }], [{ ...work, startedAt: iso(-4999) }], truncated]) {
        const data = await projectHistory({ jobs, workLog });
        expect(data.incidents).toEqual([]);
        expect(data.coverage).toMatchObject({ incomplete: true, limited: workLog.length > 10000 });
    }
    const valid = await projectHistory({ jobs, workLog: [work] });
    expect(valid.incidents[0].members).toMatchObject([{ status: 'passed' }, { status: 'repair', at: writer.at }]);
    const independent = await projectHistory({ jobs: [{ ...jobs[0], status: 'blocked', ciRepairs: [ci] }], workLog: truncated });
    expect(independent.incidents[0].members).toMatchObject([
        { status: 'passed' }, { status: 'blocked' }, { status: 'repair', at: ci.startedAt },
    ]);
});

it('retains dated CI and writer events exactly at the age limit even on an older request', async () => {
    const boundary = -90 * 86400000;
    for (const offset of [boundary - 1, boundary]) {
        const time = iso(offset);
        const data = await project({ requestedAt: iso(boundary - 2), steps: [],
            ciRepairs: [{ ...ci, startedAt: time }], writerRestarts: [{ ...writer, at: time }] });
        expect(data.incidents.flatMap(row => row.members)).toEqual(offset === boundary
            ? [{ source: 'worker', at: time, status: 'repair', fallback: true, findings: [] }] : []);
        expect(data.coverage.excluded).toBe(offset === boundary ? 0 : 2);
    }
});

it.each(['ciRepairs', 'writerRestarts'])('charges %s before using the last available record', async key => {
    for (const fits of [true, false]) {
        let reads = 0;
        const records = new Proxy([key === 'ciRepairs' ? ci : writer], { get(target, field, receiver) {
            if (field === '0') reads++;
            return Reflect.get(target, field, receiver);
        } });
        const data = await project({ steps: Array(fits ? 9998 : 9999).fill(job.steps[0]), [key]: records });
        expect(reads).toBe(Number(fits));
        expect(data.incidents.flatMap(row => row.members.map(m => m.status))).toEqual(fits ? [...Array(15).fill('passed'), 'repair'] : []);
        expect(data.coverage).toMatchObject({ limited: true, incomplete: !fits, reasons: fits ? [] : ['scan-incomplete'] });
    }
});

it.each([{ pr: 3 }, { branch: 'other' }, { worktree: 'other' }])('rejects a retry with contradictory candidate fields %j', async fields => {
    const data = await bound({ binding: { ...binding, ...fields } });
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it.each([iso(-9001), iso(-999), iso(-90 * 86400000 - 1)])('requires a retained stop within the job interval %s', async stop => {
    const data = await bound({ binding: { ...binding, stop } }, { stop: { at: stop } });
    expect(data.incidents).toEqual([]);
    expect(data.coverage.incomplete).toBe(true);
});

it.each([
    { withdrawn: { at: iso(-3000), stop: at, reason: 'withdrawn' } }, { nextAt: iso(1000) }, { nextAt: iso(-3000) },
    { withdrawn: { at: iso(-3000), stop: at.replace('.000Z', 'Z'), reason: 'withdrawn' } },
    { binding: { ...binding, queuedAt: iso(-4000) } }, { binding: { ...binding, queuedAt: iso(-4000), claim: '' } },
])('withholds a withdrawn or unentered retry and preserves its independent stop (%j)', async fields => {
    expect((await bound(fields)).incidents).toEqual([]);
    const stopped = await bound(fields, { status: 'blocked' });
    expect(stopped.incidents[0].members.map(m => m.status)).toEqual(['passed', 'blocked']);
});

it.each([{}, { binding: { ...binding, queuedAt: iso(-4000), claim: 'entered' } },
    { withdrawn: { at: iso(-6000), stop: iso(-7000), reason: 'earlier stop' } },
])('retains a bound retry with no pending state for this stop (%j)', async fields => {
    const data = await bound(fields);
    expect(data.coverage.incomplete).toBe(false);
    expect(data.incidents[0].members.map(m => m.status)).toEqual(['passed', 'repair']);
});
