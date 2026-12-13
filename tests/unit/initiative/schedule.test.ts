import {it,expect,vi} from 'vitest';
import {fixture,answer,read} from './fixture';
import {scheduleInitiative} from '../../../server/initiative/schedule';
import {activeMeeting} from '../../../server/initiative/view';
import {save} from '../../../server/initiative/records';
import {officeCapacity} from '../../../server/office/projects';
import {Scheduler} from '../../../server/scheduling/scheduler';
import type { Offices } from '../../../server/scheduling/offices';
import {currentAssignment} from '../../../server/workers/assignment-context';
import {assertWorkerLane} from '../../../server/workers/worker-lanes';
import {codexDiscussionArguments} from '../../../server/workers/codex';
import {claudeDiscussionArguments} from '../../../server/workers/claude';

function office() {
    const f=fixture();
    const runtime={run:vi.fn(async()=>answer({invite:['qa']}))};
    const scheduler=new Scheduler(officeCapacity(2),f.store.clock);
    const engine={agents:runtime,ctoAgents:runtime,itAgents:runtime,knowledgeAgents:runtime};
    const instance={control:{db:f.db},fenced:()=>false,entries:new Map([['brain',{store:f.store,engine}]]),
        scheduler,knowledgeScheduler:new Scheduler(officeCapacity(),f.store.clock,'knowledge'),
        ctoScheduler:new Scheduler(officeCapacity(),f.store.clock,'cto'),
        itScheduler:new Scheduler(officeCapacity(),f.store.clock,'it')} as unknown as Offices;
    return {...f,runtime,instance,engine,pump:(occupied=false)=>scheduleInitiative(instance,occupied,read)};
}
it('lets real claims schedule one turn, persists before dispatch and discards output after an interruption',async()=>{
    const f=office();
    await f.pump();
    f.change({action:'mode',mode:'propose'});
    await f.pump(true);
    expect(f.runtime.run).not.toHaveBeenCalled();
    await Promise.all([f.pump(),f.pump()]);
    expect(f.runtime.run).toHaveBeenCalledTimes(1);
    expect(f.control().used).toEqual({investigations:1,meetings:1,turns:1});
    const q=f.team().inquiries[0];
    expect(q.phase).toBe('prepare');
    f.advance(3600000);
    let observed;
    f.runtime.run.mockImplementationOnce(async()=>{
        observed=activeMeeting(f.store);
        const a=currentAssignment()!;
        assertWorkerLane('qa','employee-meeting',true,a);
        f.change({action:'meeting',operation:'join',text:'Check the main guide.',id:q.id});
        return answer({text:'obsolete response'});
    });
    await f.pump();
    expect(observed).toMatchObject({speaker:'qa',id:q.id,at:f.now()});
    expect(activeMeeting(f.store)).toBeUndefined();
    expect(f.team().inquiries[0].posts.map(p=>p.author)).toEqual([q.owner,'owner']);
    const team=f.team();
    team.active={claim:'lost',role:'qa',id:q.id,at:f.now()};
    save(f.store.db,team);
    await f.pump();
    expect(f.control().used.turns).toBe(3);
    expect(f.team().inquiries[0].phase).toBe('discuss');
    f.change({action:'meeting',operation:'end',text:'Waiting on evidence.',id:q.id});
    expect(f.team().inquiries[0].state).toBe('deferred');
});
it('charges failed attempts, respects pauses, backs off, and rolls budgets at Eastern midnight',async()=>{
    const f=office();
    f.change({action:'mode',mode:'propose'});
    f.runtime.run.mockRejectedValue(Error('Provider unavailable'));
    for(let i=0;i<3;i++) {
        await f.pump();await f.pump();
        expect(f.control().used.turns).toBe(i+1);
        f.advance(3600000);
    }
    const q=f.team().inquiries[0];
    expect(q.phase).toBe('done');
    f.change({action:'meeting',operation:'resolve',text:'Provider recovered',id:q.id});
    f.change({action:'controls',revision:f.control().revision,paused:true,limits:f.control().limits});
    await f.pump();
    expect(f.runtime.run).toHaveBeenCalledTimes(3);
    f.advance(86400000);
    expect(f.control().used.turns).toBe(0);
    expect(f.control().paused).toBe(true);
});
it('rejects unclaimed meetings and keeps tools disabled for both adapters',()=>{
    expect(()=>assertWorkerLane('analyst','employee-meeting',true)).toThrow();
    const args=claudeDiscussionArguments({},'review');
    expect(args[args.indexOf('--tools')+1]).toBe('');
    const cmd=codexDiscussionArguments('schema','isolated',{model:'test',effort:'high'});
    expect(cmd).toEqual(expect.arrayContaining(['--ignore-user-config','read-only','features.shell_tool=false','web_search="disabled"']));
});

