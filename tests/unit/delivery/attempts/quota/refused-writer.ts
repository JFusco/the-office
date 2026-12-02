import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { WorkClaim, WorkTime } from '../../../../../src/shared';
import { fakeGitHub, HEAD, BASE, REPOSITORY } from '../../support/fake-github';

export function refusedWriter(f = fakeGitHub(5,{onDisk:true}), dispatched?: WorkClaim) {
    const worker = crypto.randomUUID(), now = f.store.clock.now();
    const job = f.candidate({stage:'implement',status:'blocked',pr:0,admittedAssignees:['JFusco'],detail:'Original writer refused'});
    job.stop = {kind:'uncertain-effect',at:now.toISOString()};
    f.state.issue.assignees = [{login:'JFusco'}];
    f.engine.implementationOwnership = async () => ({complete:true,fresh:true,ownership:{status:'clear'}});
    const claim = dispatched ?? f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'fixture worker',job.stage,'delivery')!;
    if (!dispatched) f.store.finishClaim(claim.id,'interrupted');
    const end = dispatched ? now.toISOString() : new Date(now.getTime()-60000).toISOString();
    const refusal: NonNullable<WorkTime['quotaRefusal']> = {worker,project:f.store.project.id,account:'a'.repeat(64),replaySafe:true,
        at:end,until:new Date(now.getTime()+600000).toISOString(),window:'seven_day',basis:'provider'};
    const work = {id:worker,requestId:job.id,sessionId:worker,stage:'github-implement',ticket:job.key,lane:'delivery',provider:'claude',role:'developer',
        status:'failed',processId:2147483646,claimId:claim.id,quotaRefusal:refusal,startedAt:dispatched?.claimedAt ?? end,endedAt:end,
        failure:{category:'uncertain-effect',dispatched:true,detail:'Provider terminal refusal'}} as WorkTime;
    f.store.state.workLog = [work];
    const dir = resolve(f.store.dataRoot,'sessions',worker);
    mkdirSync(dir,{recursive:true});
    writeFileSync(resolve(dir,'assignment.json'),JSON.stringify({id:worker,work:claim.work,claimId:claim.id,lane:claim.lane,
        role:work.role,stage:work.stage,scope:{repository:f.store.project.repository,worktree:job.worktree},
        candidate:{head:job.head || job.candidateBase,branch:job.branch,worktree:job.worktree}}));
    writeFileSync(resolve(dir,'assignment-identity.json'),JSON.stringify({attemptId:worker,requestId:job.id,threadId:worker,
        projectId:f.store.project.id,repository:f.store.project.repository,role:work.role}));
    writeFileSync(resolve(dir,'provider-completion.json'),JSON.stringify({expectedSession:worker,result:{
        session_id:worker,type:'result',is_error:true,terminal_reason:'api_error',api_error_origin:'first_party',
        api_error_status:429,api_error_type:'rate_limit_error',api_error:'usage_limit_reached'}}));
    function link(number=200) {
        const pr = {number,html_url:'https://github.com/' + REPOSITORY + '/pull/' + number,state:'open',draft:false,merged_at:null,
            head:{sha:'e'.repeat(40),ref:'human/topic-' + number,repo:{full_name:REPOSITORY}},
            base:{sha:BASE,ref:'main',repo:{full_name:REPOSITORY}},body:'Closes #5'};
        f.state.prs.push(pr);
        return pr;
    }
    return {f,job,work,dir,link,head:HEAD};
}
