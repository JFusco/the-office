import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createWikiChecks } from '../../../../../server/delivery/recovery/wiki-base/checks';
import { afterEach, expect, test, vi } from 'vitest';
import { BASE, HEAD, cleanupFakes } from '../../support/fake-github';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { deliveryInputSha256 } from '../../../../../server/github/github-context';
import { verifyWikiResult } from '../../../../../server/delivery/recovery/wiki-base/verify';
import { verifyResumedBaseUpdate } from '../../../../../server/delivery/recovery/stale-base-update';
import { enqueueRequest } from '../../../../../server/scheduling/requests';
import { stopReason } from '../../../../../server/delivery/pipeline/stop-reason';
import { acceptStageResult } from '../../../../../server/delivery/pipeline/accept-stage-result';
import { teamReviewedHead } from '../../../../../server/delivery/readiness/team-review';
import { conflictRefreshesUsed } from '../../../../../server/delivery/repairs/conflict-refresh-budget';
import type { StageResult } from '../../../../../src/shared';
import { CLEAN, fixture, LOCAL, NEW, TREE } from './fixture';
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

async function resumed(){
    const x=fixture(),{admit,run,f,checks,result,job}=x;
    await admit();
    const request=f.store.state.coordination!.requests![0];
    await run(request);
    expect(request.status,request.detail).toBe('completed');
    scheduleStoppedCards(f.store);
    await run(f.store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card')!);
    await verifyResumedBaseUpdate(f.delivery,job);
    const uncited=checks+'.uncited';
    writeFileSync(uncited,'Old checks');
    const writer=f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'developer',job.stage)!;
    job.status='working';
    const dir=withAssignment(writer,'delivery',()=>createWikiChecks(f.store,job));
    const path=resolve(dir,'checks.txt');
    writeFileSync(path,'Checks on '+NEW);
    const fresh: StageResult={...result,commit:NEW,findings:[],evidence:[{...result.evidence[0],commit:NEW,path,
        observedAt:f.store.clock.now().toISOString()}]};
    const verify=(target=BASE)=>withAssignment(writer,'delivery',()=>verifyWikiResult(f.delivery,job,fresh,target));
    const apply=()=>acceptStageResult.call(f.delivery,{job,result:fresh,project:f.store.project,root:f.store.dataRoot,issue:f.state.issue,
        role:job.stage==='update-base'?'developer':'lead',continuation:undefined,reviewStart:undefined,inputSha256:deliveryInputSha256(f.store,job.key),
        beforeWorkers:new Set([x.worker.id]),candidateAtStart:JSON.stringify({id:job.id,stage:job.stage,head:job.head,branch:job.branch,worktree:job.worktree}),
        technicalPhase:false});
    const accept=async()=>{
        const claim=job.stage==='update-base' ? writer : f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'lead',job.stage)!;
        job.status='working';
        try { await withAssignment(claim,'delivery',apply); }
        catch(error) {
            job.status='blocked';
            job.stop=stopReason(error,false,f.store.clock.now());
            f.store.save();
            throw error;
        } finally { f.store.finishClaim(claim.id,'completed'); }
    };
    return {...x,fresh,accept,verify,uncited,writer};
}

test('fresh checks lead to publication and new independent readiness even when source review is none',async()=>{
    const {job,f,accept,pull,card,uncertainPush}=await resumed(), history=structuredClone(job.steps);
    // The stage's normal lane move can advance the original card return revision.
    card.editedAt=new Date(Date.parse(card.editedAt!)+1000).toISOString();
    uncertainPush(false);
    f.state.local.head=NEW;
    await accept();
    expect(job.stage).toBe('draft');
    expect(job.head).toBe(NEW);
    expect(job.steps.slice(0,history.length)).toEqual(history);
    expect(job.steps[history.length-1].result.findings).toMatchObject([{id:'pr-metadata',status:'open',advisory:false}]);
    expect(job.approach?.review).toBe('none');
    expect(job.baseRefreshResume).toBeUndefined();
    expect(conflictRefreshesUsed(job)).toBe(4);
    expect(teamReviewedHead(f.store,job)).toBeNull();
    pull.head.sha=NEW;
    job.stage='prepare-pr';
    vi.spyOn(f.delivery,'preparationChecksPending').mockResolvedValue(false);
    await accept();
    expect(job.stage).toBe('lead-pr');
    expect(job.steps.filter(s=>s.stage==='lead-pr').at(-1)?.result.commit).toBe(HEAD);
    expect(job.steps.slice(0,history.length)).toEqual(history);
});

