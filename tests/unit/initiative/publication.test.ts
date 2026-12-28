import {it,expect} from 'vitest';
import {fixture,answer,base,read} from './fixture';
import {job} from '../knowledge/knowledge-fixture';
import {save} from '../../../server/initiative/records';
import {newInquiry} from '../../../server/initiative/schedule';
import {acceptTurn} from '../../../server/initiative/discussion';
import {narrowScope} from '../../../server/initiative/paths';
import {trial,qualifies} from '../../../server/initiative/trial';
import {advanceProposal} from '../../../server/initiative/publication';
import {permitted} from '../../../server/initiative/authorization';
import {assertEmployeeBase,deliveryBlock,assertCandidateScope} from '../../../server/initiative/candidate';
import {improvementIntakeGate} from '../../../server/knowledge/improvement-intake-gate';
import {enqueueRequest} from '../../../server/scheduling/requests';
import {employeeDecisionCount} from '../../../server/initiative/view';
import {employeeDecision} from '../../../src/contracts/initiative';
import type {Team,Inquiry} from '../../../src/contracts/initiative';

function limitedTeam() {
    const f=fixture();
    f.change({action:'mode',mode:'propose'});
    const propose=(team:Team,change:string,owner:Inquiry['owner']='analyst',commit=base)=>{
        const q:Inquiry={...newInquiry(team,f.now(),true),owner,participants:[owner],base:commit};
        team.inquiries.push(q);
        for(let turn=0;turn<4;turn++)acceptTurn(team,q,answer({question:change,proposal:{...answer().proposal!,change},
            evidence:['README.md@'+commit]}),f.now(),f.control());
        return q;
    };
    const team=f.team();
    ['Explain settings','List build commands','Document accessibility checks'].forEach(x=>propose(team,x));
    save(f.store.db,team);
    expect(trial(f.store,team).ready).toBe(false);
    f.advance(14*86400000);
    expect(trial(f.store,team).ready).toBe(true);
    f.change({action:'mode',mode:'limited'});
    advanceProposal(f.store,f.team(),f.now(),read);
    expect(f.store.state.knowledge!.improvements??[]).toHaveLength(0);
    return {...f,propose};
}
function prepared() {
    const f=limitedTeam(),granted=f.team();
    const q=f.propose(granted,'Improve the onboarding guide');
    save(f.store.db,granted);
    advanceProposal(f.store,granted,f.now(),read);
    const item=f.store.state.knowledge!.improvements!.find(i=>i.id===q.improvement)!;
    expect(item).toBeDefined();
    item.status='open';item.providerId='GH-12';
    const candidate=job({improvementId:item.id,key:item.providerId});
    return {...f,q,item,candidate};
}

