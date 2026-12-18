import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { verifyOwnershipCard } from '../../../../../server/delivery/recovery/wiki-base/ownership-card';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { digest } from '../../../../../server/store/readback-evidence';
import { cleanupFakes } from '../../support/fake-github';
import { ownershipStop } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function stopped() {
    const x = await ownershipStop();
    const { f: { store }, job, run, request, secondCardRequest, stopEpisode, selected } = x;
    const verify = (returned = false) => verifyOwnershipCard(store,job,selected.episode,stopEpisode,returned);
    const resume = async () => {
        request.wikiOwnershipReturn = {episode:stopEpisode,stop:job.stop!.at,at:store.clock.now().toISOString(),binding:digest(job.baseRefreshResume)};
        job.status = 'queued';
        scheduleStoppedCards(store);
        await run(secondCardRequest);
        expect(job.stoppedCard?.phase,secondCardRequest.detail).toBe('released');
    };
    return {...x, store, verify, resume, current:'harness:'+job.id+':stopped-card:'+stopEpisode+':'};
}

test('verifies the original block and return, then the new block and return under the next writer claim', async () => {
    const { store, job, verify, resume } = await stopped();
    verify();
    expect(() => verify(true)).toThrow();
    await resume();
    expect(() => verify()).toThrow();
    await claimedDelivery(store,job,async () => verify(true));
});

test.each(['wrong item','another field','old return','unverified block','human move','wrong stop','missing claim','wrong claim','wrong indexed job'])(
    'refuses a changed history before continuation: %s',async fault => {
        const {store, verify, stem, current, job, request} = await stopped();
        verify();
        const first = store.getEffect(stem+'return')!, block = store.getEffect(current+'block')!;
        if (fault==='wrong item') store.putEffect({...first,receipt:{...first.receipt as object,item:'other'}});
        if (fault==='another field') store.putEffect({...first,payload:{...first.payload as object,field:'other'}});
        if (fault==='old return') store.putEffect({...first,dispatchedAt:new Date(Date.parse(request.requestedAt)-1000).toISOString()});
        if (fault==='unverified block') store.putEffect({...block,status:'uncertain'});
        if (fault==='human move') job.stoppedCard!.humanMoved=true;
        if (fault==='wrong stop') job.stoppedCard!.stop='[]';
        if (fault==='missing claim') store.db.prepare("DELETE FROM work_claims WHERE json_extract(body,'$.work.id')=?").run(request.id);
        if (fault==='wrong claim') store.db.prepare("UPDATE work_claims SET status='interrupted' WHERE json_extract(body,'$.work.id')=?").run(job.id);
        if (fault==='wrong indexed job') store.db.prepare("UPDATE effects SET work_key='unrelated' WHERE id=?").run(stem+'block');
        expect(() => verify()).toThrow();
    });

test('rejects a stale return decision and a second return with the wrong lane', async () => {
    const {store, verify, resume, request, current} = await stopped();
    await resume();
    verify(true);
    const decision = request.wikiOwnershipReturn!, at = decision.at;
    decision.at = request.requestedAt;
    expect(() => verify(true)).toThrow('second return');
    decision.at = at;
    const move = store.getEffect(current+'return')!;
    store.putEffect({...move,receipt:{...move.receipt as object,option:'wrong'}});
    expect(() => verify(true)).toThrow('original lane receipt');
});
