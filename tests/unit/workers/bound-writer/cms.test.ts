import { afterEach, expect, test, vi } from 'vitest';
import { realpathSync, writeFileSync, readFileSync, renameSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Agents } from '../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import { continuationWorkerProof } from '../../../../server/delivery/recovery/implementation/continuation-evidence';
import { publishedFixture } from '../../delivery/recovery/published-target/fixture';
import { freshStageResult } from '../../delivery/recovery/stale-draft/test-result';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { cms,nativeResult } from './fixtures';
afterEach(() => { delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks(); cleanupFakes(); vi.unstubAllEnvs(); });
test('the original published CMS job accepts one bound Codex merge, then Sam reviews its sealed checks', async () => {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f = await publishedFixture({issue:189,job:cms.job});
    f.advance('new-target.md');
    const packet = f.packet(), oldPush = structuredClone(f.store.getEffect(packet.push));
    await f.admit(packet);
    LOCAL_BINDINGS.delivery = {writerRoutes:[cms]};
    let calls = 0;
    const outputRoot = resolve(f.store.dataRoot,'ticket-work',cms.job,'published-target-' + f.job.publishedTargets![0].id);
    f.engine.agents = new Agents(f.store,async(program,args,opts) => {
        if (program !== 'codex') return f.execute(program,args,opts);
        if (args[0] === 'mcp') return JSON.stringify([{name:'fixture',enabled:true}]);
        calls++;
        expect(args).toContain('--approve-for-me');
        expect(args[args.indexOf('--add-dir')+1]).toBe(outputRoot);
        expect(args.filter(a => a === '--add-dir')).toHaveLength(1);
        expect(args).toContain('mcp_servers.fixture.enabled=false');
        expect(opts?.input).not.toContain('COMPLETION CHECKPOINT:');
        f.git(['merge','--no-ff','-q','-m','chore: integrate approved target',packet.target]);
        const head = f.git(['rev-parse','HEAD']).trim(), path = resolve(outputRoot,'writer-check.txt');
        writeFileSync(path,'isolated check output');
        const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
        const result = {...freshStageResult(f.job,head,path,false),prerequisites:[],resolution:null,
            ...(schema.properties.knowledgeCitations ? {knowledgeCitations:[]} : {})};
        return nativeResult(result,opts);
    });
    await f.run();
    expect(f.job.stage,f.job.detail).toBe('review'); expect(calls).toBe(1);
    const worker = f.store.state.workLog!.find(w => w.id === f.job.steps.at(-1)!.workerId)!;
    expect(worker).toMatchObject({role:'developer',provider:'codex',requestedModel:'gpt-6-astra',requestedEffort:'high'});
    expect(f.store.getEffect(packet.push)).toEqual(oldPush); expect(f.calls()).toBe(0);
    delete LOCAL_BINDINGS.delivery;
    expect(continuationWorkerProof(f.store,f.job,worker,false,f.job.worktree).result.commit).toBe(f.job.head);
    await f.model();
    expect(f.job.stage,f.job.detail).toBe('draft');
    const reopened = f.reopen(), job = reopened.delivery.jobs.find(j => j.id === cms.job)!;
    const saved = reopened.store.state.workLog!.find(w => w.id === worker.id)!;
    expect(continuationWorkerProof(reopened.store,job,saved,false,job.worktree).result.commit).toBe(job.head);
    expect(reopened.store.getEffect(packet.push)).toEqual(oldPush);
    saved.observedModel = 'other';
    expect(() => continuationWorkerProof(reopened.store,job,saved,false,job.worktree)).toThrow('Native provider evidence disagrees');
    saved.observedModel = null;
    saved.requestedEffort = 'low';
    expect(() => continuationWorkerProof(reopened.store,job,saved,false,job.worktree)).toThrow('original writer binding');
},90000);

test.each(['sibling link','preexisting file'])('CMS rejects %s in its check-output grant before model dispatch',async tamper=>{
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f=await publishedFixture({issue:189,job:cms.job});
    f.advance('new-target.md');await f.admit();
    LOCAL_BINDINGS.delivery={writerRoutes:[cms]};
    const output=resolve(f.root,'published-target-'+f.job.publishedTargets!.at(-1)!.id);
    let inventory=0,models=0;
    f.engine.agents=new Agents(f.store,async(program,args,opts)=>{
        if(program!=='codex')return f.execute(program,args,opts);
        if(args[0]==='mcp'){
            inventory++;
            if(tamper==='sibling link'){renameSync(output,output+'-original');symlinkSync(f.root,output,'dir');}
            else writeFileSync(resolve(output,'old-proof.txt'),'prior evidence');
            return '[]';
        }
        models++;throw new Error('Unexpected model call');
    });
    await f.run();
    expect(inventory).toBe(1);expect(models).toBe(0);
    expect(f.job.status).toBe('interrupted');expect(f.calls()).toBe(0);
    expect(f.store.getEffect(f.job.publishedTargets![0].input.push)?.status).toBe('verified');
},90000);

test('a failed CMS episode preserves partial checks after restart and the old packet cannot run it again',async()=>{
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f=await publishedFixture({issue:189,job:cms.job});f.advance('new-target.md');
    const packet=f.packet(),push=structuredClone(f.store.getEffect(packet.push));
    await f.admit(packet);LOCAL_BINDINGS.delivery={writerRoutes:[cms]};
    let calls=0,path='';
    f.engine.agents=new Agents(f.store,async(program,args,opts)=>{
        if(program!=='codex')return f.execute(program,args,opts);
        if(args[0]==='mcp')return '[]';
        calls++;path=resolve(args[args.indexOf('--add-dir')+1],'partial.txt');
        writeFileSync(path,'interrupted native work');throw new Error('synthetic provider stop');
    });
    await f.run();
    expect(f.job.staleDraftRefresh?.failure).toBeTruthy();
    expect(f.job.status).toBe('interrupted');expect(f.job.stage).toBe('draft');
    const failed=structuredClone(f.job.staleDraftRefresh!.failure);
    expect((await f.admit(packet))?.id).toBe(f.job.publishedTargets!.at(-1)!.id);
    expect(f.job.staleDraftRefresh?.failure).toEqual(failed);expect(f.job.status).toBe('interrupted');
    const reopened=f.reopen(),job=reopened.delivery.jobs.find(j=>j.id===cms.job)!;
    expect(job.staleDraftRefresh?.failure).toBeTruthy();expect(job.publishedTargets).toHaveLength(1);
    expect(readFileSync(path,'utf8')).toBe('interrupted native work');
    expect(reopened.store.getEffect(packet.push)).toEqual(push);expect(calls).toBe(1);expect(f.calls()).toBe(0);
},90000);
