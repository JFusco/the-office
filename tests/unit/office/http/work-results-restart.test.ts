import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const candidateBase = 'a'.repeat(40), head = 'b'.repeat(40);
const restart = { workId: 'stopped', stage: 'implement', accepted: candidateBase, at: iso(-30000) };
const queued = { id: 'job', key: 'GH-4', stage: restart.stage, candidateBase, head: '', status: 'queued',
    requestedAt: iso(-180000), updatedAt: iso(-59900), steps: [], writerRestarts: [restart] };
const stopped = { id: restart.workId, requestId: queued.id, ticket: queued.key, stage: 'github-implement',
    status: 'interrupted', startedAt: iso(-120000), endedAt: iso(-60000) };
const finished = { ...stopped, id: 'second', status: 'completed', startedAt: iso(-29000), endedAt: iso(-2000) };
const step = { stage: restart.stage, workerId: finished.id, result: { outcome: 'passed', commit: head } };
const advanced = { ...queued, stage: 'review', head, updatedAt: iso(-1000), steps: [step] };
const repair = { source: 'worker', status: 'repair', at: restart.at, fallback: true, findings: [] };
const project = (job: object, workLog: object[]) => projectHistory({ jobs: [job], workLog });

it('keeps the restart from the candidate base after a different writer advances the job', async () => {
    const data = await project(advanced, [stopped, finished]);
    expect(data.incidents[0].members).toEqual([
        { source: 'worker', status: 'passed', at: finished.endedAt, commit: head, fallback: false, findings: [] },
        repair,
    ]);
    expect(data.coverage).toMatchObject({ incomplete: false, excluded: 0 });
    for (const change of [
        { writerRestarts: [{ ...restart, accepted: 'c'.repeat(40) }] },
        { head: 'c'.repeat(40) }, { steps: [] }, { steps: [{ ...step, stage: 'review' }] },
    ]) {
        const invalid = await project({ ...advanced, ...change }, [stopped, finished]);
        expect(invalid.incidents).toEqual([]);
        expect(invalid.coverage.incomplete).toBe(true);
    }
    for (const workers of [[finished], [stopped, { ...finished, startedAt: iso(-50000), endedAt: iso(-40000) }]]) {
        expect((await project(advanced, workers)).incidents).toEqual([]);
    }
    const failed = await project(advanced, [stopped, { ...finished, status: 'failed' }]);
    expect(failed.incidents[0].members).toMatchObject([{ status: 'failed', at: finished.endedAt }]);
    expect(failed.coverage.incomplete).toBe(true);
});

it('uses a stopped writer’s restart time after the last job update only with ordered corroboration', async () => {
    const data = await project(queued, [stopped]);
    expect(data.incidents[0].members).toEqual([repair]);
    expect(data.coverage).toMatchObject({ incomplete: false, excluded: 0 });
    for (const at of [iso(1), iso(-60001), iso(-180001)]) {
        const invalid = await project({ ...queued, writerRestarts: [{ ...restart, at }] }, [stopped]);
        expect(invalid.incidents).toEqual([]);
        expect(invalid.coverage.incomplete).toBe(true);
    }
    for (const workers of [[], [stopped, stopped], [{ ...stopped, endedAt: '' }], [{ ...stopped, endedAt: iso(-59800) }]]) {
        const invalid = await project(queued, workers);
        expect(invalid.incidents).toEqual([]);
        expect(invalid.coverage.incomplete).toBe(true);
    }
});

const current = { ...queued, updatedAt: iso(-1000) };
it.each([
    { status: 'completed' }, { status: 'running', endedAt: '' }, { status: 'stopping' }, { status: 'blocked' },
    { status: 'failed', executionStatus: 'completed' }, { status: 'failed', completionAccepted: true },
])('rejects a contradictory stopped writer %j', async fields => {
    const data = await project(current, [{ ...stopped, ...fields }]);
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it.each(['failed', 'interrupted'])('rejects a restart only once the %s writer has returned a report', async status => {
    const worker = { ...stopped, status };
    const valid = await project(current, [worker]);
    expect(valid.incidents[0].members).toEqual([repair]);
    expect(valid.coverage.incomplete).toBe(false);
    const recorded = await project({ ...current, steps: [{ ...step, workerId: worker.id }] }, [worker]);
    expect(recorded.incidents[0].members).toMatchObject([{ status, at: worker.endedAt }]);
    expect(recorded.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it('requires an examined step inventory and keeps the verdict of a completed writer', async () => {
    const unknown = await project({ ...current, steps: null }, [stopped]);
    expect(unknown.incidents).toEqual([]);
    expect(unknown.coverage.incomplete).toBe(true);
    const work = { ...stopped, status: 'completed', executionStatus: 'completed' };
    const reported = { ...step, workerId: work.id, result: { outcome: 'blocked' } };
    const data = await project({ ...current, steps: [reported] }, [work]);
    expect(data.incidents[0].members).toMatchObject([{ status: 'blocked', at: work.endedAt }]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
});

it('keeps the entered restart while the replacement worker is running', async () => {
    const job = { ...queued, status: 'working' };
    expect((await project(job, [stopped])).incidents[0]?.members).toEqual([repair]);
    expect((await project(job, [])).incidents).toEqual([]);
});

it('withholds a restart claimed by two jobs in either order and across the scan boundary', async () => {
    const current = { ...queued, updatedAt: iso(-1000) };
    const other = { ...current, id: 'other', key: 'GH-5' };
    expect((await project(current, [])).incidents[0].members).toEqual([repair]);
    const unread = { id: 'many', steps: Array(10001).fill({ stage: 'implement', result: { outcome: 'passed' } }) };
    for (const jobs of [[current, other], [other, current], [other, unread, current], [current, unread, other]]) {
        const result = await projectHistory({ jobs });
        expect(result.incidents.flatMap(row => row.members).filter(m => m.status === 'repair')).toEqual([]);
        expect(result.coverage.incomplete).toBe(true);
    }
});

it('rejects a worker that began before its own job request', async () => {
    const early = { ...stopped, startedAt: iso(-180001) };
    const invalid = await project(queued, [early]);
    expect(invalid.incidents).toEqual([]);
    expect(invalid.coverage.incomplete).toBe(true);
    const ordered = await project(queued, [{ ...early, startedAt: queued.requestedAt }]);
    expect(ordered.incidents[0].members).toEqual([repair]);
});