it('returns out-of-scope, unbound and moved-base recommendations to the owner',()=>{
    const f=limitedTeam(),team=f.team(),before=employeeDecisionCount(f.store);
    const product=f.propose(team,'Add a sample project');
    product.proposal!.category='product';
    const unbound=f.propose(team,'Describe keyboard shortcuts');
    unbound.posts.find(p=>p.phase==='assess')!.evidence=['Other.md@'+base];
    const moved=f.propose(team,'Clarify the troubleshooting section');
    save(f.store.db,team);
    const unavailable=vi.fn(()=>{throw Error('Tracking ref unavailable');});
    advanceProposal(f.store,team,f.now(),unavailable);
    expect(f.team().inquiries.find(q=>q.id===moved.id)).toMatchObject({state:'accepted',grant:team.grant});
    const target=vi.fn(()=>'b'.repeat(40));
    advanceProposal(f.store,f.team(),f.now(),target);

    const saved=f.team().inquiries.filter(q=>[product.id,unbound.id,moved.id].includes(q.id));
    expect(saved.map(q=>employeeDecision(q))).toEqual([true,true,true]);
    expect(saved.map(q=>q.state)).toEqual(['accepted','accepted','deferred']);
    expect(saved[2].decision).toBe('The target changed. Reassess on the new base.');
    expect(employeeDecisionCount(f.store)).toBe(before+3);
    expect(f.store.state.knowledge!.improvements??[]).toHaveLength(0);
    expect(target).toHaveBeenCalledTimes(1);
});
it('never publishes trial work and stops only the selected change on owner objection',()=>{
    const f=prepared();
    expect(permitted(f.store,f.item)).toBe(true);
    expect(deliveryBlock(f.store,f.candidate)).toBeUndefined();
    expect(()=>assertCandidateScope(f.store,f.candidate,read)).toThrow(/review/);
    f.change({action:'meeting',operation:'decline',id:f.q.id,text:'Obsolete'});
    expect(deliveryBlock(f.store,f.candidate)).toBeTruthy();
    expect(improvementIntakeGate(f.store,'GH-12').allowed).toBe(false);
    expect(f.team().mode).toBe('limited');
});
it('checks the fetched base before worktree creation, identity, changed proposal and role separation',()=>{
    const f=prepared();
    expect(permitted(f.store,{...f.item,change:'Different instructions'})).toBe(false);
    expect(()=>assertEmployeeBase(f.store,f.candidate,'b'.repeat(40))).toThrow(/target/);
    expect(f.team().inquiries.at(-1)?.state).toBe('deferred');
    expect(permitted(f.store,f.item)).toBe(false);
    for (const owner of ['pm','cto','lead','qa'] as const) {
        const q=f.propose(f.team(),'Check this work',owner);
        expect(q.state).toBe('deferred');
        expect(qualifies(q)).toBe(false);
    }
});
it('respects changed controls and permanently invalidates a revoked grant',()=>{
    const f=prepared();
    f.change({action:'controls',revision:f.control().revision,paused:true,limits:f.control().limits});
    expect(permitted(f.store,f.item)).toBe(false);
    f.change({action:'mode',mode:'propose'});
    f.change({action:'mode',mode:'limited'});
    expect(permitted(f.store,f.item,false)).toBe(false);
});
it('rejects policy files, traversal, unbounded categories and bugs without tests',()=>{
    for(const paths of [['docs/office-process.md'],['wiki/guides/office-process.md'],['docs/../README.md'],['docs/credentials.md']])
        expect(narrowScope({...answer().proposal!,paths})).toBe(false);
    expect(narrowScope({...answer().proposal!,category:'goal'})).toBe(false);
    expect(narrowScope({...answer().proposal!,category:'bug',paths:['src/parser.ts']})).toBe(false);
});

import {vi,onTestFinished} from 'vitest';
import {result} from '../knowledge/knowledge-fixture';
import {improvementFixture} from '../knowledge/improvement-fixture';
import {admitImprovement} from '../../../server/knowledge/admit-improvement';
import * as authorization from '../../../server/initiative/authorization';
import {recordJobApproach,nextJobStage} from '../../../server/delivery/pipeline/approach';
import {mergedCandidate} from '../../../server/initiative/publication';
import {harnessPrepare} from '../../../server/delivery/publication/prepare-stage';

function publication() {
    const f=prepared(),p=improvementFixture();
    onTestFinished(()=>p.close());
    const source=vi.spyOn(authorization,'hasSource').mockReturnValue(true);
    onTestFinished(()=>source.mockRestore());
    f.store.project={...f.store.project,githubProject:undefined};
    delete f.item.providerId;f.item.status='proposed';
    let sha=base;
    const target=async()=>JSON.stringify({ref:'refs/heads/'+f.store.project.target,object:{type:'commit',sha}});
    const admit=()=>admitImprovement(f.store,f.item.id,p.provider, (store,item)=>authorization.checkEmployeeTarget(store,item,target));
    const move=()=>{sha='b'.repeat(40);};
    return {...f,p,admit,move};
}
it('frees intake when a confirmed target change obsoletes an undispatched proposal',async()=>{
    const f=publication(),nextBase='b'.repeat(40),team=f.team();
    const next=f.propose(team,'Record the supported browser versions','analyst',nextBase);
    const manual=f.propose(team,'Design a setup wizard');
    manual.proposal!.category='product';
    save(f.store.db,team);
    advanceProposal(f.store,team,f.now(),()=>{throw Error('Tracking ref unavailable');});
    expect(f.item.status).toBe('proposed');
    expect(f.team().inquiries.find(q=>q.id===f.q.id)?.state).toBe('delivery');
    expect(employeeDecision(f.team().inquiries.find(q=>q.id===manual.id)!)).toBe(true);

    advanceProposal(f.store,f.team(),f.now(),()=>nextBase);
    expect(f.team().inquiries.find(q=>q.id===f.q.id)).toMatchObject({
        state:'deferred',decision:'The target changed. Reassess on the new base.',
    });
    expect(f.item).toMatchObject({status:'closed',detail:'The target changed. Reassess on the new base.',effectIds:[]});
    await f.admit();
    expect(f.p.counts()).toEqual({creates:0,assignments:0});

    advanceProposal(f.store,f.team(),f.now(),()=>nextBase);
    expect(f.team().inquiries.find(q=>q.id===next.id)).toMatchObject({state:'delivery',improvement:'employee-'+next.id});
    expect(f.store.state.knowledge!.improvements).toHaveLength(2);
});

