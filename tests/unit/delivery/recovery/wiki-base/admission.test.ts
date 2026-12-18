import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { HEAD, cleanupFakes } from '../../support/fake-github';
import { Conversations } from '../../../../../server/conversations/conversations';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { savedStaleBaseWriter, verifyResumedBaseUpdate } from '../../../../../server/delivery/recovery/stale-base-update';
import { conflictRefreshInstruction } from '../../../../../server/delivery/harness/stage-instructions';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { inventoryStartupWait } from '../../../../../server/scheduling/inventory-startup-wait';
import { fixture, LOCAL, NEW, TREE } from './fixture';
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('one operator decision preserves the completed merge and returns the card before writer dispatch',async()=>{
    const {f,job,admit,run,visibility,git,coordinator,card,selected,pull,uncertainPush}=fixture(), {store,engine,delivery}=f;
    const history=structuredClone(job.steps);
    expect(savedStaleBaseWriter(store,job)).toBeUndefined();
    const receipt=await admit();
    expect(await admit()).toEqual(receipt);
    const requests=store.state.coordination!.requests!;
    expect(requests).toHaveLength(1);
    const request=requests[0];
    visibility.ownership.status='owned';
    expect(inventoryStartupWait(store,request,coordinator.sessionBridge)?.state).toBe('waiting');
    visibility.ownership.status='clear';
    const view=(id:string)=>scheduledWork({store,engine,coordinator,conversations:new Conversations(store,engine,store.dataRoot)},
        coordinator.dependencyStores(),store.clock.now()).find(x=>x.work.id===id)!;
    expect(view(request.id).eligibility.state).toBe('runnable');
    await run(request);
    expect(request.status,request.detail).toBe('completed');
    expect(git.kept).toBe(LOCAL);
    expect(job).toMatchObject({status:'queued',head:HEAD,steps:history,baseRefreshResume:{localHead:LOCAL,wikiBase:{tree:TREE}}});
    expect(view(job.id).eligibility.state).toBe('waiting');
    scheduleStoppedCards(store);
    await run(requests.find(r=>r.action==='reconcile-stopped-card')!);
    expect(card.status).toBe('progress');
    expect(view(job.id).eligibility.state).toBe('runnable');
    expect(view(job.id).claimEligible?.()).toBe(true);
    pull.mergeable=null;
    pull.mergeable_state='unknown';
    uncertainPush(false);
    await verifyResumedBaseUpdate(delivery,job);
    const prompt=conflictRefreshInstruction(store.project,job,store.dataRoot);
    for(const required of ['exactly '+selected.target,'git merge --no-commit','node scripts/wiki/build-graph.cjs',
        selected.graphBlob,'git write-tree equals '+TREE,'node scripts/wiki/check.cjs','all required repository checks']) expect(prompt).toContain(required);
    expect(prompt).not.toContain('regenerate derived catalog');
    expect(await admit()).toEqual({id:receipt.id,status:'completed'});
    expect(f.state.mutations).toHaveLength(1);
});

