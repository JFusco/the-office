import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { fixture, LOCAL, NEW } from './fixture';

afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('a new PR owner after the salvage write prevents resetting the checkout',async()=>{
    const {f,admit,run,git,visibility,job}=fixture();
    await admit();
    const request=f.store.state.coordination!.requests![0];
    Object.defineProperty(visibility.prOwnership,'status',{get:()=>git.kept ? 'owned' : 'clear'});
    await run(request);
    expect(request.status,request.detail).toBe('blocked');
    expect(request.detail).toContain('issue and PR both require');
    expect(git.kept).toBe(LOCAL);
    expect(f.state.local.head).toBe(LOCAL);
    expect(job.status).toBe('blocked');
    expect(job.baseRefreshResume).toBeUndefined();
});

test.each([
    ['unchanged','isolated dispatch'],['PR owner','issue and PR both require'],['checks','original wiki checks changed'],
    ['candidate','Candidate changed'],['target','published head or target moved'],['effect','subject writes must be settled'],
    ['selection','resumed wiki decision changed'],
])('wiki writer dispatch verifies %s after reading delivery hints',async(fault,reason)=>{
    const {f,job,admit,run,visibility,checks,uncertainPush}=fixture();
    const {store,engine,delivery,state}=f;
    await admit();
    const requests=store.state.coordination!.requests!;
    await run(requests[0]);
    scheduleStoppedCards(store);
    await run(requests.find(r=>r.action==='reconcile-stopped-card')!);
    const writer=vi.spyOn(engine.agents,'run').mockRejectedValue(Error('isolated dispatch'));
    engine.agents.knowledgeContext={stores:new Map([[store.project.id,store]]),brain:undefined!};
    const execute=delivery.execute;
    let observed=false;
    delivery.execute=async(program,args,opts)=>{
        if(program==='git' && args[0]==='show' && args[1]===HEAD+':package.json'){
            observed=true;
            if(fault==='PR owner') visibility.prOwnership.status='owned';
            if(fault==='checks') writeFileSync(checks,'replacement');
            if(fault==='candidate') state.local.dirty=true;
            if(fault==='target') state.targetTip=NEW;
            if(fault==='effect') uncertainPush();
            if(fault==='selection') delete job.baseRefreshResume;
            return '{}';
        }
        return execute(program,args,opts);
    };
    await claimedDelivery(store,job,()=>delivery.step(job));
    expect(observed,job.detail).toBe(true);
    expect(job.detail).toContain(reason);
    expect(writer).toHaveBeenCalledTimes(fault==='unchanged'?1:0);
    if(fault==='PR owner'){
        scheduleStoppedCards(store);
        expect(job.status).toBe('queued');
        expect(job.stoppedCard?.phase).toBe('released');
        expect(job.stop).toBeUndefined();
    } else expect(job.status).toBe('blocked');
});
