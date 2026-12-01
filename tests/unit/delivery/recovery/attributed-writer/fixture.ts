import { mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { expect, vi } from 'vitest';
import { original } from '../../../../../server/delivery/recovery/attributed-writer/original';
import { attributionRefusal } from '../../../../../server/delivery/recovery/attributed-writer/subject';
import { readBoundResult } from '../../../../../server/delivery/attempts/bound-result';
import { digest } from '../../../../../server/store/readback-evidence';
import { codexAccounting } from '../../../../../server/telemetry/run-accounting';
import { workKey } from '../../../../../src/shared';
import { enqueueRequest } from '../../../../../server/scheduling/requests';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { ordinaryWriterFixture } from '../../../workers/bound-writer/ordinary-fixture';
import { access23 } from '../../../workers/bound-writer/fixtures';
import { historicalRequests, writeThread } from '../../../telemetry/attribution/records';

const sha=(path:string)=>createHash('sha256').update(readFileSync(path)).digest('hex');
export async function stoppedWriter() {
    const target='https://github.com/'+access23.repository+'/pull/61';
    const operations=[['r-commit','git commit','local branch'],['draft-pr','github-pr-publish',target],
        ['board-status','board In review','fixture-board'],['pr-ready','github-pr-ready',target],
        ['fetch-main','git fetch origin main','local origin/main'],['merge-commit','git merge and git commit','local branch']];
    const receipts=operations.map(([id,action,target])=>({id,action,target,verified:true,uncertain:false,detail:'Synthetic historical read-back'}));
    const findings=['F-sibling-issues','F-interaction-baseline'].map(id=>({id,summary:id,expected:'source review',actual:'advisory',advisory:true,attempts:0,status:'open' as const}));
    const f=ordinaryWriterFixture(access23,'',{receipts,findings}), {store,job}=f, home=resolve(f.root,'codex');
    mkdirSync(home);vi.stubEnv('CODEX_HOME',realpathSync(home));
    job.prUrl='https://github.com/'+access23.repository+'/pull/61';
    const result=await claimedDelivery(store,job,async()=>{
        const result=await f.run(),worker=store.state.workLog!.at(-1)!;
        const guardian=crypto.randomUUID();
        writeThread(home,worker.startedAt,worker.sessionId!,null,historicalRequests(worker.sessionId!,null));
        const child=writeThread(home,worker.startedAt,guardian,worker.sessionId!,historicalRequests(guardian,worker.sessionId!));
        worker.accounting=await codexAccounting(home,worker.sessionId!,worker.startedAt,worker.endedAt!);
        Object.assign(original,{worker:worker.id,session:worker.sessionId,claim:worker.claimId,rootSha256:worker.accounting.sourceSha256,
            guardian,guardianSha256:sha(child),cost:digest(worker.accounting.cost),usage:digest(worker.accounting.usage),
            resultSha256:digest(result),head:result.commit,routeSha256:worker.writerRouteSha256,
            files:Object.fromEntries(Object.keys(original.files).map(n=>[n,sha(resolve(store.dataRoot,'sessions',worker.id,n))]))});
        await expect(readBoundResult(f.delivery,job,result,worker,false)).rejects.toThrow('disagrees');
        return result;
    });
    const worker=store.state.workLog!.at(-1)!;
    store.state.paused=false;store.state.coordination!.enabled=true;
    const past={...result,commit:job.head,findings:[],evidence:[]};
    job.steps=[{stage:'implement',result:{...past,receipts:[receipts[0]]}},{stage:'review',result:{...past,receipts:[receipts[0]]}},
        {stage:'draft',result:{...past,receipts:receipts.slice(1,3)}},{stage:'prepare-pr',result:{...past,receipts:[receipts[3]]}}];
    job.stage='update-base';job.status='blocked';job.detail=attributionRefusal;job.repairReason='conflicts';
    job.stop={at:worker.endedAt!,kind:'unclassified'};
    job.repairRelease={id:'spent-once',consumedAt:worker.startedAt} as never;
    const route={project:'project',field:'status',item:'card',block:'block',source:'progress'};
    const revision=JSON.stringify(['field-value',worker.endedAt]);
    job.stoppedCard={id:'stop-id',phase:'commented',repository:store.project.repository,stage:'update-base',route} as never;
    const work={kind:'delivery' as const,id:job.id,projectId:store.project.id};
    const rows=[{id:'harness:'+job.id+':push:'+job.head,operation:'git-push',target:store.project.repository+':'+job.branch,
        payload:{head:job.head,branch:job.branch},receipt:{head:job.head}},
        {id:'harness:'+job.id+':pr-create:'+job.head,operation:'github-pr-create',target:store.project.repository+':'+job.branch,
        payload:{head:job.head,branch:job.branch},receipt:{number:job.pr,url:job.prUrl}},
        {id:'harness:'+job.id+':pr-ready:'+job.head,operation:'github-pr-ready',target:job.prUrl,payload:{head:job.head,pr:job.pr},receipt:{ready:true}},
        {id:'harness:'+job.id+':draft:'+job.head,operation:'github-project-status',target:'project:card',
        payload:{project:'project',item:'card',field:'status',option:'review',head:job.head},receipt:{item:'card',option:'review'}},
        {id:'harness:'+job.id+':stopped-card:stop-id:block',operation:'github-project-status',target:'project:card',
        payload:{project:'project',item:'card',field:'status',option:'block'},receipt:{item:'card',option:'block',revision}}]
        .map(e=>({...e,work,attemptId:job.id,status:'verified',dispatchedAt:worker.endedAt})).sort((a,b)=>a.id<b.id?-1:1);
    for(const row of rows)store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES (?,?,?,?)').run(row.id,workKey(work),row.status,JSON.stringify(row));
    job.admittedAssignees=['JFusco'];
    Object.assign(original,{admission:digest({admission:job.admission,assignees:job.admittedAssignees,decisions:job.decisions,skipped:job.skippedStages}),steps:digest(job.steps),approach:digest(job.approach),card:digest(job.stoppedCard),stop:digest(job.stop),
        restarts:digest(job.writerRestarts),grant:digest(job.repairRelease),inputs:digest([]),
        relatedEffects:digest([]),effects:digest(rows.map(e=>[e.id,e.operation,e.target,e.payload,e.status,e.receipt,e.work,e.attemptId,e.dispatchedAt]))});
    const issue='https://github.com/'+store.project.repository+'/issues/23';
    const live={head:job.head,base:original.targetHead,assignee:'JFusco',owner:'clear',cardOption:'block',cardRevision:worker.endedAt!,clean:true};
    const calls:string[]=[];
    const execute=async (program:string,args:string[],options?:{readOnly?:boolean;input?:string})=>{
        // Any dispatch, writer launch, unrestricted command or unexpected endpoint fails the fixture.
        if(!options?.readOnly)throw new Error('Unexpected non-read command');
        calls.push(program+' '+args.join(' '));
        if(program==='git'){
            if(args[0]==='merge-base')return '';
            if(args[0]==='show')return job.head+' '+original.targetHead;
            if(args.includes('--show-toplevel'))return job.worktree;
            if(args[0]==='remote')return 'https://github.com/'+store.project.repository+'.git';
            if(args[0]==='rev-parse')return result.commit;
            if(args[0]==='branch')return job.branch;
            if(args[0]==='status')return live.clean?'':' M changed';
        }
        if(program==='gh'){
            if(args[0]==='pr')return JSON.stringify({closingIssuesReferences:[{url:issue}]});
            if(args[1]==='graphql'){
                const query=JSON.parse(options.input || '{}').query;
                if(query.includes('fields(first'))return JSON.stringify({data:{user:{projectV2:{id:'project',fields:{nodes:[{id:'status',name:'Status',options:[{id:'block',name:'Block'},{id:'progress',name:'In progress'}]}],pageInfo:{hasNextPage:false}}}}}});
                if(query.includes('items(first'))return JSON.stringify({data:{node:{items:{nodes:[{id:'card',content:{__typename:'Issue',number:23,repository:{nameWithOwner:store.project.repository}}}],pageInfo:{hasNextPage:false}}}}});
                return JSON.stringify({data:{node:{id:'card',fieldValues:{nodes:[{field:{id:'status'},optionId:live.cardOption,id:'field-value',updatedAt:live.cardRevision}],pageInfo:{hasNextPage:false}}}}});
            }
            if(args[1]?.endsWith('/issues/23'))return JSON.stringify({number:23,state:'open',html_url:issue,updated_at:worker.endedAt,assignees:[{login:live.assignee}]});
            if(args[1]?.endsWith('/pulls/61'))return JSON.stringify({number:61,state:'open',html_url:job.prUrl,draft:false,updated_at:worker.endedAt,
                head:{repo:{full_name:store.project.repository},ref:job.branch,sha:live.head},base:{repo:{full_name:store.project.repository},ref:store.project.target,sha:live.base}});
            if(args[1]?.includes('/commits/'))return JSON.stringify({sha:live.base});
        }
        throw new Error('Unexpected injected operation');
    };
    const request=enqueueRequest(store,'reconcile-base-update',job.key,worker.id);
    const bridge={firstCompleteAt:worker.endedAt,refresh:async()=>{},forProject:()=>({complete:true,fresh:true,project:store.project.id,key:job.key,ownership:{status:live.owner}})};
    const coordinator={execute,sessionBridge:bridge,delivery:f.delivery};
    const queue=()=>scheduledWork({store,engine:f.engine,coordinator,conversations:{}} as never,new Map([[store.project.id,store]])).find(item=>item.work.id===request.id)!;
    store.save();
    return {...f,request,result,worker,home,live,calls,bridge,queue,coordinator};
}
