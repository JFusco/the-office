import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { scheduledWork, type OfficeEntry } from '../../../../../server/scheduling/scheduled-work';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { WikiOwnershipWait } from '../../../../../server/delivery/recovery/wiki-base/ownership';
import { cleanupFakes } from '../../support/fake-github';
import { fixture } from './fixture';

afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

async function returned() {
    const x = fixture(), {f,job,coordinator,admit,run} = x, {store,engine} = f;
    await admit();
    const requests = store.state.coordination!.requests!;
    await run(requests[0]);
    scheduleStoppedCards(store);
    await run(requests.find(r => r.action === 'reconcile-stopped-card')!);
    expect(job.stoppedCard?.phase).toBe('released');
    const entry = {store,engine,coordinator,conversations:{}} as OfficeEntry;
    const offer = () => scheduledWork(entry,new Map([[store.project.id,store]]),store.clock.now())
        .find(item => item.work.id === job.id)!;
    return {...x,offer};
}

test('an admitted continuation checks both owners at projection and claim, then releases on fresh inventory',async()=>{
    const {offer,visibility,job,coordinator} = await returned();
    const ready = offer();
    expect(ready.eligibility.state).toBe('runnable');
    expect(ready.claimEligible?.()).toBe(true);
    for (const change of [{complete:false},{fresh:false},{ownership:{status:'uncertain'}},{prOwnership:{status:'owned'}}]) {
        const saved = structuredClone(visibility);
        Object.assign(visibility,change);
        expect(offer().eligibility).toMatchObject({state:'waiting',owner:'Office'});
        expect(ready.claimEligible?.()).toBe(false);
        Object.assign(visibility,saved);
    }
    expect(offer().eligibility.state).toBe('runnable');
    expect(offer().claimEligible?.()).toBe(true);
    coordinator.sessionBridge = undefined;
    expect(offer().eligibility.state).toBe('waiting');
    delete job.baseRefreshResume!.wikiBase;
    expect(offer().eligibility.state).toBe('runnable');
});

test('a second inventory refresh that loses issue coverage holds the same card until the next clear claim',async()=>{
    const {f,job,visibility,offer} = await returned();
    const {delivery,store,engine} = f;
    const card = structuredClone(job.stoppedCard), resume = structuredClone(job.baseRefreshResume);
    const writer = vi.spyOn(engine.agents,'run').mockRejectedValue(new WikiOwnershipWait());
    const refresh = delivery.sessionBridge!.refresh;
    let reads = 0;
    delivery.sessionBridge!.refresh = async () => {
        if (++reads === 2) visibility.ownership.status='uncertain';
        return refresh();
    };
    await claimedDelivery(store,job,()=>delivery.step(job));
    scheduleStoppedCards(store);
    expect(writer).not.toHaveBeenCalled();
    expect(job).toMatchObject({status:'queued',stoppedCard:card,baseRefreshResume:resume});
    expect(job.stop).toBeUndefined();
    expect(offer().eligibility.state).toBe('waiting');
    visibility.ownership.status='clear';
    expect(offer().claimEligible?.()).toBe(true);
    await claimedDelivery(store,job,()=>delivery.step(job));
    expect(writer).toHaveBeenCalledTimes(1);
    // Once sent, even the same exception must stop the job, never replay the worker.
    expect(job.status).toBe('blocked');
});
