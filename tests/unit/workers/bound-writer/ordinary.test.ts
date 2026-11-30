import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync, realpathSync, writeFileSync, symlinkSync, renameSync, linkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { claimedDelivery,registerDeliveryFixture } from '../../../fixtures/delivery-claim';
import { cleanupFakes,fakeGitHub } from '../../delivery/support/fake-github';
import { freshStageResult } from '../../delivery/recovery/stale-draft/test-result';
import { access23,access33,nativeResult } from './fixtures';
import type { WriterRoute } from '../../../../server/workers/writer-route-config';
import { readBoundResult, readBoundRecovery } from '../../../../server/delivery/attempts/bound-result';
import { writerRestartCandidate } from '../../../../server/delivery/attempts/restart-writer';
import { acceptStageResult } from '../../../../server/delivery/pipeline/accept-stage-result';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { digest } from '../../../../server/store/readback-evidence';

afterEach(()=>{delete LOCAL_BINDINGS.delivery;vi.restoreAllMocks();cleanupFakes();vi.unstubAllEnvs();});
function fixture(route:WriterRoute, fault='') {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f=fakeGitHub(Number(route.ticket.slice(3)),{onDisk:true});
    const job=f.candidate({id:route.job,pr:route.pr,head:route.acceptedHead,stage:'update-base'});
    Object.assign(f.store.project,{id:route.project,repository:route.repository});
    const original=policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,i)=>({...original(p,i),handsOff:true}));
    registerDeliveryFixture(f.store,job);
    job.writerRestarts=Array.from({length:route.pr===61?3:2},()=>({at:'2026-11-30T14:55:00Z',workId:crypto.randomUUID(),stage:'update-base' as const,accepted:job.head,abandoned:job.head,ref:''}));
    LOCAL_BINDINGS.delivery={writerRoutes:[access33,access23]};
    const opts={ticket:job.key,requestId:job.id,stage:'github-update-base',cwd:job.worktree,artifactsRoot:f.artifactRoot(job)};
    const previous=resolve(opts.artifactsRoot,'prior-check.txt');writeFileSync(previous,'prior evidence');
    let models=0,output='',path='';
    const resultHead='f'.repeat(40);
    const agents=new Agents(f.store,async(program,args,o)=>{
        if(program==='git'){
            if(args[0]==='remote')return 'https://github.com/'+route.repository+'.git';
            if(args.includes('--show-toplevel'))return job.worktree;
            if(args.includes('HEAD'))return job.head;
            if(args[0]==='branch')return job.branch;
            if(args.includes('--porcelain=v2'))return '# branch.oid '+ (fault==='late checkout'?'0'.repeat(40):job.head)+'\n# branch.head '+job.branch;
            if(args[0]==='status')return '';
            throw new Error('Unexpected injected git read');
        }
        expect(program).toBe('codex');
        if(args[0]==='mcp'){
            if(fault==='swap directory'){
                const leaf=resolve(opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id);
                renameSync(leaf,leaf+'-old');symlinkSync(opts.artifactsRoot,leaf);
            }
            return '[]';
        }
        models++;
        output=args[args.indexOf('--add-dir')+1];
        expect(args.filter(v=>v==='--add-dir')).toHaveLength(1);
        expect(output).toBe(resolve(opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id));
        expect(o?.input).toContain('save their full output under '+output+'.');
        expect(o?.input).not.toContain('save their full output under '+opts.artifactsRoot+'.');
        path=resolve(output,'checks.txt');
        if(fault==='hard link')linkSync(previous,path);else writeFileSync(path,'exact output');
        const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
        const result = {...freshStageResult(job,resultHead,fault==='prior file'?previous:path,false),prerequisites:[],resolution:null,
            ...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})};
        if (fault === 'output limit') {
            expect(o?.input).not.toContain('COMPLETION CHECKPOINT:');
            const dir = resolve(f.store.dataRoot, 'sessions', f.store.state.workLog!.at(-1)!.id);
            writeFileSync(resolve(dir, 'completed-output.json'), JSON.stringify(ResultSchema.parse(result)));
            throw new Error('max_output_tokens');
        }
        return nativeResult(result,o);
    });
    const remote=(sha=route.acceptedHead)=>({number:route.pr,state:'open',head:{sha,ref:job.branch,repo:{full_name:route.repository}}});
    vi.spyOn(f.delivery,'verifyPR').mockResolvedValue(remote());
    const run=()=>agents.run('developer', 'Run the repository checks and save their full output under '+opts.artifactsRoot+'.',ResultSchema,opts);
    return {...f,route,job,opts,run,remote,previous,models:()=>models,path:()=>path};
}
test.each([access33,access23])('$ticket reopens with the exact ordinary PR, prior attempts and sealed check hashes',async route=>{
    const f=fixture(route),prior=structuredClone(f.job.writerRestarts);
    await claimedDelivery(f.store,f.job,async()=>{
        const result=await f.run(), worker=f.store.state.workLog!.at(-1)!;
        delete LOCAL_BINDINGS.delivery;
        const proof=await readBoundResult(f.delivery,f.job,result,worker,false);
        f.job.steps.push({stage:'update-base',result,...proof});
        expect(proof.nativeResultSha256).toBe(digest(result));expect(f.models()).toBe(1);
        vi.mocked(f.delivery.verifyPR).mockResolvedValue(f.remote('e'.repeat(40)));
        await expect(readBoundResult(f.delivery,f.job,result,worker,false)).rejects.toThrow('remote head');
    });
    f.store.save();const {store,delivery}=f.reopen(),job=delivery.jobs.find(j=>j.id===route.job)!;
    vi.spyOn(delivery,'verifyPR').mockResolvedValue(f.remote());
    job.status='blocked';
    const request=enqueueRequest(store,'reconcile-base-update',job.key,job.head);
    request.status='working';
    job.boardUpdates=[{head:job.head,stage:'update-base'} as never];
    const claim=store.claimWork({kind:'reconciliation',id:request.id,projectId:store.project.id},'fixture',request.action,'delivery')!;
    await expect(readBoundRecovery(delivery,job,job.steps.at(-1)!)).rejects.toThrow('recovery must still own');
    const recovery=()=>withAssignment(claim,'delivery',()=>readBoundRecovery(delivery,job,job.steps.at(-1)!));
    await recovery();
    expect(job.writerRestarts).toEqual(prior);expect(job.repairRelease).toBeUndefined();
    expect(readFileSync(f.previous,'utf8')).toBe('prior evidence');
    writeFileSync(f.path(),'replaced');
    await expect(recovery()).rejects.toThrow('check output changed');
});
test.each(['wrong pr','wrong head','wrong episode','late checkout','swap directory','prior file','hard link'])('ordinary bound writer refuses %s',async fault=>{
    const f=fixture(access23,fault);
    if(fault==='wrong pr')f.job.pr=access33.pr!;
    if(fault==='wrong head')f.job.head=access33.acceptedHead!;
    if(fault==='wrong episode')Object.assign(f.job,{staleDraftRefresh:{}});
    await expect(claimedDelivery(f.store,f.job,f.run)).rejects.toThrow();
    expect(f.models()).toBe(['prior file','hard link'].includes(fault)?1:0);
    expect(readFileSync(f.previous,'utf8')).toBe('prior evidence');
});
test('a bound writer propagates an output limit even with a valid saved checkpoint', async () => {
    const f = fixture(access23, 'output limit');
    await expect(claimedDelivery(f.store, f.job, f.run)).rejects.toThrow('max_output_tokens');
    const dir = resolve(f.store.dataRoot, 'sessions', f.store.state.workLog!.at(-1)!.id);
    expect(f.models()).toBe(1);
    expect(existsSync(resolve(dir, 'completed-output.json'))).toBe(true);
    expect(existsSync(resolve(dir, 'output-error.json'))).toBe(false);
    expect(existsSync(resolve(dir, 'result.json'))).toBe(false);
});

