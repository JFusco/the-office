import { expect, it } from 'vitest';
import { workResults } from '../../../../server/office/http/work-results';
import { scan } from '../../../../server/office/work-results/scan';
import { feed, hash } from '../../../../server/office/work-results/contract';
import { at as now, requestFor } from './work-results-fixture';

function counted<T>(items:T[], record:(index:number)=>void) {
    return new Proxy(items,{ get(target,key,receiver){
        if(typeof key==='string' && /^\d+$/.test(key))record(Number(key));
        return Reflect.get(target,key,receiver);
    }});
}

it('charges each of four cursors equally and alternates unproven PR order',()=>{
    const reads:number[][]=[[],[],[],[]];
    const rows=(i:number)=>counted(Array(11000).fill({steps:[],checks:[]}),j=>reads[i].push(j));
    const state={coordination:{jobs:rows(0)},workLog:rows(1),maintenance:{runs:rows(2)},github:{prs:rows(3)}};
    const result=scan(state as unknown as Parameters<typeof scan>[0]);
    expect(result.limited).toBe(true);
    for(const list of reads)expect(new Set(list).size).toBe(2500);
    expect(reads.map(r=>r.length)).toEqual([2500,2500,2500,2500]);
    expect(reads[0].slice(0,3)).toEqual([10999,10998,10997]);
    expect(reads[3].slice(0,4)).toEqual([10999,0,10998,1]);
});
it.each([9999,10000])('retains the newest blocked step at a scan of one run and %i steps',async n=>{
    const now=Date.UTC(2026,5,1),at=new Date(now-1).toISOString(),host='127.0.0.1:4318';
    const steps=Array(n-1).fill({at:new Date(0).toISOString(),result:{outcome:'passed'}});
    steps.push({at,result:{outcome:'blocked'}});
    const visited:number[]=[];
    const item={id:'one',startedAt:at,status:'running',steps:counted(steps,i=>visited.push(i))};
    const runs=counted([item],()=>visited.push(-1));
    const store={project:{id:'demo',provider:'github',repository:'example/app'},state:{
      maintenance:{runs},coordination:{jobs:[]},workLog:[],github:{prs:[]}
    }};
    const req=new Request('http://'+host+'/api/work-results?project=demo&repository=example%2Fapp',{headers:{host}});
    const data=await workResults(req,'demo',store as unknown as Parameters<typeof workResults>[2],now).json();
    expect(visited.length).toBe(10000);
    expect(visited.slice(0,3)).toEqual([-1,n-1,n-2]);
    expect(data.coverage.limited).toBe(n===10000);
    expect(data.coverage.reasons).toEqual(n===10000?['scan-incomplete']:[]);
    expect(data.incidents).toHaveLength(1);
    expect(data.incidents[0].members).toEqual([{source:'maintenance',status:'blocked',at,fallback:false,findings:[]}]);
});

const recent = new Date(now - 1).toISOString();
const sha = 'e'.repeat(40);
const blockedJob = { id: 'delivery', key: 'GH-5', requestedAt: recent, status: 'blocked', pr: 0, steps: [] };
const blockedRun = { id: 'maintenance', startedAt: recent, endedAt: recent, status: 'blocked', steps: [] };
const orphanStep = { stage: 'review', result: { outcome: 'passed', findings: [] } };

function synthetic(jobs: object[] = [], runs: object[] = [], prs: object[] = []) {
    return {
        project: { id: 'demo', provider: 'github', repository: 'example/app' },
        state: {
            coordination: { jobs }, maintenance: { runs }, workLog: [],
            github: { status: 'idle', observedAt: recent, prs, checkProvenance: { 1: { repository: 'example/app', sha, observedAt: recent } } },
        },
    };
}

async function project(store: ReturnType<typeof synthetic>) {
    const res = workResults(requestFor(), 'demo', store as unknown as Parameters<typeof workResults>[2], now);
    expect(res.status).toBe(200);
    return feed.parse(await res.json());
}

