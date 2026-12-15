import {describe,expect,it} from 'vitest';
import {workResults} from '../../../../server/office/http/work-results';
import {feed,hash} from '../../../../server/office/work-results/contract';

const head='e'.repeat(40),now=Date.UTC(2026,5,1),at=new Date(now-1000).toISOString(),privateValue='EXCLUDED_FIXTURE';
const selection='project=demo&repository=example%2Fapp',host='127.0.0.1:4318';
const step=(outcome:string)=>({stage:'review',result:{outcome,commit:head,summary:privateValue,findings:[{id:privateValue,status:'open',summary:privateValue}]}});
const job={id:'delivery',head,key:'GH-5',pr:4,requestedAt:at,status:'completed',steps:[step('failed'),step('passed')]};
const run={id:'initial',startedAt:at,endedAt:at,status:'interrupted',steps:[]};
function snapshot(){
    return structuredClone({project:{provider:'github',id:'demo',repository:'Example/App'},state:{
        workLog:[],coordination:{jobs:[job,{...job,id:'routine',steps:[step('passed')]}]},
        maintenance:{runs:[run,{...run,id:'new',supersedes:['initial'],status:'completed'}]},
        github:{status:'idle',observedAt:at,checkProvenance:{4:{repository:'example/app',sha:head,observedAt:at}},
            prs:[{number:4,head:'untrusted branch',checks:[{name:privateValue,sha:head,status:'completed',conclusion:'success'}]}]},
    }});
}
function route(store:object=snapshot(),params=selection,method='GET',headers={host}){
    return workResults(new Request('http://'+host+'/api/work-results?'+params,{method,headers}), 'demo', store as unknown as Parameters<typeof workResults>[2], now);
}
describe('read-only work results',()=>{
    it('combines related attempts and excludes normal completions, free text and mutable references',async()=>{
        const store=snapshot(),res=route(store),text=await res.text();
        expect(res.status).toBe(200);
        expect(res.headers.get('cache-control')).toBe('no-store');
        expect(res.headers.has('access-control-allow-origin')).toBe(false);
        expect(text).not.toContain(privateValue);
        expect(store).toEqual(snapshot());
        const {incidents}=JSON.parse(text);
        expect(incidents).toHaveLength(2);
        const delivery=incidents.find((r:{source:string})=>r.source==='delivery');
        expect(delivery.incidentId).toBe(hash(1,'demo','example/app','delivery','delivery'));
        expect(delivery.members.map((m:{status:string})=>m.status)).toEqual(['failed','passed']);
        expect(delivery.checks[0]).toMatchObject({label:'other',sha:head});
        expect(incidents.find((r:{source:string})=>r.source==='maintenance').members).toHaveLength(2);
    });
    it('requires exact selectors, loopback and GET',()=>{
        for(const q of ['',selection+'&extra=1',selection+'&project=demo',selection+'&repository=example/app',selection+'x'.repeat(513)])expect(route(snapshot(),q).status).toBe(400);
        expect(route(snapshot(),selection.replace('demo','other')).status).toBe(404);
        expect(route(snapshot(),selection,'POST').status).toBe(405);
        expect(route(snapshot(),selection,'GET',{host:'example.invalid'}).status).toBe(403);
    });
    it('withholds unknown and stale checks, including duplicate observations and mismatched heads',async()=>{
        for(const scenario of ['expired','other','duplicate','disconnected','threshold']){
            const data=snapshot(),github=data.state.github;
            if(scenario==='threshold'||scenario==='expired')github.observedAt=github.checkProvenance[4].observedAt=new Date(now-900000-Number(scenario==='expired')).toISOString();
            if(scenario==='other')github.prs[0].checks[0].sha='a'.repeat(40);
            if(scenario==='duplicate')github.prs.push(github.prs[0]);
            if(scenario==='disconnected')github.status='disconnected';
            const {incidents}=await route(data).json();
            expect(incidents.flatMap((i:{checks:unknown[]})=>i.checks)).toHaveLength(scenario==='threshold'?1:0);
        }
    });
    it('bounds oversized groups without losing failure evidence or joining dangling ancestors',async()=>{
        const store=snapshot();
        store.state.maintenance.runs.shift();
        store.state.coordination.jobs=Array.from({length:120},(_,i)=>({...job,id:'job'+i,steps:[...Array(18).fill(step('passed')),step('failed')]}));
        const response=await route(store).text();
        expect(Buffer.byteLength(response)).toBeLessThanOrEqual(131072);
        const data=JSON.parse(response);
        expect(data.coverage).toMatchObject({limited:true,incomplete:true});
        expect(data.incidents.length).toBeGreaterThan(0);
        for(const item of data.incidents){
            expect(item.members).toHaveLength(16);
            expect(item.members.at(-1).status).toBe('failed');
        }
    });
});

