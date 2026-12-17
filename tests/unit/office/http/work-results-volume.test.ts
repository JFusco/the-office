import { it, expect, vi } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { apiRoute } from '../../../../server/office/http/api-routes';
import { workResults } from '../../../../server/office/http/work-results';
import { feed } from '../../../../server/office/work-results/contract';
import { at, example, requestFor, selection, host } from './work-results-fixture';

const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
function freeze<T>(obj:T) {
    if(obj && typeof obj==='object') {
        for(const child of Object.values(obj))freeze(child);
        Object.freeze(obj);
    }
    return obj;
}
it('preserves the exact v1 contract including incomplete coverage',async()=>{
    const read=(name:string)=>readFileSync('tests/fixtures/work-results/'+name,'utf8');
    const sums=JSON.parse(read('sha256.json'));
    for(const name of ['sample.json','limited.json','origins.json'])expect(hash(read(name))).toBe(sums[name]);
    for(const name of ['sample.json','limited.json']){
        const body=await workResults(requestFor(),'demo',example(false,name==='limited.json'),at).text();
        expect(body+'\n').toBe(read(name));
    }
});
const selectionProject = 'a'.repeat(63);
const selectionRepository = 'b'.repeat(39) + '/' + 'c'.repeat(61);
const encode = (value: string) => Array.from(value, char => '%' + char.charCodeAt(0).toString(16)).join('');
const exactSelection = 'project=' + encode(selectionProject) + '&repository=' + encode(selectionRepository);
const oversizedSelection = exactSelection + 'c';
const exactStore = example(false, false, selectionRepository);
exactStore.project.id = selectionProject;
const oversizedStore = { ...exactStore, project: { ...exactStore.project, repository: selectionRepository + 'c' } };

function expectHeaders(response: Response) {
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.has('access-control-allow-origin')).toBe(false);
}

it('dispatches only the selected project before any dashboard, provider or write dependency',async()=>{
    const store=example();
    const invalid = { error: 'Invalid selection' };
    const unavailable = { error: 'Unavailable' };
    const forbidden = { error: 'Forbidden' };
    const azure = { ...store, project: { ...store.project, provider: 'azure' } };
    const disabled = { ...store, state: { ...store.state, paused: false, coordination: { ...store.state.coordination, enabled: false } } };
    const active = { ...store, state: { ...store.state, paused: false } };
    expect(Buffer.byteLength(exactSelection)).toBe(512);
    expect(Buffer.byteLength(oversizedSelection)).toBe(513);
    const clock = vi.spyOn(Date, 'now').mockReturnValue(at);
    try {
        const expected = await workResults(requestFor(), 'demo', store, at).json();
        expect(expected.incidents).toHaveLength(1);
        for (const [request, status, body, selectedStore, project] of [
            [requestFor(), 200, expected, store, 'demo'],
            [requestFor(), 200, expected, disabled, 'demo'],
            [requestFor(), 200, expected, active, 'demo'],
            [requestFor('repository=example%2Fapp'), 400, invalid, store, 'demo'],
            [requestFor('project=&repository=example%2Fapp'), 400, invalid, store, 'demo'],
            [requestFor(selection + '&project=demo'), 400, invalid, store, 'demo'],
            [requestFor(selection.replace('demo', 'other')), 404, unavailable, store, 'demo'],
            [requestFor(), 404, unavailable, undefined, 'demo'],
            [requestFor(), 404, unavailable, azure, 'demo'],
            [requestFor(selection, 'POST'), 405, { error: 'GET required' }, store, 'demo'],
            [requestFor(selection, 'GET', { host, origin: 'http://example.invalid' }), 403, forbidden, store, 'demo'],
            [requestFor(selection, 'GET', { host: 'example.invalid' }), 403, forbidden, store, 'demo'],
            [requestFor(exactSelection), 200, undefined, exactStore, selectionProject],
            [requestFor(oversizedSelection), 400, invalid, oversizedStore, selectionProject],
        ] as const) {
            const context = new Proxy({ store: selectedStore, project }, { get(target, prop) {
                if (prop !== 'store' && prop !== 'project') throw Error('Unexpected dependency');
                return target[prop];
            } });
            const res = await apiRoute(request, new URL(request.url), context as unknown as Parameters<typeof apiRoute>[2]);
            expect(res?.status).toBe(status);
            expectHeaders(res!);
            if (status === 200 && project === selectionProject) {
                const result = feed.parse(await res!.json());
                expect(result).toMatchObject({ project, repository: selectionRepository, coverage: expected.coverage });
                expect(result.incidents).toHaveLength(1);
            } else expect(await res!.json()).toEqual(body);
        }
    } finally { clock.mockRestore(); }
});
it('checks 10,000 scoped, bounded, read-only requests including 100 batches of 20',async()=>{
    let seed=4318,maxBytes=0;
    const random=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const stores=freeze([example(),example(true),exactStore,oversizedStore]),before=hash(JSON.stringify(stores));
    const times:number[]=[],counts=[0,0,0,0,0,0];
    const one=async(kind:number)=>{
        counts[kind]++;
        const over=kind===4 && random()%2===1;
        const query=kind===1?'project=demo':kind===2?selection+'&repository=example%2Fapp':
          kind===3?selection.replace('example','another'):kind===4?(over?oversizedSelection:exactSelection):selection;
        const expected=kind===3?404:(kind===1||kind===2||over)?400:200;
        const req=requestFor(query),store=stores[kind===4?(over?3:2):Number(kind===5)];
        const project=kind===4?selectionProject:'demo';
        const guarded=new Proxy(store,{get(target,key){
            if(key!=='state'&&key!=='project')throw Error('Unexpected effect');
            return target[key];
        }});
        const start=performance.now(),res=workResults(req,project,guarded,at);
        times.push(performance.now()-start);
        assert.equal(res.status,expected);
        assert.equal(res.headers.get('cache-control'),'no-store');
        assert.equal(res.headers.get('x-content-type-options'),'nosniff');
        assert.equal(res.headers.has('access-control-allow-origin'),false);
        const body=await res.text();
        maxBytes=Math.max(maxBytes,Buffer.byteLength(body));
        assert.ok(maxBytes<=131072 && !body.includes('EXCLUDED_MARKER_'));
        if(expected===200) {
            const value=feed.parse(JSON.parse(body));
            assert.equal(value.project,project);
            assert.equal(value.repository,kind===4?selectionRepository:'example/app');
            assert.equal(value.incidents.length,1);
            assert.deepEqual(value.coverage,{limited:false,incomplete:false,excluded:0,reasons:[],github:kind===5?'stale':'fresh'});
            assert.equal(value.incidents[0].checks.length,kind===5?0:1);
        } else assert.deepEqual(JSON.parse(body),{error:expected===404?'Unavailable':'Invalid selection'});
    };
    for(let i=0;i<8000;i++)await one(Math.max(0,Math.floor(i/1000)-2));
    assert.deepEqual(counts,[3000,1000,1000,1000,1000,1000]);
    for(let i=0;i<100;i++)await Promise.all(Array.from({length:20},()=>one(random()%6)));
    expect(hash(JSON.stringify(stores))).toBe(before);
    expect(times).toHaveLength(10000);
    times.sort((a,b)=>a-b);
    console.log(JSON.stringify({requests:times.length,seed:4318,p50ms:times[4999],p95ms:times[9499],p99ms:times[9899],maxBytes}));
});
