import { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { scheduledWork, type OfficeEntry } from '../../../../server/scheduling/scheduled-work';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { QuotaRouting, quotaRoute } from '../../../../server/workers/quota/routing';
import { ClaudeStream } from '../../../../server/workers/claude';
import { cleanupFakes, fakeGitHub } from '../../delivery/support/fake-github';
import type { WorkTime } from '../../../../src/shared';

afterEach(() => { delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks(); cleanupFakes(); });
test('the scheduler projects the account deadline before dispatch and releases other accounts, expired holds and active bindings',async() => {
    const f = fakeGitHub(44), job = f.candidate({stage:'implement',status:'queued',head:''});
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,i) => ({...original(p,i),handsOff:true}));
    const db=new DatabaseSync(':memory:');
    try {
        const observations=new QuotaObservations(db), now=new Date('2026-11-30T10:00:00Z');
        const event = {worker:crypto.randomUUID(),account:'a'.repeat(64),project:'origin',replaySafe:true,at:now.toISOString(),
            until:'2026-11-30T11:00:00.000Z',window:'seven_day' as const,basis:'provider' as const};
        observations.record(event);
        const shorter={...event,worker:crypto.randomUUID(),until:'2026-11-30T10:05:00.000Z'};
        observations.record(shorter); expect(observations.active(event.account,now)).toEqual(event);
        let account=event.account,calls=0;
        const routing=new QuotaRouting(observations,async()=>{calls++;return {key:account,projects:'/fixture'};});
        await Promise.all([routing.refresh(async()=>'','',now),routing.refresh(async()=>'','',now)]);
        expect(calls).toBe(1);expect(routing.wait(f.store,job,now)).toMatchObject({state:'waiting'});
        f.engine.agents.quota = routing;
        vi.spyOn(f.store.clock,'now').mockReturnValue(now);
        const entry = {store:f.store,engine:f.engine,conversations:{}} as OfficeEntry;
        const offer = () => scheduledWork(entry,new Map([[f.store.project.id,f.store]]),now,'delivery').find(item=>item.work.id===job.id)!;
        job.stage='draft';
        expect(routing.wait(f.store,job,now)).toBeUndefined();
        expect(offer().claimEligible?.()).toBe(true);
        vi.mocked(policy.projectPolicy).mockImplementation((p,i) => ({...original(p,i),handsOff:false}));
        expect(offer().eligibility.state).toBe('waiting');
        expect(offer().claimEligible?.()).toBe(false);
        vi.mocked(policy.projectPolicy).mockImplementation((p,i) => ({...original(p,i),handsOff:true}));
        job.stage='implement';
        const setting={role:'developer',provider:'codex',stage:'implement',model:'gpt-6-astra',effort:'high'} as const;
        LOCAL_BINDINGS.delivery={quotaRoutes:[setting]};
        expect(routing.wait(f.store,job,now)).toBeUndefined();
        job.accountQuotaWait={worker:event.worker,stage:'implement',until:event.until,detail:'inventory unavailable',unavailable:true};
        expect(routing.wait(f.store,job,now)).toMatchObject({state:'waiting',reason:'inventory unavailable'});
        account='b'.repeat(64);
        await routing.account(async()=>'','',now); expect(routing.wait(f.store,job,now)).toBeUndefined();
        account=event.account;
        await routing.account(async()=>'','',now); expect(routing.wait(f.store,job,new Date(event.until))).toBeUndefined();
        // An old dispatched failure must have its own qualified, budgeted reconciliation before a new writer is offered.
        const prior={id:crypto.randomUUID(),requestId:job.id,stage:'github-implement',status:'failed'} as WorkTime;
        f.store.state.workLog=[prior];
        expect(quotaRoute(f.store,job.id,event)).toBeUndefined();
        prior.quotaRefusal={...event,worker:prior.id,project:f.store.project.id};
        job.writerRestarts=[{stage:'implement',workId:prior.id,accepted:job.candidateBase!,ref:'',abandoned:job.candidateBase!,at:event.at}];
        expect(quotaRoute(f.store,job.id,event)).toMatchObject({job:job.id,kind:'quota',model:setting.model});
    } finally {db.close();}
});
test('only a single terminal result from the expected provider stream qualifies',() => {
    const result={type:'result',session_id:'expected'};
    const stream=new ClaudeStream();stream.consume(result);expect(stream.quotaTerminal('expected')).toEqual(result);
    stream.consume(result);expect(stream.quotaTerminal('expected')).toBeNull();
    const mixed=new ClaudeStream();mixed.consume({type:'system',session_id:'other'});mixed.consume(result);expect(mixed.quotaTerminal('expected')).toBeNull();
    const malformed=new ClaudeStream();malformed.rejectQuotaStream();malformed.consume(result);expect(malformed.quotaTerminal('expected')).toBeNull();
});

test('a wiki continuation waits out the quota hold even with a configured base update fallback', async () => {
    const f = fakeGitHub(), job = f.candidate({stage:'update-base',status:'queued',pr:42});
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,i) => ({...original(p,i),handsOff:true}));
    LOCAL_BINDINGS.delivery={quotaRoutes:[{stage:'update-base',role:'developer',provider:'codex',model:'gpt-6-astra',effort:'high'}]};
    const db = new DatabaseSync(':memory:');
    try {
        const observations = new QuotaObservations(db), now = new Date('2026-11-30T10:00:00Z');
        const hold = {worker:crypto.randomUUID(),account:'a'.repeat(64),project:'origin',replaySafe:true,at:now.toISOString(),
            until:'2026-11-30T11:00:00.000Z',window:'seven_day' as const,basis:'provider' as const};
        observations.record(hold);
        const routing = new QuotaRouting(observations,async()=>({key:hold.account,projects:'/fixture'}));
        await routing.account(async()=>'','',now);
        const local='c'.repeat(40);
        job.baseRefreshResume={localHead:local,publishedHead:job.head,requestId:crypto.randomUUID()};
        expect(quotaRoute(f.store,job.id,hold)).toMatchObject({stage:'update-base'});
        expect(routing.wait(f.store,job,now)).toBeUndefined();
        job.baseRefreshResume.wikiBase={tree:'e'.repeat(40),originalChecks:'f'.repeat(64),binding:'1'.repeat(64),
            selection:{job:job.id,worker:crypto.randomUUID(),local,published:job.head,target:'d'.repeat(40),
                episode:crypto.randomUUID(),graphBlob:'2'.repeat(40)}};
        expect(quotaRoute(f.store,job.id,hold)).toBeUndefined();
        expect(routing.wait(f.store,job,now)).toMatchObject({state:'waiting',writerQuotaWait:true});
        expect(routing.wait(f.store,job,new Date(hold.until))).toBeUndefined();
    } finally { db.close(); }
});
