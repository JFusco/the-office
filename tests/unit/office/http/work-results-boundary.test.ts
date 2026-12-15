import { expect, it } from 'vitest';
import { workResults } from '../../../../server/office/http/work-results';
import { feed } from '../../../../server/office/work-results/contract';
import { at as now, requestFor } from './work-results-fixture';

const at = new Date(now - 100).toISOString(), head = 'd'.repeat(40);
const project = { id: 'demo', provider: 'github', repository: 'example/app' };
const failure = { stage: 'review', result: { outcome: 'failed' } };
const job = { id: 'delivery', key: 'GH-1', requestedAt: at, status: 'completed', head, pr: 1 };
const run = { id: 'run', startedAt: at, endedAt: at, status: 'working' };
const step = { at, result: { outcome: 'blocked' } };
const check = { name: 'test', status: 'completed', conclusion: 'success', sha: head };
const checkResult = { status: 'completed', conclusion: 'success', sha: head };

function once<T>(value: T, read: () => void) {
    return new Proxy([value], { get(target, key, receiver) {
        if (key === '0') read();
        return Reflect.get(target, key, receiver);
    } });
}

async function response(malformed = '', extras = false) {
    const reads = { jobs: 0, steps: 0, runs: 0, entries: 0, prs: 0, checks: 0, excluded: 0 };
    const maintenance = { ...run, steps: once(malformed === 'maintenance step' ? null : step, () => reads.entries++) };
    const pr = { number: 1, checks: once(malformed === 'check' ? null : check, () => reads.checks++) };
    if (extras) for (const source of [maintenance, pr]) {
        for (let i = 0; i < 12000; i++) Object.defineProperty(source, 'extra' + i, {
            enumerable: true, get() { reads.excluded++; return i; },
        });
        Object.defineProperty(source, 'private', { enumerable: true, get() { throw Error('excluded'); } });
    }
    const work = { ...job, steps: once(malformed === 'delivery step' ? null : failure, () => reads.steps++) };
    const state = {
        coordination: { jobs: once(malformed === 'job' ? null : work, () => reads.jobs++) }, workLog: [],
        maintenance: { runs: once(malformed === 'run' ? null : maintenance, () => reads.runs++) },
        github: { status: 'idle', observedAt: at, prs: once(malformed === 'PR' ? null : pr, () => reads.prs++),
            checkProvenance: { 1: { repository: project.repository, sha: head, observedAt: at } } },
    };
    const res = workResults(requestFor(), 'demo', { project, state } as unknown as Parameters<typeof workResults>[2], now);
    expect(res.status).toBe(200);
    expect(reads).toEqual({
        jobs: 1, steps: Number(malformed !== 'job'), runs: 1, entries: Number(malformed !== 'run'),
        prs: 1, checks: Number(malformed !== 'PR'), excluded: 0,
    });
    return feed.parse(await res.json());
}

it('avoids all excluded enumerable properties on maintenance and PR snapshots', async () => {
    const data = await response('', true);
    expect(data).toEqual(await response());
    expect(data.incidents).toHaveLength(2);
    expect(data.incidents.flatMap(row => row.checks)).toMatchObject([checkResult]);
    expect(data.coverage).toMatchObject({ limited: false, incomplete: false, github: 'fresh' });
});

it.each(['job', 'run', 'PR', 'check', 'delivery step', 'maintenance step'])('isolates a null %s after charging the row', async malformed => {
    const data = await response(malformed);
    const control = await response();
    const affected = malformed === 'job' || malformed === 'delivery step' ? 'delivery' : 'maintenance';
    const hosted = malformed === 'PR' || malformed === 'check';
    expect(data.incidents).toEqual(hosted ? control.incidents.map(row => ({ ...row, checks: [] }))
        : control.incidents.filter(row => row.source !== affected));
    expect(data.coverage).toEqual({
        incomplete: !hosted, excluded: Number(!hosted), limited: false, reasons: [],
        github: hosted ? 'partial' : 'fresh',
    });
});