it('withholds jobs with unread identities while preserving independent maintenance',async()=>{
    const store=snapshot();
    store.state.coordination.jobs=[...Array(10100).fill({...job,status:'completed',id:'example',steps:[]}),job];
    const result=await route(store).json();
    expect(result.coverage).toMatchObject({reasons:['scan-incomplete'],limited:true,incomplete:true});
    expect(result.incidents).toMatchObject([{source:'maintenance',members:[{status:'interrupted'},{status:'passed'}]}]);
});

const day90 = 90 * 86400000;
const iso = (time: number) => new Date(time).toISOString();
const workerEnd = iso(now - 100);
const cleanStep = (outcome: string, stage = 'review', findings: { id: string; status: string }[] = []) =>
    ({ stage, result: { outcome, findings } });
const worker = { id: 'worker-row', requestId: job.id, ticket: job.key, stage: 'github-review', status: 'failed', endedAt: workerEnd };
const smallJob = { ...job, pr: 0, steps: [] };
const repaired = { branch: 'candidate', ciRepairs: [{ id: 'ci', head, branch: 'candidate', startedAt: at, phase: 'done' }] };
const maintenanceRef = (key: string) => hash(1, 'demo', 'example/app', 'maintenance', key);
const deliveryRef = (id: string, repository = 'example/app') => hash(1, 'demo', repository, 'delivery', id);

async function projected(jobs: object[] = [], runs: object[] = [], workLog: object[] = [], github: object = { prs: [] }) {
    const res = route({ project: snapshot().project, state: { coordination: { jobs }, maintenance: { runs }, workLog, github } });
    expect(res.status).toBe(200);
    return feed.parse(await res.json());
}

it('joins the real worker identity, respects accepted completion and ignores execution status', async () => {
    const tasks = ['worker-row', 'accepted', 'execution-only'].map(workerId => ({ ...cleanStep('passed'), workerId }));
    const data = await projected([{ ...smallJob, steps: tasks }], [], [
        worker,
        { ...worker, id: 'accepted', completionAccepted: true },
        { ...worker, id: 'execution-only', status: 'blocked', executionStatus: 'completed' },
    ]);
    expect(data.coverage.excluded).toBe(0);
    expect(data.incidents[0].members.map(({ status, at, fallback }) => ({ status, at, fallback }))).toEqual([
        { status: 'failed', at: workerEnd, fallback: false },
        { status: 'passed', at: workerEnd, fallback: false },
        { status: 'blocked', at: workerEnd, fallback: false },
    ]);
});

it.each(['other request', 'other ticket', 'missing', 'duplicate', 'over budget'])('withholds the step when its worker link is %s', async scenario => {
    const log = scenario === 'other request'
        ? [{ ...worker, stage: 'review', requestId: 'elsewhere', status: 'interrupted' }]
        : scenario === 'other ticket' ? [{ ...worker, ticket: 'GH-6', status: 'interrupted' }]
        : scenario === 'duplicate' ? [worker, worker]
        : scenario === 'over budget' ? [...Array(10001).fill({ id: 'unexamined' }), worker] : [];
    const data = await projected([{ ...smallJob, steps: [{ ...cleanStep('failed'), workerId: worker.id }] }], [], log);
    expect(data.incidents).toEqual([]);
    expect(data.coverage).toEqual({
        limited: scenario === 'over budget', incomplete: true, excluded: scenario === 'duplicate' ? 2 : 1,
        reasons: scenario === 'over budget' ? ['scan-incomplete'] : [], github: 'unavailable',
    });
});

