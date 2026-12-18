import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { digest } from '../../../../../server/store/readback-evidence';
import { shown } from '../../../../../server/delivery/parking/metadata-park-words';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { continueWikiBase } from '../../../../../server/delivery/recovery/wiki-base/continue';
import { revalidateWikiBase } from '../../../../../server/delivery/recovery/wiki-base/revalidate';
import { createWikiChecks } from '../../../../../server/delivery/recovery/wiki-base/checks';
import { BASE, cleanupFakes } from '../../support/fake-github';
import { BLOB, CLEAN, LOCAL, NEW, OLD, ownershipStop, TREE } from './fixture';

afterEach(()=>{ vi.restoreAllMocks(); cleanupFakes(); });

async function stopped() {
    const x = await ownershipStop();
    const {f, job, worker, request, run, stopEpisode, secondCardRequest} = x;
    const {store,delivery,state} = f;
    const binding = digest(job.baseRefreshResume);
    await continueWikiBase(delivery,job.key,{request:request.id,episode:stopEpisode,stop:job.stop!.at,binding},()=>false);
    scheduleStoppedCards(store);
    await run(secondCardRequest);
    const id = crypto.randomUUID();
    let diagnostic = '';
    await claimedDelivery(store,job,async()=>{
        const claimId = currentAssignment()!.claim.id;
        const failed = {...worker,id,sessionId:id,claimId,status:'blocked' as const,endedAt:store.clock.now().toISOString()};
        const dir = resolve(store.dataRoot,'sessions',id);
        mkdirSync(dir);
        const copy = (name:string) => JSON.parse(readFileSync(resolve(dir,'..',worker.id,name+'.json'),'utf8'));
        const put = (name:string,value:unknown) => writeFileSync(resolve(dir,name+'.json'),JSON.stringify(value));
        diagnostic = resolve(createWikiChecks(store,job),'report.txt');
        writeFileSync(diagnostic,'Native graph matches the mechanical merge');
        const result = structuredClone(x.result);
        result.outcome = 'blocked';
        result.blocker = 'Graph and tree do not match selection.';
        result.evidence[0].path = diagnostic;
        result.findings.push({...result.findings[0],id:'changed',expected:TREE+' '+BLOB,actual:CLEAN+' '+OLD});
        const saved = {session:id,result};
        put('result',saved);
        put('execution-completion',{workerId:id,session:id,provider:worker.provider,resultSha256:digest(saved)});
        put('provider',{...copy('provider'),session:id});
        const assignment = copy('assignment');
        put('assignment',{...assignment,id,claimId,scope:{...assignment.scope,artifacts:dir}});
        put('capabilities',copy('capabilities'));
        put('assignment-identity',{...copy('assignment-identity'),attemptId:id,threadId:id});
        store.state.workLog!.push(failed);
        job.steps.push({stage:'update-base',result});
        job.status='blocked';
        job.stop={kind:'unclassified',at:store.clock.now().toISOString()};
        job.detail='Error: '+result.blocker;
        store.save();
    });
    scheduleStoppedCards(store);
    const episode = job.stoppedCard!.id;
    const cardRequest = store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card' && r.head===episode)!;
    await run(cardRequest);
    expect(job.stoppedCard!.reason).toBe(shown(job.detail,2,480));
    expect(job.stoppedCard!.phase,cardRequest.detail).toBe('commented');
    const input = {request:request.id,worker:id,episode,stop:job.stop!.at,binding,tree:CLEAN,graphBlob:OLD};
    const resume = () => revalidateWikiBase(delivery,job.key,input,()=>false);
    state.local.head = LOCAL;
    const merge = resolve(store.dataRoot,'MERGE_HEAD');
    writeFileSync(merge,BASE+'\n');
    const stage = {diff:'',index:'H file\0'};
    const execute = delivery.execute;
    delivery.execute = async (program,args,opts) => {
        if (program === 'git' && args[1]==='--git-path') return merge;
        if (program === 'git' && args[0]==='ls-files' && args[1]==='-v') return stage.index;
        if (program === 'git' && args[0]==='diff' && args[1]==='--cached') return stage.diff;
        if (program === 'git' && args[0]==='status' && args.includes('--porcelain=v2') && state.local.head===LOCAL)
            return (await execute(program,args,opts)) + '1 M. N... 100644 100644 100644 '+BLOB+' '+OLD+' scripts/wiki/graph/data/graph.json\n';
        return execute(program,args,opts);
    };
    const release = async () => {
        scheduleStoppedCards(store);
        await run(cardRequest);
        expect(job.stoppedCard!.phase,cardRequest.detail).toBe('released');
    };
    return {...x,input,resume,diagnostic,merge,stage,release};
}

