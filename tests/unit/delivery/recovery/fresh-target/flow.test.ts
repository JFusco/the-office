import { afterEach, expect, test, vi } from 'vitest';
import { resolve } from 'node:path';
import { freshFixture } from './fixture';
import { admitFreshTarget } from '../../../../../server/delivery/recovery/fresh-target/admit';
import { cleanupFakes } from '../../support/fake-github';
import { conflictRefreshesUsed } from '../../../../../server/delivery/repairs/conflict-refresh-budget';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { freshTargetRunnable } from '../../../../../server/delivery/recovery/fresh-target/stage';
import { resumingDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import type { EffectIntent,TicketJob } from '../../../../../src/shared';
import { stoppedWriterRun } from '../../../../../server/delivery/attempts/restart-writer';

vi.mock(import('../../../../../server/delivery/recovery/attributed-writer/original'),async load=>{
    const actual=await load();
    return {...actual,original:{...actual.original}};
});
vi.mock(import('../../../../../server/workers/worker-completion'),async load=>{
    const actual=await load();
    return {...actual,offlineNativeEvidence:(...[store,worker,cwd,,output]:Parameters<typeof actual.offlineNativeEvidence>)=>
        actual.offlineNativeEvidence(store,worker,cwd,{codex:resolve(store.dataRoot,'codex-rollouts'),claude:resolve(store.dataRoot,'claude-rollouts')},output)};
});
afterEach(()=>{delete LOCAL_BINDINGS.delivery;vi.restoreAllMocks();vi.unstubAllEnvs();cleanupFakes();});

type Fixture=Awaited<ReturnType<typeof freshFixture>>;
function stoppedSelectors(f:Fixture) {
    const job=f.job,grant=job.freshTarget!;
    const project=()=>scheduledWork({store:f.store,engine:f.engine,coordinator:f.f.coordinator,conversations:{}} as never,new Map([[f.store.project.id,f.store]]))
        .find(item=>item.work.kind==='delivery' && item.work.id===job.id);
    f.store.transaction(()=>{
        delete job.freshTarget;
        // An older reader ignores the grant field. Its delivery and stopped-card selectors see this same row.
        expect(job.status==='queued' || resumingDraft(job)).toBe(false);
        expect(project()?.eligibility.state).not.toBe('runnable');
        scheduleStoppedCards(f.store);
        expect(job.stoppedCard?.phase).toBe('commented');
        expect(f.store.state.coordination?.requests?.filter(r=>r.status==='queued')).toHaveLength(0);
        job.freshTarget=grant;
    });
    expect(freshTargetRunnable(job)).toBe(true);
    const row=project();
    expect(row?.eligibility.state,row?.eligibility.reason).toBe('runnable');
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination?.requests?.filter(r=>r.status==='queued')).toHaveLength(0);
}
async function reviewed(f:Fixture) {
    await f.admit(); await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('review');
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('publish');
}
async function cardRequest(f:Fixture) {
    scheduleStoppedCards(f.store);
    const request=f.store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card')!;
    const claim=f.store.claimWork({projectId:f.store.project.id,kind:'reconciliation',id:request.id},'fixture',request.action,'delivery')!;
    request.status='working';
    try {await withAssignment(claim,'delivery',()=>runStoppedCardRequest(f.delivery,request)); request.status='completed';}
    finally {f.store.finishClaim(claim.id,'completed');f.store.save();}
}

