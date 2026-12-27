import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { CommandFailure, type command } from '../../../../server/workers/process';
import { accountKey } from '../../../../server/workers/quota/account';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { QuotaRouting } from '../../../../server/workers/quota/routing';
import { acceptStageResult } from '../../../../server/delivery/pipeline/accept-stage-result';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { claimedDelivery, registerDeliveryFixture } from '../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../../delivery/support/fake-github';
import { freshStageResult } from '../../delivery/support/fresh-stage-result';
import { records, writeThread } from '../../telemetry/attribution/records';

afterEach(() => { delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks(); cleanupFakes(); vi.unstubAllEnvs(); });

test('one subscription refusal routes a fresh project claim through confined Codex and original stage acceptance after restart', async () => {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((project,input) => ({...original(project,input),handsOff:true}));
    const first=fakeGitHub(81,{onDisk:true}), second=fakeGitHub(82,{onDisk:true});
    Object.assign(first.store.project,{id:'first-project'});
    Object.assign(second.store.project,{id:'second-project'});
    const stopped=first.candidate({stage:'implement'}), job=second.candidate({stage:'implement',head:''});
    registerDeliveryFixture(first.store,stopped); registerDeliveryFixture(second.store,job);
    const member=crypto.randomUUID(),org=crypto.randomUUID(),login={key:accountKey(member,org)!,projects:resolve(first.root,'native')};
    const home=resolve(second.root,'codex'); vi.stubEnv('CODEX_HOME',home);
    const path=resolve(first.root,'control.sqlite');
    let db=new DatabaseSync(path);
    try {
        let quota=new QuotaRouting(new QuotaObservations(db),async()=>login);
        const launches:string[]=[];
        const refusal:typeof command=async(program,args,opts) => {
            expect(program).toBe('claude'); launches.push(program);
            const worker=args[args.indexOf('--session-id')+1], cwd=opts!.cwd!;
            const root=resolve(login.projects,cwd.replace(/[^a-zA-Z0-9-]/g,'-')); mkdirSync(root,{recursive:true});
            const denied={type:'assistant',sessionId:worker,cwd,isApiErrorMessage:true,message:{model:'<synthetic>',content:[{type:'text',text:'usage limit'}]},
                failedResponseHadNoToolCall:true,apiError:'usage_limit_reached',apiErrorStatus:429,apiErrorType:'rate_limit_error',error:'rate_limit',
                quotaLimits:{rateLimitType:'seven_day',status:'rejected',isUsingOverage:false,resetsAt:Math.floor(Date.now()/1000)+86400}};
            writeFileSync(resolve(root,worker+'.jsonl'),[{type:'session-owner',sessionId:worker,accountUuid:member,organizationUuid:org},
                {type:'user',sessionId:worker,message:{content:'fixture'}},denied].map(r=>JSON.stringify(r)).join('\n'));
            opts?.onSpawn?.(2147483646); opts?.onLine?.(JSON.stringify({type:'result',session_id:worker,is_error:true,subtype:'success',
                terminal_reason:'api_error',api_error_status:429,api_error_origin:'first_party',api_error_type:'rate_limit_error',api_error:'usage_limit_reached',
                num_turns:1,safety_stops:0,permission_denials:[],subagent_stats:{spawned:0}}));
            throw new CommandFailure('Claude refused this synthetic writer','uncertain-effect',true);
        };
        const claude=new Agents(first.store,refusal); claude.quota=quota;
        await expect(claimedDelivery(first.store,stopped,()=>claude.run('developer','fixture',ResultSchema,
            {cwd:stopped.worktree,ticket:stopped.key,requestId:stopped.id,stage:'github-implement',artifactsRoot:first.artifactRoot(stopped)}))).rejects.toThrow('refused');
        const refused=first.store.state.workLog!.at(-1)!;
        expect(refused).toMatchObject({quotaRefusal:{replaySafe:true,account:login.key},failure:{dispatched:true,category:'uncertain-effect'}});
        db.close(); db=new DatabaseSync(path);
        let identityCurrent = true;
        quota=new QuotaRouting(new QuotaObservations(db),async()=>({...login,current:()=>identityCurrent}));
        const opts={cwd:job.worktree,ticket:job.key,requestId:job.id,stage:'github-implement',artifactsRoot:second.artifactRoot(job)};
        const git=(args:string[])=>execFileSync('git',args,{cwd:job.worktree,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
        git(['init','-q','-b',job.branch]);git(['config','user.name','Fixture']);git(['config','user.email','fixture@example.invalid']);
        git(['config','commit.gpgsign','false']);git(['remote','add','origin','https://github.com/'+second.store.project.repository+'.git']);
        git(['add','package.json']);git(['commit','-qm','test: baseline']);job.candidateBase=git(['rev-parse','HEAD']);
        let mode: 'ready' | 'logged-out' | 'account-changed' = 'ready';
        const adapter:typeof command=async(program,args,options)=>{
            if (program==='git') {
                if (mode === 'account-changed' && args.includes('--porcelain=v2')) identityCurrent = false;
                return git(args);
            }
            expect(program).toBe('codex');
            if (args[0]==='login') {
                if (mode === 'logged-out') throw new Error('Not logged in');
                return 'Logged in using ChatGPT';
            }
            if (args[0]==='mcp') return '[]';
            launches.push(program);
            expect(args).toEqual(expect.arrayContaining(['--model','gpt-6.2-sol','model_reasoning_effort="xhigh"','features.plugins=false','features.multi_agent=false','--approve-for-me']));
            expect(options?.terminateStragglers).toBe(true);
            const output=args[args.indexOf('--add-dir')+1],check=resolve(output,'checks.txt'),pr=resolve(output,'pr.json');
            git(['commit','--allow-empty','-qm','fix: fixture']); const head=git(['rev-parse','HEAD']);
            writeFileSync(check,'passing fixture');writeFileSync(pr,JSON.stringify({title:'fix: fixture',body:'Closes #82'}));
            const native=freshStageResult(job,head,check,false); native.evidence.push({...native.evidence[0],id:'proposal',kind:'pr',path:pr});
            const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
            const final={...native,prerequisites:[],resolution:null,...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}:{})};
            const session=crypto.randomUUID(), result=JSON.stringify(final),rows=records(session,null);
            Object.assign(rows.find(row => row.type === 'turn_context')!.payload, {model:'gpt-6.2-sol',effort:'xhigh'});
            Object.assign(rows[0].payload,{cwd:job.worktree});Object.assign(rows.at(-1)!.payload,{last_agent_message:result});
            writeThread(home,second.store.state.workLog!.at(-1)!.startedAt,session,null,rows);
            const lines=[{type:'thread.started',thread_id:session},{type:'turn.started'},{type:'item.completed',item:{type:'agent_message',text:result}},
                {type:'turn.completed',usage:{input_tokens:40,output_tokens:4}}].map(row=>JSON.stringify(row));
            options?.onSpawn?.(2147483646);lines.forEach(line=>options?.onLine?.(line));return lines.join('\n');
        };
        const codex=new Agents(second.store,adapter); codex.quota=quota; second.engine.agents.quota=quota;
        await expect(claimedDelivery(second.store,job,()=>codex.run('developer','fixture',ResultSchema,opts))).rejects.toThrow('No qualified Codex');
        expect(second.store.state.workLog?.length??0).toBe(0);
        expect(quota.wait(second.store,job,second.store.clock.now())?.state).toBe('waiting');
        LOCAL_BINDINGS.delivery={quotaRoutes:[{stage:'implement',role:'developer',provider:'codex',model:'gpt-6.2-sol',effort:'xhigh'}]};
        expect(quota.wait(second.store,job,second.store.clock.now())).toBeUndefined();
        second.delivery.execute=async(program,args,options)=>program==='git'?git(args):second.execute(program,args,options);
        for (const failure of ['logged-out','account-changed'] as const) {
            mode = failure;
            const rejected = claimedDelivery(second.store,job,()=>codex.run('developer','fixture',ResultSchema,opts));
            await expect(rejected).rejects.toMatchObject({unavailable:failure === 'logged-out',dispatched:false});
            expect(second.store.state.workLog!.at(-1)!.failure?.dispatched).toBe(false);
            expect(job.writerRestarts ?? []).toEqual([]);
            expect(launches).toEqual(['claude']);
        }
        identityCurrent = true;
        mode = 'ready';
        const beforeWorkers = new Set(second.store.state.workLog!.map(work=>work.id));
        const {id,stage,head,branch,worktree}=job, candidateAtStart=JSON.stringify({id,stage,head,branch,worktree});
        await claimedDelivery(second.store,job,async()=>{
            expect(second.store.claimWork({projectId:second.store.project.id,kind:'delivery',id},'competitor',stage,'delivery')).toBeNull();
            const checkDirectories = () => readdirSync(opts.artifactsRoot).filter(name=>name.startsWith('writer-checks-')).length;
            const before = checkDirectories();
            const otherRuntime = new Agents(second.store,adapter);
            otherRuntime.quota = quota;
            const [result] = await Promise.all([
                codex.run('developer','fixture',ResultSchema,opts),
                expect(otherRuntime.run('developer','duplicate',ResultSchema,opts)).rejects.toThrow(/read-back|readback|already has an execution/),
            ]);
            expect(checkDirectories()).toBe(before + 1);
            expect(second.store.state.workLog!.filter(work=>!beforeWorkers.has(work.id))).toHaveLength(1);
            await acceptStageResult.call(second.delivery,{job,result,project:second.store.project,root:opts.artifactsRoot,issue:{number:82},
                role:'developer',continuation:undefined,reviewStart:null,inputSha256:deliveryInputSha256(second.store,job.key),
                beforeWorkers,candidateAtStart,technicalPhase:false});
            expect(job.head).toBe(result.commit);
        });
        expect(launches).toEqual(['claude','codex']);
        expect(second.store.state.workLog!.at(-1)).toMatchObject({quotaWriter:true,role:'developer',provider:'codex',requestedModel:'gpt-6.2-sol',
            requestedEffort:'xhigh',observedModel:'gpt-6.2-sol',observedEffort:'xhigh'});
        const reader = new Agents(second.store,async(program,args) => { expect(program).toBe('codex');expect(args).toContain('read-only');throw new Error('independent reader'); });
        reader.quota=quota;
        await expect(reader.run('lead','fixture',z.object({ok:z.boolean()}),{readOnly:true,stage:'github-review',cwd:job.worktree})).rejects.toThrow('independent reader');
        expect(second.store.state.workLog!.at(-1)!.quotaWriter).toBeUndefined();
    } finally { db.close(); }
});