const wrongMerge='checked integration tree, saved merge and approved target';
const staleChecks='fresh nonempty developer checks';
test.each([
    ['first',wrongMerge],['second',wrongMerge],['tree',wrongMerge],['unregenerated',wrongMerge],['target',wrongMerge],
    ['missing',staleChecks],['old checks',staleChecks],['relabelled checks',staleChecks],['uncited',staleChecks],
    ['timestamp',staleChecks],['approval','original wiki decision changed'],
])('rejects %s on a new merge',async (fault,reason)=>{
    const {f,job,git,fresh,checks,verify,uncited}=await resumed();
    f.state.local.head=NEW;
    await expect(verify()).resolves.toBe(true);
    if(fault==='first') git.final=[TREE,HEAD,BASE].join(' ');
    if(fault==='second') git.final=[TREE,LOCAL,HEAD].join(' ');
    if(fault==='unregenerated') git.final=[CLEAN,LOCAL,BASE].join(' ');
    if(fault==='tree') git.final=[HEAD,LOCAL,BASE].join(' ');
    if(fault==='missing') fresh.evidence=[];
    if(fault==='old checks') fresh.evidence[0].commit=LOCAL;
    if(fault==='relabelled checks') fresh.evidence[0].path=checks;
    if(fault==='uncited') fresh.evidence[0].path=uncited;
    if(fault==='timestamp') fresh.evidence[0].observedAt=new Date(0).toISOString();
    if(fault==='approval') delete job.baseRefreshResume!.wikiBase;
    await expect(verify(fault==='target'?HEAD:BASE)).rejects.toThrow(reason);
    expect(job.head).toBe(HEAD);
});

test.each([false,true])('ordinary reconciliation cannot adopt a refused wiki merge (missing job copy: %s)',async missing=>{
    const {f,job,git,accept,run,fresh}=await resumed(),history=structuredClone(job.steps);
    const resume=structuredClone(job.baseRefreshResume);
    f.state.local.head=NEW;
    git.final=[HEAD,LOCAL,BASE].join(' ');
    await expect(accept()).rejects.toThrow('checked integration tree');
    expect(job.status).toBe('blocked');
    expect(job.steps).toHaveLength(history.length+1);
    expect(job.steps.at(-1)?.result).toEqual(fresh);
    if(missing) {
        delete job.baseRefreshResume!.wikiBase;
        delete resume!.wikiBase;
    }
    const request=enqueueRequest(f.store,'reconcile-base-update',job.key);
    await run(request);
    expect(request.status,request.detail).toBe('blocked');
    expect(request.detail).toContain('original result acceptance');
    expect(job).toMatchObject({head:HEAD,stage:'update-base',status:'blocked',baseRefreshResume:resume});
    expect(job.steps.slice(0,history.length)).toEqual(history);
    expect(git.kept).toBe(LOCAL);
});

test('ordinary reconciliation still adopts a completed non-wiki base update',async()=>{
    const {f,job,result,run}=fixture();
    job.steps.at(-1)!.result={...result,findings:[]};
    const request=enqueueRequest(f.store,'reconcile-base-update',job.key);
    await run(request);
    expect(request.status,request.detail).toBe('completed');
    expect(job).toMatchObject({head:LOCAL,stage:'draft',status:'queued'});
});

test.each([false,true])('a failed wiki writer cannot queue a generic source repair (missing job copy: %s)',async missing=>{
    const {job,accept,fresh}=await resumed();
    if(missing) delete job.baseRefreshResume!.wikiBase;
    const resume=structuredClone(job.baseRefreshResume);
    fresh.outcome='failed';
    fresh.commit=HEAD;
    fresh.evidence[0].commit=HEAD;
    fresh.findings=[{id:'source-defect',status:'open',summary:'Source defect',actual:'failed',expected:'passed',attempts:0}];
    fresh.resolution={kind:'source-repair',findingIds:['source-defect'],evidenceIds:[fresh.evidence[0].id]};
    await expect(accept()).rejects.toThrow('cannot enter source repair');
    expect(job).toMatchObject({head:HEAD,stage:'update-base',status:'blocked',baseRefreshResume:resume,repairReason:'conflicts'});
    expect(job.repairCycle).toBeUndefined();
    expect(job.steps.at(-1)?.result).toEqual(fresh);
});

