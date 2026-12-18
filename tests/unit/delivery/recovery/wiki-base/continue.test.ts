import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { digest } from '../../../../../server/store/readback-evidence';
import { continueWikiBase } from '../../../../../server/delivery/recovery/wiki-base/continue';
import { cleanupFakes } from '../../support/fake-github';
import { ownershipStop, NEW } from './fixture';

afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

async function stopped() {
    const x = await ownershipStop();
    const {f,job,request,stopEpisode} = x;
    const input = {request:request.id,episode:stopEpisode,stop:job.stop!.at,binding:digest(job.baseRefreshResume)};
    const resume = () => continueWikiBase(f.delivery,job.key,input,()=>false);
    return {...x,input,resume};
}

test('the same preserved writer can dispatch once after the ownership stop and verified return', async()=>{
    const {f,job,request,secondCardRequest,run,resume,input,git,selected} = await stopped();
    const {store,engine,delivery} = f;
    const original = structuredClone(request);
    const result = await resume();
    expect(result).toMatchObject({id:request.id,episode:input.episode});
    expect(job.status).toBe('queued');
    expect(await resume()).toEqual(result);
    expect(request).toEqual({...original,wikiOwnershipReturn:{...request.wikiOwnershipReturn,episode:input.episode}});
    expect(git.kept).toBe(selected.local);
    scheduleStoppedCards(store);
    await run(secondCardRequest);
    expect(job.stoppedCard?.phase,secondCardRequest.detail).toBe('released');
    const writer=vi.spyOn(engine.agents,'run').mockRejectedValue(Error('isolated dispatch'));
    await claimedDelivery(store,job,()=>delivery.step(job));
    expect(writer,job.detail).toHaveBeenCalledTimes(1);
    expect(job.baseRefreshResume?.wikiBase?.selection).toEqual(selected);
    expect(store.state.coordination!.requests!.filter(r=>r.wikiBase)).toHaveLength(1);
    expect(await resume()).toEqual(result);
    expect(job.status).toBe('blocked');
    input.episode=crypto.randomUUID();
    await expect(resume()).rejects.toThrow('already used');
});

test.each(['worker','target','checks','owner','claim','episode','dirty','preservation','uncertain','decision','other stop','during read'])(
    'refuses a changed %s before returning an ownership stop', async fault=>{
        const {f,job,request,checks,visibility,worker,input,resume,git,uncertainPush} = await stopped();
        const {store,state,delivery} = f;
        if(fault==='worker') store.state.workLog!.push({...worker,id:crypto.randomUUID()});
        if(fault==='target') state.targetTip=NEW;
        if(fault==='checks') writeFileSync(checks,'changed');
        if(fault==='owner') visibility.prOwnership.status='owned';
        if(fault==='claim') store.claimWork({projectId:store.project.id,kind:'delivery',id:job.id},'developer','update-base','delivery');
        if(fault==='episode') input.episode=crypto.randomUUID();
        if(fault==='dirty') state.local.dirty=true;
        if(fault==='preservation') git.kept=NEW;
        if(fault==='uncertain') uncertainPush();
        if(fault==='decision') request.wikiBase!.tree=NEW;
        if(fault==='other stop') job.detail='Unrelated hold';
        if(fault==='during read') {
            const refresh=delivery.sessionBridge!.refresh;
            delivery.sessionBridge!.refresh=async()=>{job.detail='another stop';return refresh();};
        }
        await expect(resume()).rejects.toThrow();
        expect(request.wikiOwnershipReturn).toBeUndefined();
        expect(job.status).toBe('blocked');
        expect(job.stoppedCard?.phase).toBe('commented');
    });

test('an intervening worker after the second return stops the actual dispatch',async()=>{
    const {f,job,resume,worker,run,secondCardRequest} = await stopped();
    const {store,engine,delivery} = f;
    await resume();
    scheduleStoppedCards(store);
    await run(secondCardRequest);
    expect(job.stoppedCard?.phase).toBe('released');
    store.state.workLog!.push({...worker,id:crypto.randomUUID()});
    const writer = vi.spyOn(engine.agents,'run').mockRejectedValue(Error('unexpected dispatch'));
    await claimedDelivery(store,job,()=>delivery.step(job));
    expect(job.detail).toContain('original writer must still be the last worker');
    expect(writer).not.toHaveBeenCalled();
});
