import { appendFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { Conversations } from '../../../../../server/conversations/conversations';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import { cleanupFakes } from '../../support/fake-github';
import { expiredWriter } from './expired-writer';
import { quotaRestartDecision } from '../../../../../server/delivery/attempts/quota/operator-restart';
import { quotaOriginal } from '../../../../../server/delivery/attempts/quota/original';
import { writerRestartCandidate } from '../../../../../server/delivery/attempts/restart-writer';
import { assessDeliveryEligibility } from '../../../../../server/delivery/harness/delivery-authority';
import { scheduleStoppedCards, waitingForCard } from '../../../../../server/delivery/stopped-card/schedule';

afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('only a confirmed original stop queues once and leaves the board return with the harness',async()=>{
    const {f,job,work,now,preview}=expiredWriter(), saved=structuredClone(work);
    expect(writerRestartCandidate(f.store,job,now)).toBeNull();
    expect(()=>quotaOriginal(f.store,job,work)).toThrow();
    const proof=await quotaRestartDecision(f.delivery,job.key,preview);
    expect(job.status).toBe('blocked');
    const approval={...preview,decision:'restart',proof:proof.proof};
    const result=await quotaRestartDecision(f.delivery,job.key,approval);
    expect(result).toMatchObject({queued:true,proof:proof.proof});
    expect(work).toEqual(saved);
    expect(job).toMatchObject({status:'queued',stage:'update-base',writerRestarts:[{workId:work.id,accepted:job.head,ref:''}]});
    expect(assessDeliveryEligibility(f.store,job).eligible).toBe(true);
    expect(waitingForCard(job)).toBe(true);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests).toContainEqual(expect.objectContaining({action:'reconcile-stopped-card',head:'card'}));
    const reopened=f.reopen();
    expect(await quotaRestartDecision(reopened.delivery,job.key,approval)).toEqual(result);
    expect(reopened.delivery.jobs[0].writerRestarts).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});

test.each(['recent','hold','tools','result','head','owner','request','effect','board','target','login','dirty','partial','stop','pause','changed transcript','proof'])(
    'refuses %s without changing the budget',async fault=>{
        const {f,job,work,preview,file,dir,pull,issue,login,observations}=expiredWriter();
        const before=await quotaRestartDecision(f.delivery,job.key,preview);
        if(fault==='recent') vi.mocked(f.store.clock.now).mockReturnValue(new Date(Date.parse(work.endedAt)+7200000));
        if(fault==='hold') observations.record({...work.quotaRefusal!,worker:crypto.randomUUID(),until:'2099-01-01T00:00:00Z'});
        if(fault==='tools') appendFileSync(file,'\n{"type":"tool_use"}');
        if(fault==='changed transcript') appendFileSync(file,'\n{"type":"cost-state"}');
        if(fault==='result') writeFileSync(resolve(dir,'completed-output.json'),'{}');
        if(fault==='head') pull.head.sha='1'.repeat(40);
        if(fault==='owner') f.engine.implementationOwnership=async()=>({complete:true,fresh:true,ownership:{status:'owned'}});
        if(fault==='partial') f.engine.implementationOwnership=async()=>({complete:false,fresh:true,ownership:{status:'clear'}});
        if(fault==='request') f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'other',job.stage);
        if(fault==='effect') {
            const block=f.store.getEffect('harness:'+job.id+':stopped-card:card:block')!;
            f.store.putEffect({...block,id:'other',status:'uncertain'});
        }
        if(fault==='board') issue.editedAt='2026-01-01T00:00:00Z';
        if(fault==='target') f.state.targetTip='3'.repeat(40);
        if(fault==='login') login.key='1'.repeat(64);
        if(fault==='dirty') f.state.local.dirty=true;
        if(fault==='stop') job.stop!.at=work.endedAt;
        if(fault==='pause') f.store.state.paused=true;
        await expect(quotaRestartDecision(f.delivery,job.key,{...preview,decision:'restart',
            proof:fault==='proof'?'0'.repeat(64):before.proof})).rejects.toThrow();
        expect(job.status).toBe('blocked');
        expect(job.writerRestarts).toBeUndefined();
        expect(f.state.mutations).toEqual([]);
    });

test('the scheduler returns the card once before the writer is claimable', async () => {
    const {f,job,preview,issue}=expiredWriter(), {store,engine,delivery}=f;
    const {proof}=await quotaRestartDecision(delivery,job.key,preview);
    await quotaRestartDecision(delivery,job.key,{...preview,decision:'restart',proof});
    const coordinator=new Coordinator(store,engine,delivery.execute);
    const view=()=>scheduledWork({store,engine,coordinator,conversations:new Conversations(store,engine,store.dataRoot)},
        coordinator.dependencyStores(),store.clock.now()).find(x=>x.work.id===job.id)!;
    expect(view().eligibility.state).toBe('waiting');
    scheduleStoppedCards(store);
    const request=store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card')!;
    request.status='working';
    const claim=store.claimWork({projectId:store.project.id,kind:'reconciliation',id:request.id},'Morgan',request.action)!;
    await withAssignment(claim,'delivery',()=>runStoppedCardRequest(delivery,request));
    request.status='completed';
    store.finishClaim(claim.id,'completed');
    expect(issue.status).toBe('progress');
    expect(f.state.mutations).toHaveLength(1);
    expect(view().eligibility.state).toBe('runnable');
    expect(view().claimEligible?.()).toBe(true);
});

