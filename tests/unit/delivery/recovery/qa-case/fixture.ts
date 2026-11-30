import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { vi } from 'vitest';
import { AS_COMMITTED } from '../../../../../server/release/release-floor';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { casePacket } from '../../../../../server/delivery/recovery/qa-case/eligibility';
import { verifyDiagnosisCandidate } from '../../../../../server/delivery/recovery/repair-diagnosis/verify-candidate';
import { localGitRunner } from '../../../../../server/delivery/publication/original-git';
import { readValidationProviderContext, validationProviderVersion } from '../../../../../server/delivery/recovery/validation/validation-provider-context';
import { Store } from '../../../../../server/store/store';
import { Engine } from '../../../../../server/scheduling/engine';
import { executeRequest } from '../../../../../server/scheduling/requests';
import { coordination } from '../../../../../server/scheduling/coordination';
import { sha, digest } from '../../../../../server/store/readback-evidence';
import { projectById } from '../../../../../server/office/projects';
import { deliveryInputSha256 } from '../../../../../server/github/github-context';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { qaCriteria } from '../../../../../server/qa/criteria';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { enqueueCaseReadback } from '../../../../../server/delivery/recovery/qa-case/selection';
import { readerStage } from '../../../../../server/delivery/recovery/qa-case/reader';
import { refusal } from '../../../../../server/delivery/recovery/qa-case/original';
import { registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import type { TicketJob, WorkClaim, WorkTime, StageResult } from '../../../../../src/shared';

export function attestationFixture(amend?: (result: StageResult) => void) {
    const root = mkdtempSync(resolve(tmpdir(),'office-qa-case-')), database = resolve(root,'store.sqlite');
    const project = {...projectById('brain'),repo:resolve(root,'primary'),repository:'example/project'};
    let store = new Store(database,project,root);
    store.state.coordination = coordination(); store.state.paused = false;
    const head = 'a'.repeat(40), parent = 'b'.repeat(40), branch = 'codex/464-fixture', worktree = resolve(root,'candidate');
    mkdirSync(worktree); writeFileSync(resolve(worktree,'.git'),'gitdir: isolated');
    const dir = resolve(root,'ticket-work','job','office-qa','validate-0');
    mkdirSync(dir,{recursive:true});
    const checks = ['one','two'], approach = {plan:'none',review:'focused',validation:'independent-checks',reason:'fixture',checks:['required']};
    const entries = ['comparison',...checks].map((id,index) => {
        const path = resolve(dir,id+'.txt'); writeFileSync(path,'fixture '+id);
        return {id,kind:'checks',path,commit:index?head:parent,summary:id,environment:'fixture',observedAt:'',url:''};
    });
    const cases = Array.from({length:9},(_,i) => ({id:'QA-'+(i+1),kind:i===8?'regression':'acceptance',
        criterionId:i===8?null:qaCriteria(approach.checks)[0].id,check:'required',expected:'works',observed:'passed',status:'passed',
        evidenceIds:i===4?['comparison',...checks]:[checks[0]]}));
    const qa = {version:2,ticket:'GH-464',commit:head,stage:'github-validate',validation:'independent-checks',
        setup:{status:'ready',summary:'Ready',owner:'Riley',nextAction:'None',url:'',actor:'',resources:[]},cases,nextOwner:'Morgan',nextAction:'Publish'};
    const result = {outcome:'passed',approach:null,summary:'QA passed',commit:head,evidence:entries,findings:[],receipts:[],previewUrl:'',worktree,branch,prId:0,qaRunDir:dir,paidRuns:0,blocker:'',qa} as StageResult;
    amend?.(result);
    const report = JSON.stringify(qa,null,2); writeFileSync(resolve(dir,'report.json'),report);
    const at = '2026-11-22T12:00:00Z';
    const job = {id:'job',key:'GH-464',requestedAt:at,status:'blocked',stage:'validate',detail:'Error: '+refusal,qaProtocol:'office-v1',branch,
        worktree,head,candidateBase:parent,pr:0,prUrl:'',stop:{kind:'unclassified',at},approach,steps:[{stage:'review',result:{...result,findings:[],qa:null}},{stage:'validate',result}],
        repairCycle:{phase:'verify',pendingFindingIds:[],attempts:2,findingAttempts:{original:2}}} as unknown as TicketJob;
    registerDeliveryFixture(store,job); store.state.coordination.jobs=[job];
    job.qaGateRefusal={step:1,inputSha256:deliveryInputSha256(store,job.key),at};
    const route={project:'p',field:'f',item:'i',source:'in-progress',block:'block'};
    job.stoppedCard={id:'original-stop',stage:'validate',repository:project.repository,phase:'commented',reason:job.detail,stop:stoppedAt(job),route};
    const work={projectId:project.id,kind:'delivery' as const,id:job.id};
    const revision=JSON.stringify(['field-value',at]);
    store.putEffect({id:'harness:job:stopped-card:original-stop:block',operation:'github-project-status',work,attemptId:job.id,
        target:'p:i',status:'verified',createdAt:at,updatedAt:at,dispatchedAt:at,payload:{project:'p',field:'f',item:'i',option:'block'},
        receipt:{item:'i',option:'block',revision}} as never);
    function worker(id:string, stage:string, claim:WorkClaim, result:unknown, readOnly:boolean) {
        const session='session-'+id, dir=resolve(root,'sessions',id), profile=workerProfile(stage,readOnly);
        const row={id,sessionId:session,claimId:claim.id,requestId:job.id,ticket:job.key,stage,lane:'delivery',role:'qa',provider:'codex',
            status:'completed',executionStatus:'completed',startedAt:at,endedAt:at,processId:2147483647} as WorkTime;
        (store.state.workLog??=[]).push(row);mkdirSync(dir,{recursive:true});
        const put=(name:string,v:unknown)=>writeFileSync(resolve(dir,name),JSON.stringify(v));
        const output={session,provider:'codex',result}, resultSha256=digest(output);
        put('provider.json',{project:project.id,repository:project.repository,role:'qa',provider:'codex',readOnly});
        put('result.json',output);put('execution-completion.json',{workerId:id,session,provider:'codex',resultSha256});
        put('assignment.json',{id,stage,role:'qa',lane:'delivery',claimId:claim.id,work:claim.work,profile:profile.name,scope:{repository:project.repository,worktree,artifacts:dir}});
        put('assignment-identity.json',{attemptId:id,requestId:job.id,projectId:project.id,repository:project.repository,role:'qa',threadId:session});
        put('capabilities.json',profile); return resultSha256;
    }
    const claim=store.claimWork(work,'scheduler','validate','delivery')!;
    const originalResult=worker('original','github-validate',claim,result,false);
    store.finishClaim(claim.id,'completed');store.save();
    const selection={head,parent,caseId:'QA-5',resultSha256:originalResult,reportSha256:sha(report),
        control:{id:'comparison',sha256:sha('fixture comparison')},checks:checks.map(id=>({id,sha256:sha('fixture '+id)}))};
    const board={project:'p', field:'f', item:'i', name:'Block', option:'block', projectedName:'Block', currentOption:'block', ambiguous:false};
    const state={board,providerUnavailable:false,legacyPacket:false,calls:0,parent,revisionAt:at,head,remote:'',owner:'JFusco',after:()=>{},reject:false,interrupt:false,skipReader:false};
    const execute=async(bin:string,args:string[],options?:{env?:Record<string,string>;input?:string})=>{
        if(bin==='git'&&['rev-list','merge-base'].includes(args[0]) && Object.entries(AS_COMMITTED).some(([key,value])=>options?.env?.[key]!==value))
            throw Error('Graph reads must use the committed objects');
        if(bin==='git'){
            if(args[0]==='rev-list')return head+' '+state.parent;
            if(args[0]==='rev-parse')return state.head;
            if(args[0]==='branch')return branch;
            if(args[0]==='status'||args[0]==='merge-base')return '';
            if(args[0]==='remote')return 'https://github.com/example/project.git';
            if(args[0]==='ls-remote'){
                if(options?.env?.GIT_ALLOW_PROTOCOL==='')throw Error('Remote refs require the ordinary read-only transport');
                return parent+'\trefs/heads/main'+state.remote;
            }
        }
        if(bin==='gh'&&args[0]==='pr'&&args[1]==='list')return '[]';
        if(bin==='gh'&&args[1]==='graphql'&&options?.input?.includes('fields(first:100)')) {
            const options=[{id:board.option,name:board.name}];
            if(board.ambiguous)options.push({id:'alternate',name:'Blocked'});
            return JSON.stringify({data:{user:{projectV2:{id:board.project,fields:{pageInfo:{hasNextPage:false},
                nodes:[{id:board.field,name:'Status',options}]}}}}});
        }
        if(bin==='gh'&&args[1]==='graphql')return JSON.stringify({data:{node:{id:'i',fieldValues:{pageInfo:{hasNextPage:false},nodes:[
            {id:'field-value',updatedAt:state.revisionAt,optionId:board.currentOption,field:{id:'f'}}]}}}});
        if(bin==='gh'&&args[1]?.includes('comments?'))return '[]';
        if(bin==='gh'&&args[1]==='repos/example/project/issues/464'&&state.providerUnavailable)throw Error('Synthetic provider outage');
        if(bin==='gh'&&args[1]==='repos/example/project/issues/464')return JSON.stringify({number:464,state:'open',id:464,title:'Fixture',body:'scope',updated_at:at,labels:[],html_url:'https://github.com/example/project/issues/464',assignees:[{login:state.owner}]});
        throw Error('Unexpected provider command '+JSON.stringify([bin,args]));
    };
    const run=async()=>{
        const request=enqueueCaseReadback(store,job.key,'original',selection);
        if(request.status==='completed')return request;
        const claim=store.claimWork({projectId:project.id,kind:'reconciliation',id:request.id},'scheduler',request.action,'delivery')!;
        const engine=new Engine(store);
        vi.spyOn(engine.github,'board').mockImplementation(async()=>({items:[{repository:project.repository,number:464,id:board.item,status:board.projectedName}]} as never));
        vi.spyOn(engine.agents,'run').mockImplementation(async(role,prompt,_schema,options)=>{
            if(role!=='qa'||options?.stage!==readerStage||!options.readOnly)throw Error('Unexpected worker');
            if (state.legacyPacket) {
                // #905 serialized this provider evidence for the original Block spelling.
                const delivery = new GitHubDelivery(store, engine, execute as never);
                const live = delivery.jobs.find(j => j.id === job.id)!;
                const scope = await readValidationProviderContext(delivery, live.key, {item:'i',name:'Block'});
                const provider = {version:validationProviderVersion(scope),revision:{option:'block',revision},
                    candidate:await verifyDiagnosisCandidate(delivery,live,localGitRunner(delivery.execute)),
                    scope:{issue:scope.issue,comments:scope.comments},move:'harness:job:stopped-card:original-stop:block'};
                const legacy = digest([casePacket(store,live,request).hash,provider]);
                if (live.qaCaseReadback?.packet !== legacy) throw Error('Historical Block packet changed');
            }
            state.calls++;
            const v=(e:typeof selection.control)=>({...e,supported:!state.reject,reason:'independently assessed'});
            const answer={packet:/Return packet ([a-f0-9]{64})/.exec(prompt)![1],caseId:'QA-5',caseSha256:digest(cases[4]),criterionId:cases[4].criterionId,
                head,parent,control:v(selection.control),checks:selection.checks.map(v),outcome:state.reject?'blocked':'confirmed',summary:'Read three synthetic artifacts'};
            if(!state.skipReader)worker('reader',readerStage,currentAssignment()!.claim,answer,true);
            store.save();state.after();if(state.interrupt)throw Error('interrupted after reservation');return answer as never;
        });
        await withAssignment(claim,'delivery',()=>executeRequest(store,engine,{execute} as any,request));
        store.finishClaim(claim.id,'completed');store.save();return request;
    };
    return {get store(){return store;},get job(){return store.state.coordination!.jobs![0];},root,dir,result,selection,state,run,
        reopen(){store.close();store=new Store(database,project,root);},close(){store.close();rmSync(root,{recursive:true,force:true});}};
}
