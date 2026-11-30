import { afterEach, expect,test,vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync,realpathSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { z } from 'zod';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { acceptStageResult } from '../../../../server/delivery/pipeline/accept-stage-result';
import { prContent } from '../../../../server/delivery/publication/pr-body';
import { freshStageResult } from '../../delivery/recovery/stale-draft/test-result';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { claimedDelivery,registerDeliveryFixture } from '../../../fixtures/delivery-claim';
import { cleanupFakes,fakeGitHub } from '../../delivery/support/fake-github';
import { access,nativeResult } from './fixtures';
import type { command } from '../../../../server/workers/process';

afterEach(() => {delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks();cleanupFakes();vi.unstubAllEnvs();});
function fixture() {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f = fakeGitHub(34,{onDisk:true}), job = f.candidate({id:access.job,stage:'implement'});
    Object.assign(f.store.project,{id:access.project,repository:access.repository});
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,inputs) => ({...original(p,inputs),handsOff:true}));
    registerDeliveryFixture(f.store,job);
    const git = (args: string[]) => execFileSync('git',args,{cwd:job.worktree,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
    git(['init','-q','-b',job.branch]);git(['config','user.name','fixture']);git(['config','user.email','fixture@example.test']);
    git(['config','commit.gpgsign','false']);git(['remote','add','origin','https://github.com/'+access.repository+'.git']);
    git(['add','package.json']);git(['commit','-qm','test: accepted baseline']);
    job.head=git(['rev-parse','HEAD']);job.candidateBase=job.head;
    writeFileSync(resolve(job.worktree,'salvaged'),'fixture');
    git(['add','salvaged']);git(['commit','-qm','test: old stopped edit']);
    const old=git(['rev-parse','HEAD']),ref='refs/office/salvage/' + job.id;
    git(['update-ref',ref,old]);git(['reset','--hard',job.head]);
    job.writerRestarts = ['prior','quota'].map((workId,i) => ({workId,stage:'implement',at:'2026-11-29T12:00:00Z',accepted:job.head,abandoned:i ? job.head : old,ref:i ? '' : ref}));
    job.head=''; // Before the first accepted implementation, the harness records the base only.
    LOCAL_BINDINGS.delivery={writerRoutes:[access]};
    const opts={stage:'github-implement',ticket:job.key,requestId:job.id,cwd:job.worktree,artifactsRoot:f.artifactRoot(job),readOnly:false};
    return {...f,job,git,ref,old,opts};
}
test('original GH-34 claim selects Codex and retains the accepted checkout and both spent restarts across reload',async()=>{
    const f=fixture(), history=structuredClone(f.job.writerRestarts);
    const calls:string[][]=[];
    const adapter:typeof command=async(program,args,opts)=>{
        if (program==='git') return f.git(args);
        expect(program).toBe('codex');
        const noticeSetting = 'suppress_unstable_features_warning=true';
        if (args[0]==='mcp') {
            expect(args).not.toContain(noticeSetting);
            return '[]';
        }
        expect(args.filter(arg => arg === noticeSetting)).toHaveLength(1);
        expect(args[args.indexOf(noticeSetting)-1]).toBe('-c');
        calls.push(args);expect(opts?.cwd).toBe(f.job.worktree);
        expect(opts?.terminateStragglers).toBe(true);
        expect(opts?.input).toContain('Do not launch nested providers');
        expect(opts?.input).toContain('save their full output under '+args[args.indexOf('--add-dir')+1]+'.');
        expect(opts?.input).not.toContain('save their full output under '+f.opts.artifactsRoot+'.');
        expect(args).toContain('--approve-for-me');expect(args.filter(a=>a==='--add-dir')).toHaveLength(1);
        expect(args[args.indexOf('--add-dir')+1]).toBe(resolve(f.opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id));
        expect(args[args.indexOf('--model')+1]).toBe(access.model);
        for(const flag of ['model_reasoning_effort="high"','notify=[]','features.computer_use=false','features.multi_agent=false',
            'features.plugins=false','features.hooks=false'])expect(args).toContain(flag);
        return nativeResult({ok:true},opts);
    };
    const run=()=>new Agents(f.store,adapter).run('developer','Run checks and save their full output under '+f.opts.artifactsRoot+'.',z.object({ok:z.boolean()}).strict(),f.opts);
    await claimedDelivery(f.store,f.job,async()=>{
        expect(await run()).toEqual({ok:true});
        await expect(run()).rejects.toThrow('already has an execution');
    });
    const work=f.store.state.workLog!.at(-1)!;
    expect(work).toMatchObject({role:'developer',provider:'codex',requestedModel:access.model,requestedEffort:access.effort,executionStatus:'completed'});
    expect(work.observedModel).toBeNull();
    const dir=resolve(f.store.dataRoot,'sessions',work.id);
    expect(JSON.parse(readFileSync(resolve(dir,'provider.json'),'utf8'))).toMatchObject({provider:'codex',model:access.model,effort:'high'});
    expect(calls).toHaveLength(1);f.store.save();const reopened=f.reopen(),j=reopened.delivery.jobs.find(j=>j.id===f.job.id)!;
    expect(j.writerRestarts).toEqual(history);expect(j.head).toBe('');expect(j.candidateBase).toBe(f.git(['rev-parse','HEAD']));expect(f.git(['rev-parse',f.ref])).toBe(f.old);
});
test.each(['claim','read-only','schema','changed authority','refused','partial','prerequisite'])('holds a bound writer on %s and makes no fallback request',async fault=>{
    const f=fixture(), programs:string[]=[];
    const run=()=>new Agents(f.store,async(program,args,opts)=>{
        if(program==='git')return f.git(args);
        if(args[0]==='mcp'){if(fault==='changed authority')f.store.state.paused=true;return '[]';}
        programs.push(program);
        if(fault==='refused')throw new Error('provider quota refused');
        if(fault==='partial')return nativeResult({ok:true},opts).split('\n').slice(0,-1).join('\n');
        return nativeResult(fault==='prerequisite'?{ok:true,prerequisites:['unhandled']}: {ok:true},opts);
    }).run('developer','isolated',fault==='schema'?z.object({ok:z.boolean().optional()}):
        fault==='prerequisite'?z.object({ok:z.boolean(),prerequisites:z.array(z.string())}):z.object({ok:z.boolean()}),
        {...f.opts,readOnly:fault==='read-only'});
    await expect(fault==='claim'?run():claimedDelivery(f.store,f.job,run)).rejects.toThrow();
    expect(programs).toEqual(['refused','partial','prerequisite'].includes(fault)?['codex']:[]);
    expect(f.job.writerRestarts).toHaveLength(2);expect(f.git(['rev-parse',f.ref])).toBe(f.old);
});

test('an unrelated original developer keeps its existing adapter when a binding is enabled',async()=>{
    const f=fixture();
    const other=f.candidate({id:crypto.randomUUID(),stage:'implement',key:'GH-85'});
    registerDeliveryFixture(f.store,other);
    const seen:string[]=[];
    const run=()=>new Agents(f.store,async(program)=>{
        seen.push(program);throw new Error('isolated original adapter');
    }).run('developer','fixture',z.object({ok:z.boolean()}),{...f.opts,requestId:other.id,ticket:other.key,cwd:other.worktree,artifactsRoot:f.artifactRoot(other)});
    await expect(claimedDelivery(f.store,other,run)).rejects.toThrow('isolated original adapter');
    expect(seen).toEqual(['claude']);
});

test('GH-34 accepts the original native implementation and reads its private PR proposal at publication',async()=>{
    const f=fixture();
    const previous=resolve(f.opts.artifactsRoot,'pr.json');writeFileSync(previous,'{"title":"previous","body":"previous proposal"}');
    const beforeWorkers=new Set((f.store.state.workLog||[]).map(w=>w.id));
    const {id,stage,head,branch,worktree}=f.job, candidateAtStart=JSON.stringify({id,stage,head,branch,worktree});
    f.delivery.execute=async(program,args,opts)=>program==='git'?f.git(args):f.execute(program,args,opts);
    await claimedDelivery(f.store,f.job,async()=>{
        const result=await new Agents(f.store,async(program,args,opts)=>{
            if(program==='git')return f.git(args);
            if(args[0]==='mcp')return '[]';
            f.git(['commit','--allow-empty','-qm','fix: complete original request']);
            const head=f.git(['rev-parse','HEAD']),outputs=args[args.indexOf('--add-dir')+1];
            const check=resolve(outputs,'check.txt'),pr=resolve(outputs,'pr.json');
            writeFileSync(check,'local unit output');writeFileSync(pr,JSON.stringify({title:'fix: original request',body:'Closes #34'}));
            const native=freshStageResult(f.job,head,check,false);
            native.evidence.push({...native.evidence[0],id:'pr',kind:'pr',path:pr});
            const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
            return nativeResult({...native,prerequisites:[],resolution:null,...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})},opts);
        }).run('developer','fixture',ResultSchema,f.opts);
        await acceptStageResult.call(f.delivery,{job:f.job,result,project:f.store.project,root:f.opts.artifactsRoot,
            issue:{number:34},role:'developer',continuation:undefined,reviewStart:null,inputSha256:deliveryInputSha256(f.store,f.job.key),beforeWorkers,candidateAtStart,technicalPhase:false});
        expect(f.job.steps.find(s=>s.stage==='implement')?.writerProposalSha256).toMatch(/^[a-f0-9]{64}$/);
        expect(f.job.head).toBe(result.commit);
        const metadata=await prContent(f.delivery.execute,f.job,34,f.opts.artifactsRoot);
        expect(metadata).toEqual({title:'fix: original request',body:'Closes #34',source:'developer'});
        expect(JSON.parse(readFileSync(previous,'utf8')).title).toBe('previous');
        writeFileSync(result.evidence.find(e=>e.kind==='pr')!.path,'{}');
        await expect(prContent(f.delivery.execute,f.job,34,f.opts.artifactsRoot)).rejects.toThrow('proposal changed');
    });
});
