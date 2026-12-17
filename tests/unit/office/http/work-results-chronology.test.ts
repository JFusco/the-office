import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const boundary = -90 * 86400000;
const failure = { stage: 'review', result: { outcome: 'failed' } };
const job = { id: 'job', key: 'GH-5', status: 'completed', requestedAt: iso(-8000), updatedAt: iso(-2000) };
const linked = { ...failure, workerId: 'worker' };
const worker = { id: linked.workerId, requestId: job.id, ticket: job.key, status: 'completed', endedAt: iso(-4000) };
const members = (steps: object[], record: object) => projectHistory({ jobs: [{ ...job, steps }], workLog: [record] });

it.each([iso(-8001), 0, false, null, 'bad', iso(1)])('isolates a contradictory update %j from an independently dated worker', async updatedAt => {
    const jobs = [{ ...job, updatedAt, status: 'blocked', steps: [failure, linked] }];
    const data = await projectHistory({ jobs, workLog: [worker] });
    expect(data.incidents[0].members).toEqual([{ source: 'review', at: worker.endedAt, status: 'failed', fallback: false, findings: [] }]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 2 });
});

it.each([
    { startedAt: iso(-8001) }, { startedAt: iso(-8001), endedAt: '' }, { startedAt: 'bad' }, { startedAt: iso(1) }, { startedAt: iso(-3999) },
    { startedAt: iso(-1999), endedAt: '' }, { endedAt: iso(-8001) }, { endedAt: 0 }, { endedAt: false }, { endedAt: null },
])('rejects impossible worker chronology %j', async fields => {
    const data = await members([linked], { ...worker, ...fields });
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it('includes a worker at request time, a long-running worker and a genuinely undated worker', async () => {
    for (const endedAt of [job.requestedAt, worker.endedAt, undefined, '']) {
        const fallback = !endedAt;
        const requestedAt = fallback ? job.requestedAt : iso(boundary - 2);
        const startedAt = fallback || endedAt === job.requestedAt ? requestedAt : iso(boundary - 1);
        const data = await projectHistory({
            jobs: [{ ...job, requestedAt, steps: [linked] }],
            workLog: [{ ...worker, endedAt, startedAt }],
        });
        expect(data.incidents[0].members).toMatchObject([{ status: 'failed', at: endedAt || job.updatedAt, fallback }]);
        expect(data.coverage.incomplete).toBe(false);
    }
});

const run = { id: 'run', requestedAt: iso(-4000), startedAt: iso(-3000), endedAt: iso(-1000), status: 'completed' };
const blocked = { result: { outcome: 'blocked' } };

it('keeps dated maintenance steps between claims only after the run starts', async () => {
    const follow = { stage: 'follow-up', at: iso(-2500), result: { outcome: 'passed' } };
    const vendor = { stage: 'vendor-review', at: iso(-2000),
        result: { outcome: 'blocked', findings: [{ id: 'partial' }], candidates: [], receipts: [] } };
    const queued = { ...run, status: 'queued', endedAt: '', steps: [follow, vendor] };
    const working = await projectHistory({ runs: [{ ...queued, status: 'working' }] });
    expect(working.incidents[0].members).toMatchObject([
        { status: 'blocked', at: vendor.at, fallback: false }, { status: 'passed', at: follow.at, fallback: false },
    ]);
    expect(working.coverage.incomplete).toBe(false);
    expect(await projectHistory({ runs: [queued] })).toEqual(working);
    for (const startedAt of ['', undefined, 'invalid']) {
        const unstarted = await projectHistory({ runs: [{ ...queued, startedAt }] });
        expect(unstarted.incidents).toEqual([]);
        expect(unstarted.coverage).toMatchObject({ incomplete: true, excluded: 2 });
    }
    const undated = await projectHistory({ runs: [{ ...queued, steps: [{ ...follow, at: '' }, vendor] }] });
    expect(undated.incidents[0].members).toEqual([working.incidents[0].members[0]]);
    expect(undated.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it.each([iso(-3001), iso(-999), 0, false, null, 'invalid'])('excludes an out-of-interval step %j', async at => {
    const data = await projectHistory({ runs: [{ ...run, steps: [{ ...blocked, at }] }] });
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it.each([
    { requestedAt: iso(-2999) }, { requestedAt: 'invalid' }, { startedAt: 0 }, { startedAt: false },
    { startedAt: iso(-999) }, { endedAt: 0 }, { endedAt: false }, { endedAt: iso(1) },
])('withholds dated steps inside a contradictory run %j', async fields => {
    const data = await projectHistory({ runs: [{ ...run, ...fields, steps: [{ ...blocked, at: iso(-2000) }] }] });
    expect(data.incidents).toEqual([]);
    expect(data.coverage.incomplete).toBe(true);
});

it('includes both maintenance boundaries and an undated step at the ordered end', async () => {
    const steps = [blocked, { ...blocked, at: run.startedAt }, { ...blocked, at: run.endedAt }];
    const data = await projectHistory({ runs: [{ ...run, steps }] });
    expect(data.incidents[0].members).toMatchObject([
        { at: run.endedAt, status: 'blocked', fallback: false }, { at: run.endedAt, status: 'blocked', fallback: true },
        { at: run.endedAt, status: 'passed', fallback: true }, { at: run.startedAt, status: 'blocked', fallback: false },
    ]);
    expect(data.coverage.incomplete).toBe(false);
});

const retry = { ...run, id: 'retry', steps: [] };
it.each(['checkpoint', 'supersedes'])('requires distinct, non-overlapping failure evidence via %s', async linkage => {
    const link = linkage === 'checkpoint' ? { checkpointId: 'shared' } : { supersedes: ['first'] };
    const prior = { id: 'first', checkpointId: 'shared', startedAt: iso(boundary - 1000), status: 'blocked', steps: [] };
    for (const endedAt of [iso(-5000), iso(-2000), iso(-1000), iso(-500)]) {
        const history = [{ ...prior, endedAt }, { ...retry, ...link }];
        for (const runs of [history, [...history].reverse()]) {
            const data = await projectHistory({ runs });
            expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
            expect(data.incidents.flatMap(row => row.members)).toEqual(endedAt === iso(-5000)
                ? [{ source: 'maintenance', status: 'repair', at: retry.endedAt, fallback: true, findings: [] }] : []);
        }
    }
});

it.each([iso(boundary - 1001), iso(boundary - 1), false, 0, iso(boundary - 1000)])('dates historical reroutes inside the failed run (%j)', async at => {
    const prior = { id: 'first', startedAt: iso(boundary - 1000), endedAt: iso(boundary - 2), status: 'completed',
        steps: [{ at, result: { outcome: 'reroute' } }] };
    const data = await projectHistory({ runs: [prior, { ...retry, supersedes: [prior.id] }] });
    expect(data.coverage.incomplete).toBe(true);
    expect(data.incidents.flatMap(row => row.members.map(m => m.status))).toEqual(at === prior.startedAt ? ['repair'] : []);
});

it('requires the complete step inventory of a checkpoint before reporting recovery', async () => {
    const prior = { id: 'old', checkpointId: 'shared', status: 'blocked', steps: [],
        startedAt: iso(boundary - 10000), endedAt: iso(boundary - 9000) };
    const follow = { stage: 'follow-up', at: iso(-2500), result: { outcome: 'passed' } };
    const vendor = { stage: 'vendor-review', at: iso(-2000), result: { outcome: 'blocked' } };
    const peer = { id: 'peer', checkpointId: 'shared', status: 'working', startedAt: iso(-4000), steps: [follow] };
    const filler = Array.from({length: 9994}, (_,i) => ({id:'run'+i, status:'completed',startedAt:iso(-5000),endedAt:iso(-4000),steps:[]}));
    const history = async (steps:object[], padding:object[]) => {
        const queued = { ...peer, id:'waiting', status:'queued', steps };
        return projectHistory({runs:[queued,peer,prior,...padding]});
    };
    const full = await history([follow],[]);
    expect(full.incidents.flatMap(i=>i.members).some(m=>m.status==='repair')).toBe(true);
    for (const steps of [[vendor,follow],[follow,vendor]]) {
        const data=await history(steps,[...filler,{...filler[0],id:'last'}]);
        expect(data.coverage.incomplete).toBe(true);
        const statuses=data.incidents.flatMap(i=>i.members).map(m=>m.status);
        expect(statuses).not.toContain('repair');
        if(steps[1]===vendor)expect(statuses).toContain('blocked');
    }
});