it.each([9999, 10000])('tracks actual exhaustion inside a published routine maintenance run (%i steps)', async count => {
    const steps = Array(count).fill({ at: recent, result: { outcome: 'passed' } });
    const data = await project(synthetic([], [{ ...blockedRun, status: 'working', steps }]));
    const limited = count === 10000;
    expect(data.coverage).toEqual({
        limited, incomplete: limited, excluded: 0, reasons: limited ? ['scan-incomplete'] : [], github: 'fresh',
    });
    expect(data.incidents).toEqual([]);
});

it('preserves an established maintenance root under a partial runs scan', async () => {
    const filler = Array.from({ length: 10001 }, (_, i) => ({ ...blockedRun, id: 'history-' + i, status: 'completed' }));
    const control = await project(synthetic([], [blockedRun]));
    const over = await project(synthetic([], [...filler, blockedRun]));
    expect(over.incidents).toEqual(control.incidents);
    expect(over.coverage).toEqual({ limited: true, incomplete: true, excluded: 0, reasons: ['scan-incomplete'], github: 'fresh' });

    const explicit = { ...blockedRun, id: 'retry', checkpointId: 'new', supersedes: [blockedRun.id], status: 'completed' };
    const withExplicit = await project(synthetic([], [...filler, blockedRun, explicit]));
    expect(withExplicit.incidents).toEqual((await project(synthetic([], [blockedRun, explicit]))).incidents);
    expect(withExplicit.incidents[0].members).toHaveLength(2);
    const uncertain = { ...blockedRun, id: 'peer', checkpointId: explicit.checkpointId };
    const partial = await project(synthetic([], [...filler, { ...blockedRun, status: 'completed' }, explicit, uncertain]));
    expect(partial.incidents).toEqual([]);
    expect(partial.coverage).toMatchObject({ excluded: 1, reasons: ['scan-incomplete'] });
    for (const candidate of [
        { ...blockedRun, supersedes: [filler[0].id] },
        { ...blockedRun, checkpointId: 'uncertain' },
    ]) {
        const data = await project(synthetic([], [...filler, candidate]));
        expect(data.incidents).toEqual([]);
        expect(data.coverage).toMatchObject({ limited: true, incomplete: true, excluded: 1, reasons: ['scan-incomplete'] });
    }
});

it.each([true, false])('accounts for an examined maintenance parent at the link cutoff (linked %s)', async linked => {
    let parents = 0, children = 0, links = 0;
    const older = { ...blockedRun, id: 'older' };
    const steps = counted(Array(9999).fill({ at: recent, result: { outcome: 'passed' } }), () => children++);
    const supersedes = counted(linked ? [older.id] : [], () => links++);
    const runs = counted([older, { ...blockedRun, steps, supersedes }], () => parents++);
    const data = await project(synthetic([], runs));
    expect([parents, children, links]).toEqual([1, 9999, 0]);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, excluded: Number(linked), reasons: ['scan-incomplete'] });
    expect(data.incidents.map(row => row.incidentId)).toEqual(linked ? [] : [hash(1, 'demo', 'example/app', 'maintenance', 'run/' + blockedRun.id)]);
    if (!linked) expect(data.incidents[0].members.some(member => member.status === 'blocked')).toBe(true);
});

it.each([9999, 10000])('preserves the newest delivery failure at %i steps with one source read per entry', async count => {
    const reads: number[] = [];
    const newest = { ...orphanStep, result: { ...orphanStep.result, outcome: 'failed' } };
    const steps = counted([...Array(count - 1).fill(orphanStep), newest], i => reads.push(i));
    const jobs = counted([{ ...blockedJob, status: 'completed', steps }], () => reads.push(-1));
    const data = await project(synthetic(jobs));
    expect(reads).toEqual([-1, ...Array.from({ length: 9999 }, (_, i) => count - i - 1)]);
    expect(data.incidents).toHaveLength(1);
    expect(data.incidents[0].members).toContainEqual({ source: 'review', at: recent, status: 'failed', fallback: true, findings: [] });
    expect(data.coverage).toMatchObject({
        limited: true, incomplete: count === 10000, excluded: 0, reasons: count === 10000 ? ['scan-incomplete'] : [],
    });
});