it.each(['queued','working','manifest','effect','provider'] as const)(
    'leaves an in-flight proposal with a saved %s admission to reconciliation',boundary=>{
        const f=publication();
        if(boundary==='queued' || boundary==='working'){
            const request=enqueueRequest(f.store,'admit-improvement','',f.item.id,'operations');
            request.status=boundary;
        } else if(boundary==='manifest'){
            f.item.manifest={provider:'github',destination:f.store.project.repository,items:[]};
        } else if(boundary==='effect'){
            f.item.effectIds.push('saved-effect');
        } else {
            f.item.providerId='GH-12';
        }
        advanceProposal(f.store,f.team(),f.now(),()=>'b'.repeat(40));
        expect(f.item.status).toBe('proposed');
        expect(f.team().inquiries.find(q=>q.id===f.q.id)?.state).toBe('delivery');
    },
);
it('publishes once through the improvement writer and retains the verified ticket across a concurrent revoke',async()=>{
    const f=publication();
    f.p.provider.verify=async()=>{
        f.change({action:'mode',mode:'propose'});return true;
    };
    await f.admit();
    expect(f.item.providerId,f.item.detail).toBe('GH-123');
    expect(f.store.getEffect(f.item.effectIds[0])).toMatchObject({status:'verified',authorization:'employee-limited-v1'});
    expect(f.p.counts()).toEqual({creates:1,assignments:0});
    delete f.item.providerId;delete f.item.url;
    await f.admit();
    expect(f.item.providerId).toBe('GH-123');
    expect(f.p.counts()).toEqual({creates:1,assignments:0});
});
it('defers an undispatched item on pause and settles an uncertain create without any new write after revocation',async()=>{
    const f=publication();
    const pause=(paused:boolean)=>f.change({action:'controls',paused,limits:f.control().limits,revision:f.control().revision});
    pause(true);await f.admit();
    expect(f.item.status).toBe('proposed');expect(f.p.counts().creates).toBe(0);
    pause(false);f.p.failCreate();await f.admit();
    expect(f.item.status).toBe('uncertain');
    f.change({action:'mode',mode:'propose'});await f.admit();
    expect(f.item.providerId).toBe('GH-123');expect(f.p.counts()).toEqual({creates:1,assignments:0});
    f.p.provider.closed=async key=>key==='GH-123';
    await f.admit();
    expect(f.item).toMatchObject({status:'closed',providerId:'GH-123',url:'https://example.com/123'});
    expect(f.store.getEffect(f.item.effectIds[0])?.status).toBe('verified');
    expect(f.p.counts()).toEqual({creates:1,assignments:0});
});
it('requires the full review even with a missing or focused approach, and checks exact changed files',async()=>{
    const f=prepared(),j=f.candidate;
    j.stage='implement';
    expect(nextJobStage(j)).toBe('review');
    expect(j.approach?.review).toBe('full');
    recordJobApproach(j,{plan:'brief',review:'focused',validation:'developer-checks',reason:'Small fix',checks:['Run checks']},'developer');
    expect(j.approach).toMatchObject({review:'full',validation:'independent-checks'});
    j.worktree='isolated';j.candidateBase=base;
    j.steps=['review','validate'].map(stage=>({stage,result:result(stage,{commit:j.head,approach:j.approach})})) as typeof j.steps;
    const git=(_:string,args:string[])=>args[0]==='ls-tree'?'100644 blob '+base+'\tREADME.md':args.includes('--numstat')?'1\t0\tREADME.md':'README.md\0';
    expect(()=>assertCandidateScope(f.store,j,git)).not.toThrow();
    expect(()=>assertCandidateScope(f.store,j,()=> 'extra')).toThrow(/exceeds/);
    const source=vi.spyOn(await import('../../../server/initiative/citations'),'gitRead').mockImplementation(git);
    onTestFinished(()=>source.mockRestore());
    const delivery={store:f.store,api:async()=>({state:'closed'}),execute:async()=>'[[{}]]'};
    await expect(harnessPrepare(delivery as never,j,'isolated',true)).rejects.toThrow(/unsupported/);
    delivery.api=async()=>({state:'open',base:{ref:f.store.project.target},head:{ref:'topic'}});
    await expect(harnessPrepare(delivery as never,j,'isolated',true)).rejects.toThrow(/Dependent/);
    expect(narrowScope({...answer().proposal!,category:'bug',paths:['src/unit.test.ts','tests/new.test.ts']})).toBe(false);
});
it('allows authorized closeout alone after provider closure and binds verified credit to both commits',()=>{
    const f=prepared(),j=f.candidate;
    Object.assign(j,{pr:42,prUrl:'https://example.com/pull/42',mergeCommit:'c'.repeat(40),stage:'closeout',status:'queued'});
    f.store.state.coordination!.jobs!.push(j);
    f.item.status='closed';
    expect(deliveryBlock(f.store,j)).toBeUndefined();
    expect(improvementIntakeGate(f.store,j.key).allowed).toBe(true);
    expect(mergedCandidate(f.store,j)).toBe(false);
    f.store.putEffect({id:'merge:'+j.id+':'+j.head,operation:'github-merge',target:j.prUrl,attemptId:j.id,
        authorization:'office-harness',work:{kind:'delivery',projectId:f.store.project.id,id:j.id},payload:{sha:j.head},
        expectedState:{},status:'verified',createdAt:f.now(),dispatchedAt:f.now(),verifiedAt:f.now(),
        receipt:{merged:true,sha:j.mergeCommit},error:'',elapsedMs:0});
    expect(mergedCandidate(f.store,j)).toBe(true);
    j.mergeCommit='d'.repeat(40);
    expect(mergedCandidate(f.store,j)).toBe(false);
    j.stage='draft';expect(improvementIntakeGate(f.store,j.key).allowed).toBe(false);
    j.stage='closeout';f.change({action:'mode',mode:'propose'});
    expect(deliveryBlock(f.store,j)).toBeTruthy();
});

