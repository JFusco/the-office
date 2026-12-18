import { writeFileSync } from 'node:fs';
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
    const path=checks+'.fresh';
    writeFileSync(path,'Checks on '+NEW);
    const fresh: StageResult={...result,commit:NEW,findings:[],evidence:[{...result.evidence[0],commit:NEW,path}]};
    const apply=()=>acceptStageResult.call(f.delivery,{job,result:fresh,project:f.store.project,root:f.store.dataRoot,issue:f.state.issue,
        role:job.stage==='update-base'?'developer':'lead',continuation:undefined,reviewStart:undefined,inputSha256:deliveryInputSha256(f.store,job.key),
        beforeWorkers:new Set([x.worker.id]),candidateAtStart:JSON.stringify({id:job.id,stage:job.stage,head:job.head,branch:job.branch,worktree:job.worktree}),
        technicalPhase:false});
    const accept=async()=>{
        const claim=f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},job.stage==='update-base'?'developer':'lead',job.stage)!;
        job.status='working';
        try { await withAssignment(claim,'delivery',apply); }
        catch(error) {
            job.status='blocked';
            job.stop=stopReason(error,false,f.store.clock.now());
            f.store.save();
            throw error;
        } finally { f.store.finishClaim(claim.id,'completed'); }
    };
    return {...x,fresh,accept};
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

test.each(['first','second','tree','unregenerated','target','missing','old checks','relabelled checks','approval'])('rejects %s on a new merge',async fault=>{
    const {f,job,git,fresh,checks}=await resumed();
    if(fault==='first') git.final=[TREE,HEAD,BASE].join(' ');
    if(fault==='second') git.final=[TREE,LOCAL,HEAD].join(' ');
    if(fault==='unregenerated') git.final=[CLEAN,LOCAL,BASE].join(' ');
    if(fault==='tree') git.final=[HEAD,LOCAL,BASE].join(' ');
    if(fault==='missing') fresh.evidence=[];
    if(fault==='old checks') fresh.evidence[0].commit=LOCAL;
    if(fault==='relabelled checks') fresh.evidence[0].path=checks;
    if(fault==='approval') delete job.baseRefreshResume!.wikiBase;
    await expect(verifyWikiResult(f.delivery,job,fresh,fault==='target'?HEAD:BASE)).rejects.toThrow();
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