test.each([
    ['published','original open PR'],['remote','published head or target moved'],['target','published head or target moved'],
    ['issue owner','admitted owner or stopped card changed'],['PR owner','issue and PR both require'],
    ['effect','subject writes must be settled'],['latest PR owner','issue and PR both require'],
    ['original file','original wiki checks changed'],['empty original','original wiki checks must be nonempty'],
    ['original step','original wiki checks changed'],
])('refuses resumed dispatch on %s drift even with pending mergeability',async (fault,reason)=>{
        const {f,job,admit,run,pull,visibility,uncertainPush,checks}=fixture(),{store,delivery}=f;
        await admit();
        const req=store.state.coordination!.requests![0];
        await run(req);
        expect(req.status,req.detail).toBe('completed');
        scheduleStoppedCards(store);
        await run(store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card')!);
        pull.mergeable=null;
        pull.mergeable_state='unknown';
        await verifyResumedBaseUpdate(delivery,job);
        const resume=structuredClone(job.baseRefreshResume);
        if(fault==='published') pull.head.sha=NEW;
        if(fault==='remote') f.state.remote[job.branch]=NEW;
        if(fault==='target') f.state.targetTip=NEW;
        if(fault==='issue owner') f.state.issue.assignees=[];
        if(fault==='PR owner') visibility.prOwnership.status='owned';
        if(fault==='effect') uncertainPush();
        if(fault==='original file') writeFileSync(checks,'replaced');
        if(fault==='empty original') writeFileSync(checks,'');
        if(fault==='original step') job.steps.at(-1)!.result.summary='changed';
        if(fault==='latest PR owner') {
            let reads=0;
            const refresh=delivery.sessionBridge!.refresh;
            delivery.sessionBridge!.refresh=async()=>{
                if(++reads===2) visibility.prOwnership.status='owned';
                return refresh();
            };
        }
        await expect(verifyResumedBaseUpdate(delivery,job)).rejects.toThrow(reason);
        expect(job.baseRefreshResume).toEqual(resume);
        expect(req.status).toBe('completed');
    });

test.each(['stop time','card stage'])('refuses a commented card from a different %s before admission',async fault=>{
    const {f,job,admit}=fixture();
    if(fault==='stop time') job.stop!.at=new Date(Date.parse(job.stop!.at)+1000).toISOString();
    if(fault==='card stage') job.stoppedCard!.stage='lead-pr';
    await expect(admit()).rejects.toThrow('exact stopped wiki update');
    expect(f.store.state.coordination!.requests??[]).toEqual([]);
});

test.each(['dirty','effect','candidate','owner','claim','partial','published','target','mergeability','card','request','checks','binding','tree','graph'])(
    'stops before local recovery on %s drift',async fault=>{
        const {admit,run,job,git,checks,stem,visibility,f,card,pull}=fixture(),{store}=f;
        await admit();
        const req=store.state.coordination!.requests![0];
        if(fault==='dirty') f.state.local.dirty=true;
        if(fault==='effect') store.putEffect({...store.getEffect(stem+'block')!,id:'other',status:'uncertain'});
        if(fault==='candidate') job.head=NEW;
        if(fault==='owner') visibility.ownership.status='owned';
        if(fault==='partial') visibility.complete=false;
        if(fault==='claim') store.claimWork({projectId:store.project.id,kind:'delivery',id:job.id},'developer',job.stage);
        if(fault==='published') pull.head.sha=NEW;
        if(fault==='target') f.state.targetTip=NEW;
        if(fault==='mergeability') { pull.mergeable=null; pull.mergeable_state='unknown'; }
        if(fault==='card') card.status='progress';
        if(fault==='checks') writeFileSync(checks,'changed');
        if(fault==='binding') req.wikiBase!.binding='0'.repeat(64);
        if(fault==='graph') req.wikiBase!.selection.graphBlob=NEW;
        if(fault==='tree') req.wikiBase!.tree=NEW;
        if(fault==='request') store.state.coordination!.requests!.push({...req,id:crypto.randomUUID()});
        await run(req);
        expect(req.status).toBe('blocked');
        expect(git.kept).toBe('');
        expect(job.baseRefreshResume).toBeUndefined();
        expect(f.state.mutations).toEqual([]);
    });

test('an unresolved source finding is not PR metadata',async()=>{
    const {admit,f}=fixture('source-regression');
    await expect(admit()).rejects.toThrow('blocking findings');
    expect(f.store.state.coordination?.requests??[]).toEqual([]);
});

test('the operator command accepts only an exact project and the original immutable selection',async()=>{
    const {commandRoute}=await import('../../../../../server/office/http/commands');
    const {f,job,selected,coordinator}=fixture(),{store,engine}=f;
    let fenced=true;
    const context={store,engine,coordinator,offices:{fenced:()=>fenced}} as unknown as Parameters<typeof commandRoute>[2];
    const submit=async(wikiBase:unknown,extra='')=>{
        const url=new URL('http://localhost/api/commands?project='+store.project.id+extra);
        const body=JSON.stringify({action:'resume-wiki-base',key:job.key,wikiBase});
        return (await commandRoute(new Request(url,{method:'POST',body}),url,context))!.json();
    };
    await expect(submit(selected)).rejects.toThrow();
    fenced=false;
    await expect(submit(selected,'&project=another')).rejects.toThrow();
    await expect(submit({...selected,target:undefined})).rejects.toThrow();
    await expect(submit({...selected,graphBlob:undefined})).rejects.toThrow();
    await expect(submit({...selected,graphBlob:'not-a-blob'})).rejects.toThrow();
    await expect(submit({...selected,worker:crypto.randomUUID()})).rejects.toThrow();
    const request=await submit(selected);
    expect(await submit(selected)).toEqual(request);
    await expect(submit({...selected,target:NEW})).rejects.toThrow();
    await expect(submit({...selected,graphBlob:HEAD})).rejects.toThrow();
    expect(store.state.coordination!.requests).toHaveLength(1);
    expect(f.state.mutations).toEqual([]);
});