it.each([
    [now - day90, true], [now - day90 - 1, false], [now + 1, false],
])('uses the inclusive retention and future bounds on worker end %i', async (end, retained) => {
    const data = await projected([{
        ...smallJob, requestedAt: iso(now - day90 - 2), updatedAt: at, steps: [{ ...cleanStep('failed'), workerId: worker.id }],
    }], [], [{ ...worker, endedAt: iso(end) }]);
    expect(data.coverage).toMatchObject({ incomplete: !retained, excluded: Number(!retained) });
    expect(data.incidents.flatMap(incident => incident.members)).toEqual(retained
        ? [{ source: 'review', at: iso(end), fallback: false, status: 'failed', findings: [] }] : []);
});

it.each([
    { startedAt: iso(now + 1), eligible: false }, { startedAt: iso(now - day90 - 1), eligible: false },
    { startedAt: 'invalid', eligible: false }, { startedAt: iso(now - day90), eligible: true }, { startedAt: at, eligible: true },
])('checks the worker start before using a job fallback ($startedAt)', async ({ startedAt, eligible }) => {
    const steps = [{ ...cleanStep('passed'), workerId: worker.id }];
    const data = await projected([{ ...smallJob, requestedAt: iso(now - day90), updatedAt: at, steps }], [], [{ ...worker, endedAt: '', startedAt }]);
    expect(data.coverage).toMatchObject({ incomplete: !eligible, excluded: Number(!eligible) });
    expect(data.incidents.flatMap(row => row.members)).toEqual(eligible
        ? [{ source: 'review', at, fallback: true, status: 'failed', findings: [] }] : []);
});

it('retains an independently dated worker end alongside an ineligible fallback', async () => {
    const startedAt = iso(now - day90 - 1);
    const steps = [worker.id, 'undated'].map(workerId => ({ ...cleanStep('passed'), workerId }));
    const data = await projected([{ ...smallJob, requestedAt: startedAt, updatedAt: at, steps }], [], [
        { ...worker, startedAt }, { ...worker, id: 'undated', startedAt, endedAt: '' },
    ]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 1 });
    expect(data.incidents[0].members).toEqual([{ source: 'review', at: workerEnd, fallback: false, status: 'failed', findings: [] }]);
});

it('counts qualifying job and run statuses without a usable date', async () => {
    const data = await projected([
        { ...smallJob, status: 'blocked', requestedAt: iso(now + 1), updatedAt: at },
        { ...smallJob, id: 'bad-update', status: 'interrupted', updatedAt: 'invalid' },
        { ...smallJob, ...repaired, id: 'repair-without-start', requestedAt: '', repairCycle: { attempts: 1 } },
        { ...smallJob, id: 'valid', status: 'blocked' },
    ], [
        { ...run, id: 'future', status: 'blocked', endedAt: iso(now + 1) },
        { ...run, id: 'missing', status: 'blocked', endedAt: '' },
        { ...run, id: 'expired', status: 'blocked', endedAt: iso(now - day90 - 1), startedAt: iso(now - day90 - 2) },
    ]);
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: 6, limited: false });
    expect(data.incidents.map(incident => incident.incidentId)).toEqual([deliveryRef('valid')]);
});