it.each([
    { repairCycle: { attempts: 1 } },
    { ciRepairs: [{}] },
    { writerRestarts: [{}] },
    { retry: { stage: 'review', head: sha, binding: { job: blockedJob.id, stage: 'review', head: sha, stop: recent } } },
])('never qualifies delivery from repair records beyond the scan cutoff (%j)', async evidence => {
    const data = await project(synthetic([{
        ...blockedJob, status: 'completed', stage: 'review', head: sha, stop: { at: recent },
        steps: Array(9999).fill(orphanStep), ...evidence,
    }]));
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, excluded: 0, reasons: ['scan-incomplete'] });
});

it.each([
    ['repairCycle', 9999], ['repairCycle', 9998], ['retry', 9999], ['retry', 9998],
] as const)('charges %s before its only read after %i steps', async (key, count) => {
    let reads = 0;
    const job = { ...blockedJob, status: 'completed', head: sha, stage: 'review', stop: { at: recent }, steps: Array(count).fill(orphanStep) };
    const record = key === 'repairCycle' ? { attempts: 1 } :
        { stage: job.stage, head: sha, binding: { job: job.id, stage: job.stage, head: sha, stop: recent } };
    Object.defineProperty(job, key, { get() { reads++; return record; } });
    const data = await project(synthetic([job]));
    const fits = count === 9998;
    expect(reads).toBe(Number(fits));
    expect(data.coverage).toMatchObject({ limited: true, incomplete: !fits, excluded: 0, reasons: fits ? [] : ['scan-incomplete'] });
    if (fits) expect(data.incidents[0].members.map(row => row.status)).toEqual([...Array(15).fill('passed'), 'repair']);
    else expect(data.incidents).toEqual([]);
});

it.each([
    { count: 9998, linked: true, limited: true },
    { count: 9998, linked: false, limited: false },
    { count: 9997, linked: true, limited: false },
])('charges the worker link before reading it after $count newer jobs (linked $linked)', async ({ count, linked, limited }) => {
    let parents = 0, steps = 0, links = 0;
    const step = { stage: 'review', result: { outcome: 'failed', findings: [] } };
    if (linked) Object.defineProperty(step, 'workerId', { get() { links++; return 'missing'; } });
    const old = { ...blockedJob, status: 'completed', steps: counted([step], () => steps++) };
    const newer = Array.from({ length: count }, (_, i) => ({ ...blockedJob, id: 'newer-' + i, status: 'completed' }));
    const data = await project(synthetic(counted([old, ...newer], () => parents++)));
    expect([parents, steps, links]).toEqual([count + 1, 1, Number(linked && !limited)]);
    expect(parents + steps + links).toBe(10000);
    expect(data.coverage).toMatchObject({ limited, incomplete: linked, excluded: Number(linked), reasons: limited ? ['scan-incomplete'] : [] });
    expect(data.incidents[0].members).toEqual([{ source: 'review', at: recent, status: 'failed', fallback: true, findings: [] }]);
});

it.each([9997, 9998])('charges pending finding links at the boundary after %i newer jobs', async count => {
    const reads: number[] = [];
    const old = { ...blockedJob, status: 'completed', repairCycle: { attempts: 0, pendingFindingIds: counted(['pending'], i => reads.push(i)) } };
    const newer = Array.from({ length: count }, (_, i) => ({ ...blockedJob, id: 'newer-' + i, status: 'completed' }));
    const data = await project(synthetic([old, ...newer]));
    const fits = count === 9997;
    expect(reads).toEqual(fits ? [0] : []);
    expect(data.coverage).toMatchObject({ limited: !fits, incomplete: !fits, excluded: 0, reasons: fits ? [] : ['scan-incomplete'] });
    expect(data.incidents.map(incident => incident.incidentId)).toEqual(fits ? [hash(1, 'demo', 'example/app', 'delivery', old.id)] : []);
    if (fits) expect(data.incidents[0].members[0].status).toBe('repair');
});

