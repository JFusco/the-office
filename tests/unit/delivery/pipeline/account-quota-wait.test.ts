import { realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { afterEach, expect, test, vi } from 'vitest';
import * as policy from '../../../../server/office/project-policy';
import { HOLDS, LOCAL_BINDINGS } from '../../../../server/office/config';
import { Agents } from '../../../../server/workers/agents';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { QuotaRouting } from '../../../../server/workers/quota/routing';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(() => { delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks(); cleanupFakes(); vi.unstubAllEnvs(); });
const account = 'a'.repeat(64);
function fixture(stage: 'implement'|'draft', onDisk=false) {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((project,input) => ({...original(project,input),handsOff:stage === 'implement'}));
    const f=fakeGitHub(251,{onDisk}), job=f.candidate({stage});
    job.approach!.review='none';
    const observations=new QuotaObservations(f.store.db), now=f.store.clock.now();
    const event={worker:crypto.randomUUID(),account,project:'refused-project',replaySafe:true,at:now.toISOString(),
        until:new Date(now.getTime()+3600000).toISOString(),basis:'provider' as const,window:'seven_day' as const};
    observations.record(event);
    return {...f,job,event,observations};
}

test('cancelling an implement job during Codex inventory discovery leaves the cancellation intact',async () => {
    const f=fixture('implement'), {store,job}=f;
    LOCAL_BINDINGS.delivery={quotaRoutes:[{stage:'implement',role:'developer',provider:'codex',model:'gpt-6-astra',effort:'high'}]};
    const commands:string[]=[];
    f.engine.agents=new Agents(store,async (program,args) => {
        commands.push(program+' '+args[0]);
        if (program === 'codex' && args[0] === 'login') return 'Logged in using ChatGPT';
        if (program === 'codex' && args[0] === 'mcp') {
            await Promise.resolve();
            job.status='cancelled'; job.detail='Cancelled by the owner'; job.updatedAt='2026-11-30T13:00:00.000Z';
            store.save();
            throw new Error('Synthetic inventory unavailable');
        }
        throw new Error('Unexpected provider command');
    });
    f.engine.agents.quota=new QuotaRouting(f.observations,async()=>({key:account,projects:f.root}));
    await claimedDelivery(store,job,()=>f.delivery.step(job),false);
    expect(commands).toContain('codex mcp');
    expect(commands).not.toContain('codex exec'); expect(commands).not.toContain('claude -p');
    expect(job).toMatchObject({status:'cancelled',detail:'Cancelled by the owner',updatedAt:'2026-11-30T13:00:00.000Z'});
    expect(job.accountQuotaWait).toBeUndefined();
});

test.each(['same job','replacement','new stage','new candidate','retired claim','recorded interruption'])('native draft quota preflight preserves %s',async scenario => {
    const f=fixture('draft'), {store,job}=f;
    const launches=vi.fn(async()=>{throw new Error('Unexpected provider launch');});
    f.engine.agents=new Agents(store,launches);
    let reads=0;
    f.engine.agents.quota=new QuotaRouting(f.observations,async()=>{
        await Promise.resolve(); reads++;
        switch (scenario) {
            case 'replacement':
                f.delivery.jobs.splice(f.delivery.jobs.indexOf(job),1,{...structuredClone(job),status:'completed',detail:'Replacement complete'});
                break;
            case 'new stage': job.stage='prepare-pr'; break;
            case 'new candidate': job.branch+='-replaced'; break;
            case 'retired claim': store.finishClaim(currentAssignment()!.claim.id,'completed'); break;
            case 'recorded interruption': job.status='interrupted'; break;
        }
        if (scenario !== 'same job') {
            const live=f.delivery.jobs.find(j => j.id === job.id)!;
            live.updatedAt='2026-11-30T13:00:00.000Z'; live.detail='Saved owner disposition';
            store.save();
        }
        return {key:account,projects:f.root};
    });
    await claimedDelivery(store,job,()=>f.delivery.step(job),false);
    expect(reads).toBe(1); expect(launches).not.toHaveBeenCalled();
    const live=f.delivery.jobs.find(j => j.id === job.id)!;
    if (scenario === 'same job') {
        expect(live.accountQuotaWait).toMatchObject({worker:f.event.worker,stage:'draft',until:f.event.until});
        expect(live.status).toBe('queued');
    } else {
        expect(live.accountQuotaWait).toBeUndefined();
        expect(live).toMatchObject({updatedAt:'2026-11-30T13:00:00.000Z',detail:'Saved owner disposition'});
        expect(live.status).toBe(scenario === 'replacement' ? 'completed' : scenario === 'recorded interruption' ? 'interrupted' : 'working');
    }
});


test('pausing the Office during native draft authentication interrupts the original stage before its claim retires',async () => {
    const f=fixture('draft',true), {store,job}=f;
    const launches=vi.fn(async()=>{throw new Error('Unexpected provider launch');});
    f.engine.agents=new Agents(store,launches);
    let claimId='';
    f.engine.agents.quota=new QuotaRouting(f.observations,async()=>{
        await Promise.resolve();
        claimId=currentAssignment()!.claim.id;
        f.engine.pause();
        expect(job.status).toBe('working');
        return {key:account,projects:f.root};
    });
    const original={id:job.id,stage:job.stage,head:job.head,branch:job.branch,worktree:job.worktree,steps:structuredClone(job.steps)};
    await claimedDelivery(store,job,()=>f.delivery.step(job),false);
    expect(claimId).toBeTruthy();
    expect(store.activeClaims().some(c => c.id === claimId)).toBe(false);
    expect(job).toMatchObject({...original,status:'interrupted',stop:{kind:'paused'}});
    expect(job.detail).toContain('Office paused before model dispatch');
    expect(job.accountQuotaWait).toBeUndefined();
    expect(store.state.workLog?.length ?? 0).toBe(0);
    f.engine.unpause();
    expect(store.state.paused).toBe(false);
    const reopened=f.reopen();
    expect(reopened.delivery.jobs.find(j => j.id === original.id)).toMatchObject({...original,status:'interrupted',stop:{kind:'paused'}});
    expect(reopened.store.activeClaims()).toHaveLength(0);
    expect(launches).not.toHaveBeenCalled();
});


test.each(['issue','PR'])('a new %s hold during native model preflight blocks the claimed stage with its reason',async target => {
    const f=fixture('draft',true), {store,job}=f;
    if (target === 'PR') { job.pr=252; job.prUrl='https://github.com/'+store.project.repository+'/pull/252'; }
    const key=target === 'issue' ? job.key : 'GH-'+job.pr, reason='Hold pending owner decision';
    const launches=vi.fn(async()=>{throw new Error('Unexpected provider launch');});
    f.engine.agents=new Agents(store,launches);
    const prior=HOLDS[key];
    try {
        f.engine.agents.quota=new QuotaRouting(f.observations,async()=>{
            await Promise.resolve();
            expect(store.activeClaims()).toContainEqual(currentAssignment()!.claim);
            HOLDS[key]=reason;
            return {key:account,projects:f.root};
        });
        await claimedDelivery(store,job,()=>f.delivery.step(job),false);
        const reopened=f.reopen(), saved=reopened.delivery.jobs.find(j => j.id === job.id);
        expect(saved).toMatchObject({status:'blocked',stage:'draft',pr:job.pr,head:job.head,stop:{kind:'hold'}});
        expect(saved?.detail).toContain(key+' is held: '+reason);
        expect(saved?.accountQuotaWait).toBeUndefined();
        expect(reopened.store.activeClaims()).toHaveLength(0);
        expect(reopened.store.state.workLog?.length ?? 0).toBe(0);
        expect(launches).not.toHaveBeenCalled();
    } finally { if (prior === undefined) delete HOLDS[key]; else HOLDS[key]=prior; }
});

test('loss of registered delivery authority stops the original owner with the blocking claim',async () => {
    const f=fixture('implement',true), {store,job}=f;
    LOCAL_BINDINGS.delivery={quotaRoutes:[]};
    const launches=vi.fn(async()=>{throw new Error('Unexpected provider launch');});
    f.engine.agents=new Agents(store,launches);
    let otherClaim='';
    f.engine.agents.quota=new QuotaRouting(f.observations,async()=>{
        await Promise.resolve();
        otherClaim=store.claimWork({kind:'reconciliation',id:crypto.randomUUID(),projectId:store.project.id},
            'fixture','unknown-recovery','delivery')!.id;
        return {key:account,projects:f.root};
    });
    await claimedDelivery(store,job,()=>f.delivery.step(job),false);
    const reopened=f.reopen(), saved=reopened.delivery.jobs.find(j => j.id === job.id);
    expect(otherClaim).toBeTruthy();
    expect(saved).toMatchObject({status:'blocked',stage:'implement',head:job.head,stop:{kind:'authority'}});
    expect(saved?.detail).toContain(otherClaim);
    expect(saved?.accountQuotaWait).toBeUndefined();
    expect(reopened.store.activeClaims().map(c=>c.id)).toEqual([otherClaim]);
    expect(launches).not.toHaveBeenCalled();
});

test('a reconciliation request sharing the job ID blocks the original stage with the unresolved subject reason',async () => {
    const f=fixture('draft',true), {store,job}=f;
    const launches=vi.fn(async()=>{throw new Error('Unexpected provider launch');});
    f.engine.agents=new Agents(store,launches);
    f.engine.agents.quota=new QuotaRouting(f.observations,async()=>{
        await Promise.resolve();
        expect(store.activeClaims()).toContainEqual(currentAssignment()!.claim);
        (store.state.coordination!.requests ??= []).push({id:job.id,key:job.key,head:job.head,action:'reconcile-base-update',
            lane:'delivery',status:'queued',requestedAt:store.clock.now().toISOString(),detail:'Synthetic original reconciliation'});
        return {key:account,projects:f.root};
    });
    await claimedDelivery(store,job,()=>f.delivery.step(job),false);
    const reopened=f.reopen(), saved=reopened.delivery.jobs.find(j => j.id === job.id);
    expect(saved).toMatchObject({status:'blocked',stage:'draft',head:job.head,stop:{kind:'authority'}});
    expect(saved?.detail).toContain('Ambiguous persisted delivery subject');
    expect(saved?.accountQuotaWait).toBeUndefined();
    expect(reopened.store.state.coordination?.requests?.find(r => r.id === job.id)).toMatchObject({status:'queued',action:'reconcile-base-update'});
    expect(reopened.store.activeClaims()).toHaveLength(0);
    expect(reopened.store.state.workLog?.length ?? 0).toBe(0);
    expect(launches).not.toHaveBeenCalled();
});