it.each(['valid', 'job', 'stage', 'head', 'stop', 'empty stop', 'invalid stop', 'future stop', 'old stop', 'changed job stage', 'changed job head', 'invalid SHA', 'unbound'])(
    'projects repair only for a consistent scoped retry (%s)', async scenario => {
        const scoped = { ...smallJob, stage: 'review', stop: { at }, steps: [cleanStep('passed')] };
        const binding = { job: scoped.id, stage: scoped.stage, head: scoped.head, stop: at };
        const retry = { stage: scoped.stage, head: scoped.head, binding };
        if (scenario === 'job' || scenario === 'stage' || scenario === 'head' || scenario === 'stop') binding[scenario] = 'other';
        if (scenario === 'empty stop') binding.stop = scoped.stop.at = '';
        if (scenario === 'invalid stop') binding.stop = scoped.stop.at = 'malformed';
        if (scenario === 'future stop') binding.stop = scoped.stop.at = iso(now + 1);
        if (scenario === 'old stop') binding.stop = scoped.stop.at = iso(now - day90 - 1);
        if (scenario === 'changed job stage') scoped.stage = 'implement';
        if (scenario === 'changed job head') scoped.head = '3'.repeat(40);
        if (scenario === 'invalid SHA') binding.head = retry.head = scoped.head = 'abc';
        const data = await projected([{ ...scoped, retry: scenario === 'unbound' ? { ...retry, binding: undefined } : retry }]);
        const valid = scenario === 'valid';
        expect(data.incidents.flatMap(incident => incident.members.map(member => member.status))).toEqual(valid ? ['passed', 'repair'] : []);
        expect(data.coverage.excluded).toBe(Number(!valid && scenario !== 'unbound'));
    },
);

it.each(['blocked', 'interrupted'])('retains the %s job separately from a retry or charged repair cycle', async status => {
    const scoped = { ...smallJob, status, stage: 'review', stop: { at }, steps: [cleanStep('passed')] };
    const binding = { job: scoped.id, stage: scoped.stage, head, stop: at };
    const retry = { stage: scoped.stage, head, binding };
    for (const [evidence, repair, excluded] of [
        [{ retry }, true, 0],
        [{ retry: { ...retry, binding: undefined } }, false, 0],
        [{ retry: { ...retry, binding: { ...binding, head: 'a'.repeat(40) } } }, false, 1],
        [{ ...repaired, repairCycle: { attempts: 1 } }, true, 0],
    ] as const) {
        const data = await projected([{ ...scoped, ...evidence }]);
        expect(data.coverage).toMatchObject({ excluded, incomplete: excluded > 0, limited: false });
        expect(data.incidents[0].members.map(member => member.status)).toEqual(repair ? ['passed', status, 'repair'] : ['passed', status]);
    }
    const capped = await projected([{ ...scoped, steps: Array(16).fill(cleanStep('passed')), retry, repairCycle: { attempts: 1 } }]);
    expect(capped.coverage.limited).toBe(true);
    expect(capped.incidents[0].members.map(member => member.status)).toEqual([...Array(14).fill('passed'), status, 'repair']);
});

const finding = (id: string, status: string) => ({ id, status });
const manyFindings = (count: number) => Array.from({ length: count }, (_, i) => finding('independent-' + i, 'fixed'));

it.each(['fixed', 'verified'])('finds %s repair across attempts beyond the findings cap', async status => {
    const data = await projected([{ ...smallJob, steps: [
        cleanStep('passed', 'review', [...manyFindings(8), finding('shared', 'open')]),
        cleanStep('passed', 'review', [...manyFindings(8), finding('shared', status)]),
    ] }]);
    const incident = data.incidents[0], ref = hash(incident.incidentId, 'shared');
    expect(incident.members.map(member => member.status)).toEqual(['passed', 'repair']);
    expect(incident.members.map(member => member.findings.length)).toEqual([8, 8]);
    expect(incident.members[0].findings).toContainEqual({ ref, status: 'open' });
    expect(incident.members[1].findings).toContainEqual({ ref, status });
    expect(data.coverage).toMatchObject({ limited: true, incomplete: false, excluded: 0 });
});