it('defers a moved remote even with a matching tracking ref and allows closing that decision',async()=>{
    const f=publication();
    f.move();await f.admit();
    expect(f.item.effectIds).toEqual([]);
    expect(f.item.providerId).toBeUndefined();
    expect(f.p.counts().creates).toBe(0);
    const current=()=>f.team().inquiries.find(q=>q.id===f.q.id)!;
    expect(current()).toMatchObject({state:'deferred',decision:'The target changed. Reassess on the new base.'});
    f.change({action:'meeting',operation:'decline',id:f.q.id,text:'Closed'});
    expect(current()).toMatchObject({state:'declined',improvement:f.item.id});
});
it('retains a reserved employee manifest during a pause and rechecks the remote before a later create',async()=>{
    const f=publication();
    const pause=(paused:boolean)=>f.change({action:'controls',paused,limits:f.control().limits,revision:f.control().revision});
    const {improvementManifest}=await import('../../../server/knowledge/improvement-publication');
    const manifest=await improvementManifest(f.store,f.item,f.p.provider);
    Object.assign(f.item,{manifest,status:'reserved',grant:'employee-limited-v1'});
    pause(true);await f.admit();
    expect(f.item).toMatchObject({status:'reserved',manifest});
    expect(f.item.nextCheckAt).toBeTruthy();
    expect(f.p.counts().creates).toBe(0);
    pause(false);await f.admit();
    expect(f.p.counts().creates).toBe(1);expect(f.item.status,f.item.detail).toBe('open');
});

it('revoking a grant withdraws undelivered reservations without removing an original receipt',()=>{
    const f=publication();
    f.change({action:'mode',mode:'propose'});
    expect(f.item.status).toBe('closed');
    expect(f.team().mode).toBe('propose');
    expect(f.team().inquiries.at(-1)?.state).toBe('deferred');
    expect(f.p.counts()).toEqual({creates:0,assignments:0});
});
