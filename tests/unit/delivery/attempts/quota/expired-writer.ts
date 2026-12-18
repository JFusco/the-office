import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { QuotaRouting } from '../../../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { accountKey } from '../../../../../server/workers/quota/account';
import { refusedWriter } from './refused-writer';

export function expiredWriter() {
    const {f,job,work,dir,link} = refusedWriter();
    const {store,delivery,state} = f;
    const tick = Date.now(), at = (ms: number) => new Date(tick + ms).toISOString();
    vi.spyOn(store.clock,'now').mockReturnValue(new Date(tick));
    const pull = link(), issue = state.cards[0];
    pull.head.ref = job.branch;
    pull.head.sha = state.remote[job.branch] = job.head;
    Object.assign(pull,{mergeable:false,mergeable_state:'dirty'});
    Object.assign(job,{stage:'update-base',pr:pull.number,prUrl:pull.html_url,repairReason:'conflicts'});
    store.state.coordination!.enabled = true;
    const claim = store.claimWork({projectId:store.project.id,kind:'delivery',id:job.id},'developer',job.stage)!;
    const member = crypto.randomUUID(), org = crypto.randomUUID(), login = {projects: realpathSync(f.root), key:accountKey(member,org)!};
    const refusal = work.quotaRefusal!;
    Object.assign(refusal,{account:login.key,replaySafe:false,at:at(1000),until:at(3600000 - tick%1000)});
    Object.assign(work,{startedAt:at(0),endedAt:at(3000),claimId:claim.id,stage:'github-update-base'});
    job.stop!.at = at(4000);
    vi.mocked(store.clock.now).mockReturnValue(new Date(tick + 5000));
    store.finishClaim(claim.id,'completed');
    const now = new Date(tick + 7*3600000);
    vi.mocked(store.clock.now).mockReturnValue(now);
    const put = (file: string, data: unknown) => writeFileSync(resolve(dir,file+'.json'),JSON.stringify(data));
    put('assignment',{id:work.id,claimId:claim.id,lane:claim.lane,work:claim.work,role:work.role,stage:work.stage,
        scope:{repository:store.project.repository,worktree:job.worktree},candidate:{head:job.head,branch:job.branch,worktree:job.worktree}});
    put('provider-completion',{expectedSession:work.id,at:at(2000),result:{type:'result',is_error:true,terminal_reason:'api_error',
        api_error_origin:'first_party',api_error_status:429,api_error_type:'rate_limit_error',api_error:'usage_limit_reached',
        session_id:work.id,num_turns:1,safety_stops:0,permission_denials:[],subagent_stats:{spawned:0}}});
    const sessionId = work.id, path = resolve(login.projects,job.worktree.replace(/[^a-zA-Z0-9-]/g,'-'));
    mkdirSync(path);
    const file = resolve(path,work.id+'.jsonl');
    const transcript = [{type:'session-owner',accountUuid:member,organizationUuid:org,sessionId},
        {type:'user',sessionId,message:{content:'Update the base'}},
        {type:'api-request-route',provider:'anthropic',credential:'login',sessionId},
        {type:'assistant',cwd:job.worktree,sessionId,isApiErrorMessage:true,message:{model:'<synthetic>',content:[{type:'text'}]},error:'rate_limit',
            apiError:'usage_limit_reached',apiErrorStatus:429,apiErrorType:'rate_limit_error',failedResponseHadNoToolCall:true,
            quotaLimits:{status:'rejected',isUsingOverage:false,rateLimitType:refusal.window,resetsAt:Date.parse(refusal.until)/1000}}];
    writeFileSync(file,transcript.map(row=>JSON.stringify(row)).join('\n'));
    const observations = new QuotaObservations(store.db);
    observations.record(refusal);
    f.engine.agents.quota = new QuotaRouting(observations,async()=>login);
    issue.status = 'block';
    issue.editedAt = at(6000);
    const route = {project:'project',item:issue.id,field:'status',source:'progress',block:issue.status};
    job.stoppedCard = {id:'card',stop:stoppedAt(job),stage:job.stage,phase:'commented',repository:store.project.repository,reason:job.detail,route};
    const base = {work:claim.work,attemptId:job.id,authorization:'office-harness' as const,status:'verified' as const,createdAt:at(5000),
        dispatchedAt:at(6000),verifiedAt:at(7000),error:'',elapsedMs:null};
    const id = 'harness:' + job.id + ':stopped-card:card:';
    store.putEffect({...base,id:id+'block',operation:'github-project-status',target:'project:'+issue.id,expectedState:{key:'stopped-card:card:block'},
        payload:{project:route.project,item:issue.id,field:route.field,option:route.block},
        receipt:{item:issue.id,option:route.block,revision:JSON.stringify(['value-'+issue.id,issue.editedAt])}});
    store.putEffect({...base,id:id+'comment',operation:'github-issue-comment',target:f.issueUrl,expectedState:{key:'stopped-card:card:comment'},
        payload:{},receipt:{id:33,url:f.issueUrl+'#issuecomment-33'}});
    delivery.execute = async (program,args,options) => {
        if (program === 'git' && args[0] === 'submodule') return '';
        if (program === 'gh' && args[1]?.endsWith('/commits/main')) return JSON.stringify({sha:state.targetTip});
        return f.execute(program,args,options);
    };
    return {f,job,work,dir,file,now,pull,issue,login,observations,preview:{decision:'preview',job:job.id,worker:work.id}};
}
