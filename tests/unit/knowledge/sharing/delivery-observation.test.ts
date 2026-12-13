import { expect, test } from 'vitest';
import { deliveryMethods, type RegisteredMethod } from '../../../../server/knowledge/sharing/methods';
import { observeDeliveryMethods, qualityDefinitions } from '../../../../server/knowledge/sharing/delivery-observation';
import { recordObservedAction } from '../../../../server/knowledge/outcomes/observed';
import { reconcileMethods } from '../../../../server/knowledge/sharing/reconcile';
import { digest } from '../../../../server/store/readback-evidence';
import { control, repair } from './fixture';

function checked(method:RegisteredMethod, id:number, content=id) {
    const f=repair(id), {store,record,run}=f;
    run.name='Quality';
    run.url=run.url.toUpperCase();
    run.comparison!.path='.github/workflows/quality.yml';
    const step=record.steps.at(-1)!;
    step.stage=method.purpose==='implement'?'implement':'validate';
    function observe(result:'confirmed'|'contradicted'|'unknown', attempt='original') {
        store.transaction(()=>recordObservedAction(store,method,{subject:{kind:'job',id:record.id},
            assignmentId:attempt,eventId:attempt,resultSha256:digest(step.result),inputSha256:digest([content,attempt]),
            delivery:{head:record.head,change:digest(content)},source:'local',reason:'checked',result}));
    }
    return {...f,observe,bind:(hash=[...qualityDefinitions][0])=>observeDeliveryMethods(store,async()=>hash)};
}

test.each(deliveryMethods)('requires independent retained support and withdraws lost support for $registered.family',async method=>{
    const office=control(),a=checked(method,11),b=checked(method,12),copy=checked(method,13,11);
    const stores=[a.store,b.store,copy.store];
    a.observe('unknown','incomplete');
    expect(await a.bind()).toBe(false);
    a.observe('confirmed'); a.observe('confirmed');
    expect(a.local.observedActions).toHaveLength(2);
    expect(await a.bind('unreviewed')).toBe(false);
    expect(await a.bind()).toBe(true);
    expect(await a.bind()).toBe(false);
    copy.observe('confirmed'); await copy.bind();
    expect(reconcileMethods(office,stores)).toBe(false);
    b.observe('confirmed');
    expect(reconcileMethods(office,stores)).toBe(false);
    await b.bind();
    expect(reconcileMethods(office,stores)).toBe(true);
    expect(office.knowledge().lessons[0]).toMatchObject({status:'active',checkedMethod:method.registered});
    b.observe('contradicted','new');
    expect(reconcileMethods(office,stores)).toBe(true);
    expect(office.knowledge().lessons[0].status).toBe('retired');
    expect(b.local.lessons[0].tier).toBe('hypothesis');
    const fresh=checked(method,14);
    fresh.observe('confirmed');
    await fresh.bind();
    stores.push(fresh.store);
    expect(reconcileMethods(office,stores)).toBe(true);
    expect(office.knowledge().lessons).toMatchObject([{status:'active',revision:3}]);
    office.updateKnowledge(k=>{
        Object.assign(k.lessons[0],{retiredBy:'human',status:'retired'});
        return true;
    });
    expect(reconcileMethods(office,stores)).toBe(false);
    expect(office.knowledge().lessons[0].status).toBe('retired');
});