test('a competing owner during the last read or a deployment fence leaves the decision unspent', async () => {
    const {f,job,preview}=expiredWriter();
    const {proof}=await quotaRestartDecision(f.delivery,job.key,preview);
    let reads=0;
    f.engine.implementationOwnership=async()=>({fresh:true,complete:true,ownership:{status:++reads===4?'owned':'clear'}});
    const approved={...preview,decision:'restart',proof};
    await expect(quotaRestartDecision(f.delivery,job.key,approved)).rejects.toThrow('ownership');
    await expect(quotaRestartDecision(f.delivery,job.key,approved,()=>true)).rejects.toThrow();
    expect(job.status).toBe('blocked');
    expect(job.writerRestarts).toBeUndefined();
});

test('a deployment fence acquired during the final ownership read leaves the decision unspent', async () => {
    const {f,job,preview}=expiredWriter();
    const {proof}=await quotaRestartDecision(f.delivery,job.key,preview);
    const original=structuredClone(job);
    let reads=0, fenced=false;
    f.engine.implementationOwnership=async()=>{
        if (++reads===4) fenced=true;
        return {fresh:true,complete:true,ownership:{status:'clear'}};
    };
    await expect(quotaRestartDecision(f.delivery,job.key,{...preview,decision:'restart',proof},()=>fenced))
        .rejects.toThrow('Original quota evidence changed');
    expect(reads).toBe(4);
    expect(fenced).toBe(true);
    expect(job).toEqual(original);
    expect(f.state.mutations).toEqual([]);
});

test('an interrupted salvage ref read leaves the approval unspent and retry queues one restart', async () => {
    const {f,job,work,preview}=expiredWriter();
    const {proof}=await quotaRestartDecision(f.delivery,job.key,preview);
    const original=structuredClone(job), approved={...preview,decision:'restart',proof};
    const ref='refs/office/salvage/'+job.id+'/'+work.id;
    f.state.fail=(program,args)=>program==='git' && args[0]==='for-each-ref' && args.includes(ref)
        ? 'interrupted salvage ref read' : false;
    await expect(quotaRestartDecision(f.delivery,job.key,approved)).rejects.toThrow('interrupted salvage ref read');
    expect(job).toEqual(original);
    expect(f.state.mutations).toEqual([]);

    f.state.fail=()=>false;
    const result=await quotaRestartDecision(f.delivery,job.key,approved);
    expect(result).toMatchObject({queued:true,proof});
    expect(job).toMatchObject({status:'queued',writerRestarts:[{workId:work.id,accepted:original.head,quotaDecision:{proof}}]});
    expect(await quotaRestartDecision(f.delivery,job.key,approved)).toEqual(result);
    expect(job.writerRestarts).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});

test('rollback restores the original worker, card, stop and budget',async()=>{
    const {f,job,preview}=expiredWriter();
    const {proof}=await quotaRestartDecision(f.delivery,job.key,preview);
    const original=structuredClone(job);
    vi.spyOn(f.store,'emit').mockImplementationOnce(()=>{ throw Error('write refused'); });
    await expect(quotaRestartDecision(f.delivery,job.key,{...preview,decision:'restart',proof})).rejects.toThrow('write refused');
    expect(job).toEqual(original);
});

test('the operator API requires an exact project and binds the proven historical PR base to the live target', async () => {
    const {commandRoute}=await import('../../../../../server/office/http/commands');
    const {f,job,preview,pull}=expiredWriter(), {store,engine}=f;
    const base='7'.repeat(40), target=f.state.targetTip, execute=f.delivery.execute;
    pull.base.sha=base;
    const repo={nameWithOwner:store.project.repository};
    let drift=false;
    f.delivery.execute=async(program,args,options)=>{
        if(program==='gh' && args[1]?.includes('/compare/'))
            return JSON.stringify({status:'ahead',ahead_by:1,behind_by:0,base_commit:{sha:base},merge_base_commit:{sha:base}});
        if(program==='gh' && args[1]==='graphql' && options?.input?.includes('baseRef{target{oid}}')){
            const ref={target:{oid:target}};
            if(drift) f.state.targetTip='3'.repeat(40);
            return JSON.stringify({data:{repository:{ref,pullRequest:{number:job.pr,url:job.prUrl,state:'OPEN',isDraft:false,
                headRefOid:job.head,headRefName:job.branch,baseRefName:store.project.target,baseRefOid:base,baseRef:ref,
                headRepository:repo,baseRepository:repo,mergeable:'CONFLICTING',mergeStateStatus:'DIRTY'}}}});
        }
        return execute(program,args,options);
    };
    const context={store,engine,coordinator:{execute:f.delivery.execute},offices:{fenced:()=>false}} as unknown as Parameters<typeof commandRoute>[2];
    const send=async(quotaRestart:unknown,extra='')=>{
        const url=new URL('http://localhost/api/commands?project='+store.project.id+extra);
        const body=JSON.stringify({action:'restart-expired-quota-writer',key:job.key,quotaRestart});
        return (await commandRoute(new Request(url,{method:'POST',body}),url,context))!.json();
    };
    await expect(send(preview,'&project=another')).rejects.toThrow('exact GitHub project');
    const result=await send(preview);
    expect(result).toMatchObject({queued:false,base,target});
    const approval={...preview,decision:'restart',proof:result.proof};
    drift=true;
    await expect(send(approval)).rejects.toThrow();
    expect(job.status).toBe('blocked');
    drift=false;
    f.state.targetTip=target;
    expect(await send(approval)).toMatchObject({queued:true,base,target});
    expect(f.state.mutations).toEqual([]);
});