test('reserves the original job once, retains the commented card and completes its ordered publication and return',async()=>{
    const f=await freshFixture(),history=structuredClone(f.job.steps),old=structuredClone(f.job.repairRelease);
    expect(conflictRefreshesUsed(f.job)).toBe(0);
    await f.admit(); f.reopen(); stoppedSelectors(f);
    expect(conflictRefreshesUsed(f.job)).toBe(1);
    const receipt=await f.admit(); expect(receipt?.id).toBe(f.job.freshTarget?.id);
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('review');
    f.reopen();stoppedSelectors(f);await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('publish');
    f.reopen();stoppedSelectors(f);
    expect(f.live.model).toBe(2);
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('return-card');
    expect(f.live.push).toBe(1);expect(f.live.moves).toBe(0);
    f.reopen();await cardRequest(f);
    expect(f.job.freshTarget?.phase).toBe('finish-draft');expect(f.live.card).toBe('progress');
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('complete');
    expect(f.live.card).toBe('review');expect(f.live.moves).toBe(2);expect(f.job.stage).toBe('prepare-pr');
    expect(f.job.steps.slice(0,history.length)).toEqual(history);
    expect(f.job.repairRelease).toEqual(old);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['route','check','review head','card drift'])('holds %s after one ordinary admission',async fault=>{
    const f=await freshFixture();await f.admit();
    if(fault==='route')delete LOCAL_BINDINGS.delivery;
    if(fault==='check')f.live.omitLast=true;
    if(fault==='card drift')f.live.revision=new Date().toISOString();
    await f.run();
    if(fault==='review head'){f.live.reviewHead=f.input.retained;await f.run();}
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('held');
    expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
    if(fault==='route' || fault==='card drift')expect(f.live.model).toBe(0);
    expect(f.job.stoppedCard?.phase).toBe('commented');expect(conflictRefreshesUsed(f.job)).toBe(1);
    expect(stoppedWriterRun(f.store,f.job)).toBeUndefined();
});

test.each(['unchanged','owner','writer'])('reopens the original prepared Effect for first dispatch with %s authority',async drift=>{
    const f=await freshFixture();await reviewed(f);
    const id='harness:'+f.job.id+':push:'+f.job.head;
    let prepared:EffectIntent|undefined,checkpoint:TicketJob|undefined;
    f.live.before=()=>{
        const effect=f.store.getEffect(id);
        if(!prepared && effect?.status==='prepared'){
            prepared=structuredClone(effect); checkpoint=structuredClone(f.job); throw new Error('snapshot before first dispatch');
        }
    };
    await f.run(); expect(prepared?.id).toBe(id);expect(f.live.push).toBe(0);
    const jobs=f.store.state.coordination!.jobs!;
    jobs[jobs.findIndex(j=>j.id===f.job.id)]=checkpoint!;
    if(drift==='writer')prepared!.writer={...prepared!.writer,actor:'changed writer'} as never;
    f.store.putEffect(prepared!);f.store.save();f.reopen();
    f.live.before=()=>{};
    if(drift==='owner')f.live.owner='Other';
    await f.run();await f.run();
    const records=f.store.db.prepare('SELECT id,status FROM effects WHERE instr(id,?)=1').all(id);
    expect(records).toHaveLength(1);expect(records[0].id).toBe(id);
    expect(f.live.push).toBe(drift==='unchanged'?1:0);
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe(drift==='unchanged'?'return-card':'held');
});

test('retains a dispatched uncertain push and requires a mutation revision for an uncertain card return',async()=>{
    const f=await freshFixture();await reviewed(f);f.live.readback=false;
    await f.run();expect(f.live.push).toBe(1);expect(f.store.getEffect(f.job.freshTarget!.push!.id)?.status).toBe('uncertain');
    f.reopen();f.live.readback=true;await f.run();
    expect(f.live.push).toBe(1); expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('return-card');
    f.live.before=(p,args)=>{
        if(p==='gh' && args[1]==='graphql' && f.live.moves===1)throw new Error('cannot read returned revision');
    };
    await expect(cardRequest(f)).rejects.toThrow();
    const e=f.job.freshTarget!,id='harness:'+f.job.id+':stopped-card:'+e.card.id+':return';
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    f.live.before=()=>{};f.live.card='progress';f.live.revision='2099-01-01T00:00:00Z';
    await expect(cardRequest(f)).rejects.toThrow();
    expect(f.store.getEffect(id)?.status).toBe('uncertain');expect(f.live.moves).toBe(1);
    expect(f.job.stoppedCard?.phase).toBe('commented');expect(f.live.push).toBe(1);
});

test.each(['writer','lead'])('adopts the completed %s on its retired claim after reopen without a second launch',async role=>{
    const f=await freshFixture();await f.admit();
    if(role==='lead')await f.run();
    let snapshot:TicketJob|undefined;
    f.live.finished=()=>{snapshot=structuredClone(f.job);};
    await f.run();
    expect(snapshot).toBeDefined();
    f.store.state.coordination!.jobs![0]=snapshot!;
    f.store.save();f.reopen();const launches=f.live.model;
    delete LOCAL_BINDINGS.delivery;
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe(role==='writer'?'review':'publish');
    expect(f.live.model).toBe(launches);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test('the spent fresh writer cannot enter the ordinary restart or reset selectors after a dead run',async()=>{
    const f=await freshFixture();await f.admit();
    let snapshot:TicketJob|undefined;
    f.live.finished=()=>{snapshot=structuredClone(f.job);};
    await f.run();
    const fresh=f.store.state.workLog!.find(w=>w.claimId===snapshot!.freshTarget!.writerClaim)!;
    fresh.status='interrupted';delete fresh.executionStatus;
    f.store.state.coordination!.jobs![0]=snapshot!;
    f.store.save();f.reopen();
    expect(stoppedWriterRun(f.store,f.job)).toBeUndefined();
    await f.run();await f.run();
    expect(f.job.freshTarget?.phase).toBe('held');expect(f.live.model).toBe(1);
    expect(f.job.writerRestarts).toEqual(snapshot!.writerRestarts);
    expect(f.live.head).toBe(f.integrated);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test('a release change at the admission transaction records a durable hold with zero spend',async()=>{
    const f=await freshFixture(),stop=structuredClone(f.job.stop),detail=f.job.detail;
    let reads=0;
    await expect(f.admit(()=>++reads===1 ? f.serving : {status:'unknown',reason:'changed during preflight'})).rejects.toThrow(/release/);
    f.reopen();
    expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/release/);
    expect(f.job.stop).toEqual(stop);expect(f.job.detail).toBe(detail);
    expect(conflictRefreshesUsed(f.job)).toBe(0);expect(f.job.freshTarget).toBeUndefined();
});

test('runs the approach-selected independent validation on the integrated head before a publication claim',async()=>{
    const f=await freshFixture(true);await f.admit();await f.run();await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('validate');
    f.reopen();stoppedSelectors(f);await f.run();
    const e=f.job.freshTarget!;
    expect(e.phase,e.failure?.reason).toBe('publish');
    expect(f.job.steps[e.validation!.index]).toMatchObject({stage:'validate',result:{outcome:'passed',commit:f.integrated}});
    expect(f.live.model).toBe(2);expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
});

test('racing requests share one grant and a different target cannot replace it after reopen', async () => {
    const f = await freshFixture(), originalSteps = structuredClone(f.job.steps);
    const [first, second] = await Promise.all([f.admit(), f.admit()]);
    expect(first?.id).toBeTruthy();
    expect(second?.id).toBe(first?.id);
    f.reopen();
    const grant = structuredClone(f.job.freshTarget);
    await expect(admitFreshTarget(f.store, f.job.key, { ...f.input, target: '9'.repeat(40) },
        f.execute, () => f.serving, f.delivery.sessionBridge)).rejects.toThrow('different grant');
    expect(f.job.freshTarget).toEqual(grant);
    expect(f.job.steps).toEqual(originalSteps);
    expect(conflictRefreshesUsed(f.job)).toBe(1);
    expect(f.live.model).toBe(0);
    expect(f.live.push).toBe(0);
});

test.each(['overlapping job', 'competing session'] as const)('a matching assignee cannot clear a %s', async conflict => {
    const f = await freshFixture();
    if (conflict === 'competing session') f.f.live.owner = 'competing';
    else f.store.state.coordination!.jobs!.push({ ...structuredClone(f.job), key: 'GH-24', id: crypto.randomUUID() });
    await expect(f.admit()).rejects.toThrow();
    f.reopen();
    expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/competing|overlap|ownership/i);
    expect(f.job.freshTarget).toBeUndefined();
    expect(conflictRefreshesUsed(f.job)).toBe(0);
    expect(f.live.model).toBe(0);
    expect(f.live.push).toBe(0);
});

test.each(['target','owner','revision'])('holds a completed writer when %s changes before result acceptance',async drift=>{
    const f=await freshFixture(); await f.admit();
    f.live.finished=()=>{
        if(drift==='target')f.live.target='a'.repeat(40);
        if(drift==='owner')f.live.owner='ChangedOwner';
        if(drift==='revision')f.live.revision='2099-01-02T00:00:00Z';
    };
    await f.run();
    expect(f.job.freshTarget?.phase).toBe('held'); expect(f.job.freshTarget?.writer).toBeUndefined();
    expect(f.live.model).toBe(1); expect(f.live.head).toBe(f.integrated);
    expect(f.job.head).toBe(f.input.published); expect(f.live.push).toBe(0);
    expect(conflictRefreshesUsed(f.job)).toBe(1); expect(f.job.stoppedCard?.phase).toBe('commented');
});

test('a matching PR and branch head cannot substitute for the original native forward update',async()=>{
    const f=await freshFixture();await reviewed(f);
    f.live.source=f.integrated;
    await f.run();
    const episode=f.job.freshTarget!;
    expect(episode.phase).toBe('held');expect(episode.verifiedPush).toBeUndefined();
    expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
    expect(f.store.getEffect(episode.push!.id)).toBeFalsy();
});

test('an already verified push polls the lagging PR without entering another push preflight',async()=>{
    const f=await freshFixture();await reviewed(f);
    let checkpoint:TicketJob|undefined;
    const id='harness:'+f.job.id+':push:'+f.job.head;
    f.live.before=()=>{
        if (!checkpoint && f.store.getEffect(id)?.status==='verified') checkpoint=structuredClone(f.job);
    };
    await f.run();
    expect(checkpoint?.freshTarget?.phase).toBe('publish');
    f.store.state.coordination!.jobs![0]=checkpoint!; f.store.save(); f.reopen();
    f.live.before=()=>{}; f.live.prReadsBehind=2;
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('return-card');
    expect(f.live.push).toBe(1);expect(f.job.freshTarget?.verifiedPush).toBe(id);
});
