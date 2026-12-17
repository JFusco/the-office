import { expect, it } from 'vitest';
import { workResults } from '../../../../server/office/http/work-results';
import { feed, hash } from '../../../../server/office/work-results/contract';
import { at as now, example, projectHistory, requestFor } from './work-results-fixture';

const at = new Date(now - 1).toISOString();
const blocked = { id: 'independent', startedAt: at, endedAt: at, status: 'blocked', steps: [] };
const delivery = { id: 'work', key: 'GH-4', requestedAt: at, status: 'blocked', steps: [] };
const root = (id: string) => hash(1, 'demo', 'example/app', 'maintenance', 'run/' + id);

it('withholds the incident, ticket and checks when a conflicting job lies beyond the parent scan', async () => {
    const store = example();
    const job = store.state.coordination!.jobs![1];
    const jobs = Array.from({ length: 12002 }, (_, i) => ({ ...job, id: 'filler-' + i, steps: [] as typeof job.steps }));
    jobs[0] = { ...job, key: 'GH-9' };
    jobs[6001] = job;
    const reads: number[] = [];
    let other = 0;
    function counted<T>(items: T[], record: (i: number) => void = () => other++) {
        return new Proxy(items, { get(target, key, receiver) {
            if (typeof key === 'string' && /^\d+$/.test(key)) record(Number(key));
            return Reflect.get(target, key, receiver);
        } });
    }
    const pr = store.state.github!.prs[0], step = job.steps[0];
    step.result.findings = counted(step.result.findings);
    job.steps = counted(job.steps);
    pr.checks = counted(pr.checks);
    store.state.github!.prs = counted([pr]);
    store.state.coordination!.jobs = counted(jobs, i => reads.push(i));
    const state = { ...store.state, maintenance: { runs: counted([blocked]) } };
    const response = workResults(requestFor(), 'demo', { ...store, state } as unknown as typeof store, now);
    expect(response.status).toBe(200);
    const data = feed.parse(await response.json());
    expect(reads).toContain(6001);
    expect(reads).not.toContain(0);
    expect([new Set(reads).size, reads.length + other]).toEqual([9995, 10000]);
    expect(data.incidents).toEqual((await projectHistory({ runs: [blocked] })).incidents);
    expect(data.coverage).toMatchObject({ incomplete: true, limited: true, excluded: 9995, reasons: ['scan-incomplete'] });
});

const a = { ...blocked, id: 'a', status: 'completed' };
const b = { ...a, id: 'b' };
const claimant = { ...blocked, id: 'claim', checkpointId: 'shared', supersedes: [a.id] };
const rival = { ...claimant, id: 'rival', status: 'completed', supersedes: [b.id] };

it.each([false, true])('keeps checkpoint ambiguity in either order with a duplicated rival = %s', async duplicate => {
    const history = [a, b, claimant, rival, ...(duplicate ? [{ ...rival }] : []), blocked];
    const independent = await projectHistory({ runs: [blocked] });
    for (const runs of [history, [...history].reverse()]) {
        const data = await projectHistory({ runs });
        expect(data.incidents).toEqual(independent.incidents);
        expect(data.coverage).toMatchObject({ incomplete: true, limited: false, excluded: 2 });
    }
    const unique = await projectHistory({ runs: [a, claimant] });
    expect(unique.incidents).toMatchObject([{ incidentId: root(a.id), members: [{ status: 'blocked' }, { status: 'passed' }] }]);
});

it.each([rival, { ...claimant, status: 'completed' }])('withholds a checkpoint with unseen claimant $id', async hidden => {
    const filler = Array.from({ length: 10000 }, (_, i) => ({ ...a, id: 'run-' + i }));
    const runs = [hidden, ...filler, a, b, claimant];
    const data = await projectHistory({ jobs: [delivery], runs });
    expect(data.coverage).toMatchObject({ incomplete: true, limited: true, reasons: ['scan-incomplete'] });
    expect(data.incidents).toEqual((await projectHistory({ jobs: [delivery] })).incidents);
});

it('keeps an independent root when all run IDs fit but the last checkpoint claim is unread', async () => {
    let links = 0;
    const supersedes = Object.defineProperty([blocked.id], 0, { get() { links++; return blocked.id; } });
    const steps = Array(9997).fill({ at, result: { outcome: 'passed' } });
    const peer = { ...blocked, id: 'peer', checkpointId: rival.checkpointId };
    const data = await projectHistory({ runs: [{ ...rival, steps, supersedes }, peer, blocked] });
    expect(links).toBe(0);
    expect(data.coverage).toMatchObject({ incomplete: true, limited: true, excluded: 2, reasons: ['scan-incomplete'] });
    expect(data.incidents).toEqual((await projectHistory({ runs: [blocked] })).incidents);
});

it.each(['a', { 0: 'a', length: 1 }, null])('requires a real supersedes list for the run and its checkpoint peers (%j)', async supersedes => {
    const expired = new Date(now - 90 * 86400000 - 1).toISOString();
    const prior = { ...blocked, id: 'a', startedAt: expired, endedAt: expired };
    const peer = { ...a, id: 'peer', checkpointId: claimant.checkpointId };
    for (const links of [supersedes, [prior.id]]) {
        const retry = { ...claimant, status: 'completed', supersedes: links };
        const history = [prior, retry, peer, blocked];
        for (const runs of [history, [...history].reverse()]) {
            const data = await projectHistory({ runs });
            const valid = Array.isArray(links);
            expect(data.coverage).toMatchObject({ incomplete: true, excluded: valid ? 1 : 3 });
            const expected = [root(blocked.id), ...(valid ? [root('a')] : [])].sort();
            expect(data.incidents.map(row => row.incidentId)).toEqual(expected);
            if (valid) expect(data.incidents.find(row => row.incidentId === root('a'))!.members.map(m => m.status)).toEqual(['repair', 'repair']);
        }
    }
});