test('one revalidation preserves the refused writer and admits only the staged merge through normal delivery',async()=>{
    const {f,job,request,input,resume,release,git,result} = await stopped();
    const {engine,store,delivery,state} = f;
    const before = structuredClone(job.steps);
    const {commandRoute}=await import('../../../../../server/office/http/commands');
    const context={store,engine,coordinator:{execute:delivery.execute,sessionBridge:delivery.sessionBridge},
        offices:{fenced:()=>false}} as unknown as Parameters<typeof commandRoute>[2];
    const submit = (extra='')=>{
        const url=new URL('http://localhost/api/commands?project='+store.project.id+extra);
        const body=JSON.stringify({action:'revalidate-wiki-base',key:job.key,wikiRevalidation:input});
        return commandRoute(new Request(url,{method:'POST',body}),url,context);
    };
    await expect(submit('&project=foreign')).rejects.toThrow('exact project');
    const response = await submit();
    expect(response?.status).toBe(202);
    const accepted = await response!.json();
    expect(await resume()).toEqual(accepted);
    expect(request.wikiBase).toMatchObject({tree:TREE,revalidation:{tree:CLEAN,worker:input.worker}});
    await release();
    const writer = vi.spyOn(engine.agents,'run').mockImplementation((async (_role:unknown,task:string) => {
        expect(task).toContain('existing pending merge');
        const folder = resolve(store.dataRoot,'ticket-work',job.id,'wiki-checks-'+currentAssignment()!.claim.id);
        const path = resolve(folder,'head-checks.txt');
        writeFileSync(path,'Native wiki and repository checks passed');
        state.local.head=NEW;
        git.final=[CLEAN,LOCAL,BASE].join(' ');
        return {...result,commit:NEW,findings:[],evidence:[{...result.evidence[0],commit:NEW,path,observedAt:store.clock.now().toISOString()}]};
    }) as typeof engine.agents.run);
    await claimedDelivery(store,job,()=>delivery.step(job));
    expect(writer,job.detail).toHaveBeenCalledTimes(1);
    expect(job.stage,job.detail).toBe('draft');
    expect(job.head).toBe(NEW);
    expect(job.baseRefreshResume).toBeUndefined();
    expect(job.steps.slice(0,before.length)).toEqual(before);
    expect(await resume()).toEqual(accepted);
    input.worker=crypto.randomUUID();
    await expect(resume()).rejects.toThrow('already used');
});

test.each(['intent','hidden index','changed index','new owner','moved target','worker','unrelated hold','extra parent','changed report','original checks',
    'new input','changed merge','different graph','wrong episode','wrong tree'])('keeps the stop on %s',async fault=>{
    const {f,job,input,request,resume,stage,merge,checks,diagnostic,visibility,git,uncertainPush} = await stopped();
    if (fault==='intent') uncertainPush();
    if (fault==='hidden index') stage.index='h source\0';
    if (fault==='changed index') stage.diff='M file';
    if (fault==='new owner') visibility.prOwnership.status='owned';
    if (fault==='moved target') f.state.targetTip=NEW;
    if (fault==='worker') input.worker=crypto.randomUUID();
    if (fault==='unrelated hold') job.detail='Another hold';
    if (fault==='extra parent') writeFileSync(merge,BASE+'\n'+LOCAL+'\n');
    if (fault==='changed report') job.steps.at(-1)!.result.findings.pop();
    if (fault==='original checks') writeFileSync(checks,'edited');
    if (fault==='new input') f.state.local.dirty=true;
    if (fault==='changed merge') git.tree=NEW;
    if (fault==='different graph') input.graphBlob=NEW;
    if (fault==='wrong episode') input.episode=crypto.randomUUID();
    if (fault==='wrong tree') input.tree=NEW;
    await expect(resume(),diagnostic).rejects.toThrow();
    expect(request.wikiBase?.revalidation).toBeUndefined();
    expect(job.status).toBe('blocked');
});

test.each(['diagnostic','index','another attempt'])('checks the retained %s again before writer dispatch',async fault=>{
    const {f,job,resume,release,diagnostic,stage,worker} = await stopped();
    await resume();
    await release();
    if (fault==='diagnostic') writeFileSync(diagnostic,'modified');
    if (fault==='index') stage.diff='M extra';
    if (fault==='another attempt') f.store.state.workLog!.push({...worker,id:crypto.randomUUID()});
    const writer=vi.spyOn(f.engine.agents,'run').mockRejectedValue(Error('unexpected dispatch'));
    await claimedDelivery(f.store,job,()=>f.delivery.step(job));
    expect(writer).not.toHaveBeenCalled();
    expect(job.status).toBe('blocked');
});