it('withdraws support across repositories after retirement even with initiative off',async()=>{
    const f=office(),other=fixture();
    const team=f.team();
    team.memories=[{id:'one',owner:'qa',assignment:'work-1',at:f.now(),source:'report',text:'Verified',topic:'Accessibility',status:'verified',notes:[],context:'dialog'}];
    save(f.store.db,team);
    const second=other.team();
    other.store.project={...other.store.project,repository:'example/another'};
    second.repository=other.store.project.repository;
    second.memories=[2,3].map(i=>({...team.memories[0],id:String(i),assignment:'work-'+i}));
    save(other.store.db,second);
    const instance={control:{db:f.db},fenced:()=>false,entries:new Map([['a',{store:f.store}],['b',{store:other.store}]])} as unknown as Offices;
    await scheduleInitiative(instance,false,read);
    expect(f.control().specialties).toHaveLength(1);
    f.change({action:'memory',operation:'retire',text:'No longer valid',id:'one'});
    expect(f.control().specialties).toHaveLength(0);
    await scheduleInitiative(instance,false,read);
    expect(f.control().specialties).toHaveLength(0);
    expect(f.runtime.run).not.toHaveBeenCalled();
});

it('skips a mismatched team while a healthy project can still investigate',async()=>{
    const f=office(),bad=fixture();
    save(bad.store.db,bad.team());
    bad.store.db.exec("UPDATE employee_initiative SET body='{\"version\":2}'");
    f.instance.entries.set('unavailable',{store:bad.store,engine:f.engine} as never);
    f.change({action:'mode',mode:'propose'});
    await f.pump();
    expect(f.runtime.run).toHaveBeenCalledOnce();
    expect(f.team().inquiries).toHaveLength(1);
    expect(()=>bad.team()).toThrow(/version/);
});
it('withdraws unsupported imported proof even with initiative off and no new worker',async()=>{
    const f=office(),other=fixture(),team=f.team(),second=other.team();
    other.store.project={...other.store.project,repository:'sample/other'};
    second.repository=other.store.project.repository;
    team.memories=[{id:'one',owner:'qa',assignment:'work-1',at:f.now(),source:'report',text:'Verified',topic:'Accessibility',status:'verified',notes:[],context:'dialog'}];
    second.memories=[2,3].map(i=>({...team.memories[0],id:String(i),assignment:'work-'+i}));
    save(f.store.db,team);save(other.store.db,second);
    f.instance.entries.set('other',{store:other.store,engine:f.engine} as never);
    await f.pump();
    expect(f.control().specialties).toHaveLength(1);
    team.imported=true;save(f.store.db,team);
    f.store.state.knowledge!.observedActions=[{id:'obs',assignmentId:'work-1',result:'contradicted'} as never];
    f.advance(60001);
    await f.pump();
    expect(f.team().memories[0].status).toBe('contradicted');
    expect(f.control().specialties).toEqual([]);
    expect(f.runtime.run).not.toHaveBeenCalled();
});