test('refuses a mixed delivery and maintenance launch before allocating proof storage', async () => {
    const f = fixture(access23);
    const runCommand = vi.fn(async () => { throw new Error('Unexpected command'); });
    const agents = new Agents(f.store, runCommand);
    const files = () => readdirSync(f.opts.artifactsRoot).sort();
    const beforeFiles = files();
    const beforeWork = f.store.state.workLog?.length;
    const run = () => agents.run('developer', 'Check the candidate', ResultSchema, {
        ...f.opts, maintenance: { policy: { version: 1, kind: 'reader', cwd: f.job.worktree } },
    });
    await expect(claimedDelivery(f.store, f.job, run)).rejects.toThrow('cannot use a maintenance launch policy');
    expect(files()).toEqual(beforeFiles);
    expect(f.store.state.workLog?.length).toBe(beforeWork);
    expect(runCommand).not.toHaveBeenCalled();
});

test('an authorized GH-23 binding cannot fund a fourth ordinary restart',()=>{
    const f=fixture(access23);
    f.job.status='blocked';
    f.store.state.workLog!.push({id:crypto.randomUUID(),role:'developer',stage:'github-update-base',requestId:f.job.id,
        status:'interrupted',startedAt:'2026-11-30T15:00:00Z',endedAt:'2026-11-30T15:01:00Z',processId:9} as never);
    const now=new Date('2026-11-30T16:00:00Z');
    expect(writerRestartCandidate(f.store,f.job,now,()=>false)).toBe(null);
    f.job.writerRestarts!.pop();
    expect(writerRestartCandidate(f.store,f.job,now,()=>false)?.attempt).toBe(3);
});

test('ordinary GH-33 acceptance binds the actual native worker before advancing the unpublished head',async()=>{
    const f=fixture(access33),job=f.job,prior=structuredClone(job.writerRestarts);
    job.repairReason='conflicts';
    const {id,stage,head,branch,worktree}=job;
    const candidateAtStart=JSON.stringify({id,stage,head,branch,worktree});
    const beforeWorkers=new Set((f.store.state.workLog||[]).map(w=>w.id));
    await claimedDelivery(f.store,job,async()=>{
        const result=await f.run();
        f.state.local.head=result.commit;
        vi.spyOn(f.delivery,'api').mockResolvedValue({sha:'d'.repeat(40)});
        await acceptStageResult.call(f.delivery,{job,result,project:f.store.project,root:f.artifactRoot(job),
            issue:{number:33},role:'developer',continuation:undefined,reviewStart:null,inputSha256:deliveryInputSha256(f.store,job.key),
            beforeWorkers,candidateAtStart,technicalPhase:false});
        const worker=f.store.state.workLog!.at(-1)!;
        expect(job.head).toBe(result.commit);
        expect(job.steps.at(-1)).toMatchObject({stage:'update-base',workerId:worker.id,nativeResultSha256:digest(result),boundWriterSha256:worker.writerRouteSha256});
        expect(job.writerRestarts).toEqual(prior);expect(job.pr).toBe(access33.pr);
    });
});