const check = { sha, status: 'completed', name: 'test', conclusion: 'success' };
it.each([9997, 9998])('reads each original PR check once for two jobs (%i checks)', async count => {
    const lists: number[][] = [[], [], []];
    const jobs = counted([{ ...blockedJob, pr: 1, head: sha }, { ...blockedJob, id: 'other', pr: 1, head: sha }], i => lists[0].push(i));
    const prs = counted([{ number: 1, checks: counted(Array(count).fill(check), i => lists[2].push(i)) }], i => lists[1].push(i));
    const data = await project(synthetic(jobs, [], prs));
    const fits = count === 9997;
    expect(lists.map(list => list.length)).toEqual([2, 1, 9997]);
    expect(new Set(lists[2]).size).toBe(9997);
    expect(data.incidents.map(incident => incident.checks.length)).toEqual(fits ? [8, 8] : [0, 0]);
    expect(data.coverage).toMatchObject({ github: fits ? 'fresh' : 'unavailable', reasons: fits ? [] : ['scan-incomplete'] });
});

it('withholds a shared PR association when the examined inventory has duplicate PRs', async () => {
    const first = { ...blockedJob, pr: 1, head: sha };
    const pr = { number: 1, checks: [check] };
    const data = await project(synthetic([first, { ...first, id: 'other' }], [], [pr, pr]));
    expect(data.incidents.map(incident => incident.checks.length)).toEqual([0, 0]);
    expect(data.coverage).toMatchObject({ github: 'partial', limited: false });
});

it('alternates original finding and check indices once each', async () => {
    const findingReads: number[] = [], checkReads: number[] = [];
    const findings = counted(Array.from({ length: 5 }, (_, i) => ({ id: 'finding-' + i, status: 'open' })), i => findingReads.push(i));
    const checks = counted(Array(5).fill(check), i => checkReads.push(i));
    const job = { ...blockedJob, pr: 1, head: sha, status: 'completed', steps: [{ ...orphanStep, result: { outcome: 'failed', findings } }] };
    const data = await project(synthetic([job], [], [{ number: 1, checks }]));
    expect(findingReads).toEqual([4, 0, 3, 1, 2]);
    expect(checkReads).toEqual([4, 0, 3, 1, 2]);
    expect(data.incidents[0].members[0].findings).toHaveLength(5);
    expect(data.incidents[0].checks).toHaveLength(5);
});

it('withholds a transition from findings that may have an unexamined conflict', async () => {
    const reads: number[] = [];
    const length = 9997, middle = 4998;
    const original = Array.from({ length }, (_, i) => ({ id: 'finding-' + i, status: 'open' }));
    original[length - 1] = { id: 'linked', status: 'open' };
    original[middle] = { id: 'linked', status: 'verified' };
    const steps = [
        { ...orphanStep, result: { outcome: 'passed', findings: counted(original, i => reads.push(i)) } },
        { ...orphanStep, result: { outcome: 'passed', findings: [{ id: 'linked', status: 'fixed' }] } },
    ];
    const data = await project(synthetic([{ ...blockedJob, status: 'completed', steps }]));
    expect(reads).toHaveLength(length - 1);
    expect(reads.slice(0, 5)).toEqual([9996, 0, 9995, 1, 9994]);
    expect(reads).not.toContain(middle);
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toMatchObject({ limited: true, incomplete: true, excluded: 0, reasons: ['scan-incomplete'] });
});
