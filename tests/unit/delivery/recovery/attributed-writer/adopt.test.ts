import { afterEach,expect,test,vi } from 'vitest';
import { writeFileSync } from 'node:fs';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { enqueueRequest } from '../../../../../server/scheduling/requests';
import { originalAdoption } from '../../../../../server/delivery/recovery/attributed-writer/receipt';
import { officeCapacity } from '../../../../../server/office/projects';
import { Scheduler } from '../../../../../server/scheduling/scheduler';
import { cleanupFakes } from '../../support/fake-github';
import { stoppedWriter } from './fixture';

// A fixture manifest seals this isolated invocation. There is no request or configuration field for overriding the production manifest.
vi.mock('../../../../../server/delivery/recovery/attributed-writer/original',async importOriginal=>{
    const actual=await importOriginal<typeof import('../../../../../server/delivery/recovery/attributed-writer/original')>();
    const original={...actual.original};
    return {original,attributedRequest:(project:string,request:Parameters<typeof actual.attributedRequest>[1])=>
        actual.attributedRequest(project,{...request,head:request.head===original.worker?actual.original.worker:''})};
});
afterEach(()=>{delete LOCAL_BINDINGS.delivery;vi.restoreAllMocks();vi.unstubAllEnvs();cleanupFakes();});
const pump=async(f:Awaited<ReturnType<typeof stoppedWriter>>)=>{
    await new Scheduler(officeCapacity()).pump([{store:f.store,items:[f.queue()]}]);
};
test('adopts the original finished result through a scheduler claim and retains a durable receipt after later review',async()=>{
    const f=await stoppedWriter(), before=structuredClone(f.job.writerRestarts),approach=structuredClone(f.job.approach);
    f.bridge.firstCompleteAt='';expect(f.queue().eligibility.state).toBe('waiting');
    f.bridge.firstCompleteAt=f.worker.endedAt;expect(f.queue().eligibility.state).toBe('runnable');
    await pump(f);
    expect(f.request.detail).not.toMatch(/Error/);
    expect(f.request.status).toBe('completed');expect(f.job.stage).toBe('review');expect(f.job.head).toBe(f.result.commit);
    expect(f.job.approach).toEqual(approach);expect(f.job.writerRestarts).toEqual(before);expect(f.job.steps.at(-1)?.result).toEqual(f.result);
    expect(f.models()).toBe(1);expect(f.calls.some(c=>c.startsWith('git push'))).toBe(false);
    f.request.status='interrupted';f.job.stage='prepare-pr';f.store.save();
    const {store}=f.reopen(), req=store.state.coordination!.requests!.find(r=>r.id===f.request.id)!;
    expect(originalAdoption(store,req)?.id).toBe(req.id);
    expect(enqueueRequest(store,req.action,req.key,req.head)).toBe(req);
    expect(store.state.coordination!.jobs!.find(j=>j.id===f.job.id)?.stage).toBe('prepare-pr');
});
test.each(['remote head','target','dirty checkout','assignee','inventory','card revision','uncertain effect','prior push','checks','changed input'])('preserves the stopped job on %s',async fault=>{
    const f=await stoppedWriter(),history=structuredClone(f.job.steps),count=f.store.state.workLog!.length;
    if(fault==='remote head')f.live.head='0'.repeat(40);
    if(fault==='target')f.live.base='0'.repeat(40) as typeof f.live.base;
    if(fault==='dirty checkout')f.live.clean=false;
    if(fault==='assignee')f.live.assignee='another-owner';
    if(fault==='inventory')f.live.owner='active';
    if(fault==='card revision')f.live.cardRevision='2004-03-02T01:00:00.000Z';
    if(fault==='checks')writeFileSync(f.path(),'replacement output');
    if(fault==='changed input')Object.assign(f.job,{featureBinding:{id:'changed'}});
    if(fault==='uncertain effect'||fault==='prior push'){
        const first=f.store.db.prepare('SELECT * FROM effects WHERE id LIKE ?').get('%:push:%') as {body:string;work_key:string};
        const e=JSON.parse(first.body);e.id+=':unexpected';e.status=fault==='prior push'?'verified':'uncertain';e.payload.head=f.result.commit;
        f.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)').run(e.id,first.work_key,e.status,JSON.stringify(e));
    }
    await pump(f);
    expect(f.request.status).toBe('blocked');expect(f.job.status).toBe('blocked');expect(f.job.steps).toEqual(history);
    expect(f.store.state.workLog).toHaveLength(count);expect(originalAdoption(f.store,f.request)).toBeUndefined();
});