it.each([
    { reports: [[finding('x', 'open'), finding('x', 'fixed')]], excluded: 1 },
    { reports: [[finding('x', 'open')], [...manyFindings(8), finding('x', 'open'), finding('x', 'fixed')]], excluded: 1 },
    { reports: [[finding('x', 'fixed')], [finding('x', 'open')]], excluded: 0 },
    { reports: [[finding('x', 'open')], [finding('y', 'fixed')]], excluded: 0 },
])('suppresses ambiguous or unrelated finding transitions ($excluded exclusions)', async ({ reports, excluded }) => {
    const data = await projected([{ ...smallJob, steps: reports.map(report => cleanStep('passed', 'review', report)) }]);
    expect(data.incidents).toEqual([]);
    expect(data.coverage.excluded).toBe(excluded);
});

it('classifies only the tracked review stage names as review', async () => {
    const stages = ['review', 'lead-pr', 'review-refused', 'repair-diagnosis', 'implement', 'preview-review-notes', 'other-diagnosis'];
    const data = await projected([{ ...smallJob, steps: stages.map(stage => cleanStep('blocked', stage)) }]);
    expect(data.incidents[0].members.map(member => member.source)).toEqual([
        'review', 'review', 'review', 'review', 'worker', 'worker', 'worker',
    ]);
});

it('hashes bounded GitHub ticket keys exactly as recorded', async () => {
    const keys = ['GH-5', 'GH-007', 'GH-0', 'GH-', 'GH-x1', 'JIRA-5', 'GH-' + '1'.repeat(254)];
    const data = await projected(keys.map((key, i) => ({ ...smallJob, key, id: 'ticket-' + i, status: 'blocked' })));
    expect(keys.map((_, i) => data.incidents.find(incident => incident.incidentId === deliveryRef('ticket-' + i))?.ticketRef))
        .toEqual([...keys.slice(0, 3).map(key => hash(1, 'demo', 'example/app', 'ticket', key)), ...Array(4).fill(undefined)]);
});

it.each([undefined, 'c1'])('keeps the original maintenance identity through checkpoint replacement (%s)', async checkpointId => {
    const original = { ...run, checkpointId };
    const followup = { ...run, id: 'second', checkpointId: 'c2', supersedes: [original.id], status: 'completed', endedAt: iso(now - 500) };
    const retry = { ...run, id: 'third', checkpointId: 'c2', status: 'completed', endedAt: iso(now - 100) };
    const linked = { ...run, id: 'fourth', checkpointId: 'c3', supersedes: [retry.id], status: 'completed', endedAt: iso(now - 50) };
    const key = checkpointId ? 'checkpoint/' + checkpointId : 'run/' + original.id;
    for (const history of [[original, followup], [original, followup, retry, linked], [retry, linked, followup, original]]) {
        const data = await projected([], history);
        expect(data.incidents).toHaveLength(1);
        expect(data.incidents[0].incidentId).toBe(maintenanceRef(key));
        expect(data.incidents[0].members.map(member => member.at)).toEqual(history.map(row => row.endedAt).sort().reverse());
        expect(data.coverage.excluded).toBe(0);
    }
});

it.each(['different roots', 'conflicting checkpoint', 'dangling checkpoint', 'cycle'])('withholds ambiguous maintenance ancestry (%s)', async scenario => {
    const a = { ...run }, b = { ...run, id: 'independent' };
    const c = { ...run, id: 'c', checkpointId: 'shared', supersedes: [a.id] };
    const d = { ...run, id: 'd', checkpointId: 'shared', supersedes: [b.id] };
    const retry = { ...run, id: 'checkpoint-retry', checkpointId: 'shared' };
    const history = scenario === 'different roots' ? [a, b, { ...c, supersedes: [a.id, b.id] }]
        : scenario === 'conflicting checkpoint' ? [retry, a, c, b, d]
        : scenario === 'dangling checkpoint' ? [a, b, retry, { ...c, supersedes: ['unknown'] }]
        : [a, b, { ...c, supersedes: [d.id] }, { ...d, supersedes: [c.id] }];
    const data = await projected([], history);
    expect(data.incidents.map(incident => incident.incidentId)).toEqual([maintenanceRef('run/' + a.id), maintenanceRef('run/' + b.id)].sort());
    expect(data.coverage).toMatchObject({ incomplete: true, excluded: history.length - 2 });
});