test.each([
    ['branch','Candidate changed'],['dirty','Candidate changed'],['remote head','published head or target moved'],
    ['PR head','original open PR'],['target','checked integration tree'],['remote target','published head or target moved'],
    ['issue owner','admitted issue owner changed'],['PR owner','issue and PR both require'],
    ['effect','subject writes must be settled'],['earlier checks','fresh nonempty developer checks'],
    ['empty checks','fresh nonempty developer checks'],
])('refuses acceptance on %s drift after dispatch',async (fault,reason)=>{
        const {f,job,accept,pull,visibility,uncertainPush,fresh,checks}=await resumed();
        const resume=structuredClone(job.baseRefreshResume);
        f.state.local.head=NEW;
        if(fault==='branch') f.state.local.branch='codex/other';
        if(fault==='dirty') f.state.local.dirty=true;
        if(fault==='remote head') f.state.remote[job.branch]=NEW;
        if(fault==='PR head') pull.head.sha=NEW;
        if(fault==='target') f.state.targetTip=NEW;
        if(fault==='remote target') f.state.remote[f.store.project.target]=NEW;
        if(fault==='issue owner') f.state.issue.assignees=[];
        if(fault==='PR owner') visibility.prOwnership.status='owned';
        if(fault==='effect') uncertainPush();
        if(fault==='earlier checks') {
            const path=checks+'.earlier';
            writeFileSync(path,'Checks on '+BASE);
            job.steps[0].result.evidence=[{...fresh.evidence[0],path,commit:BASE}];
            fresh.evidence[0].path=path;
        }
        if(fault==='empty checks') writeFileSync(fresh.evidence[0].path,'');
        await expect(accept()).rejects.toThrow(reason);
        expect(job).toMatchObject({head:HEAD,stage:'update-base',status:'blocked',baseRefreshResume:resume});
        expect(job.repairCycle).toBeUndefined();
    });

test.each(['claim','pause','human input','original file','empty original','original step'])('refuses %s drift during final ownership read',async fault=>{
    const {f,job,accept,checks,writer}=await resumed();
    f.state.local.head=NEW;
    const saved=structuredClone(job.baseRefreshResume);
    const refresh=f.delivery.sessionBridge!.refresh;
    f.delivery.sessionBridge!.refresh=async()=>{
        if(fault==='claim') f.store.finishClaim(writer.id,'completed');
        if(fault==='pause') f.store.state.paused=true;
        if(fault==='human input') {
            const ticket=job.key,requestId='human',createdAt=f.store.clock.now().toISOString();
            const message={ticket,requestId,createdAt,status:'answered',error:'',receipts:[],body:'Changed scope'};
            f.store.state.messages.push({ ...message,id:requestId,from:'human',to:'pm' } as any,
                { ...message,id:'answer',from:'pm',to:'pm' } as any);
            f.store.state.projectNotes.push({id:'scope',ticket,requestId,summary:'Changed',detail:'Changed scope',createdAt});
        }
        if(fault==='original file') writeFileSync(checks,'replaced');
        if(fault==='empty original') writeFileSync(checks,'');
        if(fault==='original step') job.steps.at(-2)!.result.summary='changed';
        return refresh();
    };
    await expect(accept()).rejects.toThrow(fault==='claim' ? 'Exact running delivery scheduler claim' :
        fault==='pause' ? /paused/i : fault==='human input' ? 'Human delivery inputs changed' : /original wiki checks/);
    expect(job).toMatchObject({head:HEAD,status:'blocked',stage:'update-base',baseRefreshResume:saved});
});

test.each([
    ['branch','Candidate changed before wiki adoption'],
    ['dirty','Candidate changed before wiki adoption'],
    ['writer file','new wiki writer checks changed'],
    ['original file','original wiki checks changed'],
    ['effect','subject writes must be settled'],
    ['decision','original wiki decision changed'],
])('refuses %s drift at the last checkout observation',async (fault,reason)=>{
    const {f,job,accept,checks,fresh,uncertainPush}=await resumed();
    f.state.local.head=NEW;
    const refresh=f.delivery.sessionBridge!.refresh,execute=f.delivery.execute;
    let refreshed=false,observed=false;
    f.delivery.sessionBridge!.refresh=async()=>{
        refreshed=true;
        if(fault==='branch') f.state.local.branch='codex/other';
        if(fault==='dirty') f.state.local.dirty=true;
        if(fault==='writer file') writeFileSync(fresh.evidence[0].path,'Different nonempty output');
        return refresh();
    };
    f.delivery.execute=async(program,args,options)=>{
        if(refreshed && program==='git' && args.includes('--porcelain=v2')){
            observed=true;
            if(fault==='original file') writeFileSync(checks,'changed');
            if(fault==='effect') uncertainPush();
            if(fault==='decision') f.store.state.coordination!.requests![0].status='blocked';
        }
        return execute(program,args,options);
    };
    await expect(accept()).rejects.toThrow(reason);
    expect(observed).toBe(true);
    expect(job).toMatchObject({head:HEAD,status:'blocked',stage:'update-base'});
    expect(job.baseRefreshResume?.wikiBase).toBeDefined();
});