it.each(['expired', 'expired step', 'in window', 'invalid', 'unrelated', 'dangling'])(
    'retains only established maintenance recovery across retention (%s)', async scenario => {
        const expired = iso(now - day90 - 1);
        const ancestor = {
            ...run,
            startedAt: scenario.startsWith('expired') ? expired : at,
            endedAt: scenario === 'expired' ? expired : scenario === 'invalid' ? 'invalid' : at,
            status: scenario === 'expired step' ? 'completed' : 'blocked',
            steps: scenario === 'expired step' ? [{ at: expired, result: { outcome: 'reroute' } }] : [],
        };
        const retry = {
            ...run, id: 'recovery', status: 'completed', endedAt: workerEnd,
            supersedes: scenario === 'unrelated' ? [] : [scenario === 'dangling' ? 'unavailable' : ancestor.id],
        };
        const data = await projected([], [...(scenario === 'dangling' || scenario === 'unrelated' ? [] : [ancestor]), retry]);
        const retained = scenario.startsWith('expired') || scenario === 'in window';
        expect(data.incidents.map(incident => incident.incidentId)).toEqual(retained ? [maintenanceRef('run/' + ancestor.id)] : []);
        const members = data.incidents.flatMap(incident => incident.members);
        expect(members.map(member => [member.status, member.at])).toEqual(
            scenario === 'in window' ? [['passed', workerEnd], ['blocked', at]]
                : retained ? [['repair', workerEnd]] : [],
        );
        expect(data.coverage.excluded).toBe(Number(scenario !== 'in window' && scenario !== 'unrelated'));
    },
);

it('resolves repeated ancestry in either history order and enforces total depth', async () => {
    const chain = (prefix: string, length: number) => Array.from({ length }, (_, i) => ({
        ...run, id: prefix + '-' + i, status: 'completed', supersedes: i === 0 ? [] : [prefix + '-' + (i - 1)],
    }));
    for (const reverse of [false, true]) {
        const history = [run, ...Array.from({ length: 21 }, (_, i) => chain('chain-' + i, 31)).flat(), ...chain('bound', 32)];
        if (reverse) history.reverse();
        const complete = await projected([], history);
        expect(complete.coverage).toMatchObject({ limited: false, incomplete: false, excluded: 0 });
        expect(complete.incidents.map(incident => incident.incidentId)).toEqual([maintenanceRef('run/' + run.id)]);
        const deep = await projected([], [...history, { ...run, id: 'too-deep', supersedes: ['bound-31'] }]);
        expect(deep.coverage).toMatchObject({ limited: false, incomplete: true, excluded: 1 });
        expect(deep.incidents).toEqual(complete.incidents);
    }
});

it.each([8, 9])('caps findings independently at eight (%i recorded)', async count => {
    const data = await projected([{ ...smallJob, steps: [cleanStep('blocked', 'review', manyFindings(count))] }]);
    expect(data.incidents[0].members[0].findings).toHaveLength(8);
    expect(data.coverage).toMatchObject({ limited: count === 9, incomplete: false, excluded: 0 });
});

it.each([16, 17])('caps members independently at sixteen (%i recorded)', async count => {
    const data = await projected([{ ...smallJob, steps: [...Array(count - 1).fill(cleanStep('passed')), cleanStep('blocked')] }]);
    expect(data.incidents[0].members.map(member => member.status)).toEqual([...Array(15).fill('passed'), 'blocked']);
    expect(data.coverage).toMatchObject({ limited: count === 17, incomplete: false, excluded: 0 });
});

it.each([100, 101])('caps incident count independently at one hundred (%i recorded)', async count => {
    const jobs = Array.from({ length: count }, (_, i) => ({ ...smallJob, id: 'small-' + i, status: 'blocked' }));
    const data = await projected(jobs);
    expect(data.coverage).toMatchObject({ limited: count === 101, incomplete: false, excluded: 0 });
    expect(data.incidents.map(incident => incident.incidentId)).toEqual(jobs.map(row => deliveryRef(row.id)).sort().slice(0, 100));
});

it.each([false, true])('keeps exactly 128 KiB and drops only the oldest whole incident (overflow %s)', async overflow => {
    const repository = 'example/' + 'a'.repeat(overflow ? 82 : 81);
    const jobs = Array.from({ length: 97 }, (_, i) => ({ ...smallJob, id: 'bytes-' + i, steps: Array(11).fill(cleanStep('blocked')) }));
    const oldest = { ...smallJob, id: 'oldest', requestedAt: iso(now - 2000), steps: [cleanStep('blocked')] };
    const state = { coordination: { jobs: overflow ? [...jobs, oldest] : jobs }, maintenance: { runs: [] }, workLog: [], github: { prs: [] } };
    const res = route({ project: { ...snapshot().project, repository }, state }, 'project=demo&repository=' + repository);
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(Buffer.byteLength(text)).toBe(131072);
    const data = feed.parse(JSON.parse(text));
    expect(data.coverage).toMatchObject({ limited: overflow, incomplete: false, excluded: 0 });
    expect(data.incidents.map(incident => incident.incidentId)).toEqual(jobs.map(row => deliveryRef(row.id, repository)).sort());
});

const githubCheck = { name: 'test', sha: head, status: 'completed', conclusion: 'success' };
const inventory = (checks = [githubCheck]) => ({
    status: 'idle', observedAt: at, prs: [{ number: job.pr, checks }],
    checkProvenance: { [job.pr]: { repository: 'example/app', sha: head, observedAt: at } },
});

it.each([
    ['invalid head', 'partial'], ['missing PR', 'partial'], ['malformed PR', 'partial'], ['no recorded PR', 'fresh'],
    ['failed inventory', 'unavailable'], ['error', 'unavailable'], ['disconnected', 'unavailable'],
    ['stale with invalid head', 'stale'], ['matching', 'fresh'],
])('discloses GitHub coverage with %s', async (scenario, coverage) => {
    const github = inventory(), work = { ...smallJob, pr: job.pr, status: 'blocked' };
    if (scenario.includes('invalid head')) work.head = 'abc';
    if (scenario === 'missing PR') github.prs = [];
    if (scenario === 'malformed PR') work.pr = -1;
    if (scenario === 'no recorded PR') work.pr = 0;
    if (scenario === 'disconnected') github.status = 'disconnected';
    if (scenario.startsWith('stale')) github.observedAt = iso(now - 900001);
    const data = await projected([work], [], [], {
        ...github,
        error: scenario === 'error' ? 'synthetic error' : '',
        observationFailure: scenario === 'failed inventory' ? 'pr-inventory' : undefined,
    });
    expect(data.coverage.github).toBe(coverage);
    expect(data.incidents[0].checks).toHaveLength(Number(scenario === 'matching'));
    if (work.head === 'abc' || work.pr <= 0) {
        expect(data.incidents[0].pr).toBeUndefined();
        expect(data.incidents[0].head).toBeUndefined();
    }
});

it.each([8, 9])('limits matching checks independently at eight (%i recorded)', async count => {
    const data = await projected([{ ...smallJob, pr: job.pr, status: 'blocked' }], [], [], inventory(Array(count).fill(githubCheck)));
    expect(data.incidents[0].checks).toHaveLength(8);
    expect(data.coverage).toMatchObject({ limited: count === 9, github: 'fresh' });
});

it.each([{ ...githubCheck, sha: 'a'.repeat(40) }, { ...githubCheck, status: 'unsupported' }])(
    'accounts for rejected checks on both sides of the display cutoff ($status $sha)', async rejected => {
        const matching = Array(9).fill(githubCheck);
        for (const checks of [[rejected, ...matching], [...matching, rejected]]) {
            const data = await projected([{ ...smallJob, pr: job.pr, status: 'blocked' }], [], [], inventory(checks));
            expect(data.incidents[0].checks.map(check => check.sha)).toEqual(Array(8).fill(head));
            expect(data.coverage).toMatchObject({ limited: true, github: 'partial' });
        }
    },
);
