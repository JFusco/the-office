import {it,expect} from 'vitest';
import {fixture} from './fixture';
import {job,result} from '../knowledge/knowledge-fixture';
import {initiativeRoute} from '../../../server/initiative/routes';
import {save} from '../../../server/initiative/records';
import {recall,specialties,experiencePreview} from '../../../server/initiative/experience';
import {addTeam} from '../../../server/initiative/map';
import {focusedPage} from '../../../server/knowledge/map/focused-page';
import type {KnowledgeMap} from '../../../src/contracts/knowledge-views';

it('leaves legacy stores untouched during preview and refuses unproved passes and stale commands',async()=>{
    const f=fixture();
    f.store.state.coordination!.jobs!.push(job({steps:[{stage:'implement',result:result('implement')}] as never}));
    const get=(project:string)=>{
        const url=new URL('http://localhost/api/knowledge/team?preview=1&project='+project);
        return initiativeRoute(new Request(url),url,f.store);
    };
    expect((await get('other')).status).toBe(400);
    expect((await (await get('brain')).json()).preview).toMatchObject({eligible:0,skipped:1});
    expect(f.store.db.prepare("SELECT 1 FROM sqlite_master WHERE name='employee_initiative'").get()).toBeUndefined();
    const stale=f.team();
    f.change({action:'import'});
    expect(()=>save(f.store.db,stale)).toThrow();
    expect(()=>f.change({action:'mode',mode:'limited'})).toThrow();
    expect(()=>f.change({action:'mode',mode:'propose',revision:0})).toThrow();
    expect(experiencePreview(f.store,f.team()).preview.eligible).toBe(0);
});
it('separates verified development from observations, private recollections, corrections and retirement',()=>{
    const f=fixture(), team=f.team();
    const memory={id:'m',assignment:'work',topic:'Accessibility',owner:'qa' as const,context:'dialog',
        text:'Private keyboard walkthrough',status:'verified' as const,at:f.now(),notes:[],source:'report'};
    team.memories=[memory];
    save(f.store.db,team);
    expect(recall(f.store,'qa','keyboard')).toBe('');
    f.change({action:'mode',mode:'propose'});
    expect(recall(f.store,'qa','keyboard')).toContain('Private');
    expect(recall(f.store,'lead','keyboard')).toBe('');
    const other={...team,repository:'second',memories:[1,2,3,4].map(i=>({...memory,assignment:'other'+i}))};
    expect(specialties([team],true)).toEqual([]);
    expect(specialties([team,other],true)).toEqual([{owner:'qa',topic:'Accessibility',count:5,level:'Established'}]);
    f.change({action:'memory',id:'m',text:'Revised keyboard walkthrough',operation:'correct'});
    expect(specialties([f.team()])).toEqual([]);
    expect(recall(f.store,'qa','keyboard')).toBe('');
    expect(recall(f.store,'qa','keyboard',true)).toContain('Revised');
    f.change({action:'memory',id:'m',text:'Obsolete',operation:'retire'});
    expect(recall(f.store,'qa','keyboard')).toBe('');
    f.change({action:'import'});
    expect(f.team().memories[0].status).toBe('retired');
});
it('keeps dense project memories reachable by page, with no dangling links or global text',()=>{
    const f=fixture(),team=f.team();
    team.memories=Array.from({length:700},(_,i)=>({id:String(i),context:'x',text:'private '+i,source:'report',notes:[],
        topic:'Accessibility',owner:'qa',at:f.now(),status:'observation'}));
    save(f.store.db,team);
    const map:KnowledgeMap={nodes:[],edges:[],truncated:false};
    addTeam(map,f.store,true);
    expect(JSON.stringify(map)).not.toContain('private');
    map.nodes=[];map.edges=[];
    addTeam(map,f.store,false);
    const page=focusedPage(map,'employee:qa',680);
    expect(page.connections).toBeGreaterThan(700);
    expect(page.edges.some(e=>e.target==='memory:0')).toBe(true);
    expect(page.nodes.length).toBeLessThanOrEqual(500);
    expect(Buffer.byteLength(JSON.stringify(page))).toBeLessThan(512*1024);
    const ids=new Set(page.nodes.map(n=>n.id));
    expect(page.edges.every(e=>ids.has(e.source)&&ids.has(e.target))).toBe(true);
});

import {activeMeeting,initiativeFacts} from '../../../server/initiative/view';
import {committedKnowledgeMap} from '../../../server/knowledge/map/committed-map';
import {learningLesson} from '../knowledge/knowledge-fixture';
it('isolates a record version mismatch from ordinary employee work but refuses commands',()=>{
    const f=fixture();
    save(f.store.db,f.team());
    f.store.db.exec("UPDATE employee_initiative SET body='{\u0022version\u0022:2}'");
    expect(activeMeeting(f.store)).toBeUndefined();
    expect(initiativeFacts(f.store)).toBeUndefined();
    expect(recall(f.store,'qa','keyboard')).toBe('');
    const map:KnowledgeMap={nodes:[],edges:[],truncated:false};
    addTeam(map,f.store,false);
    expect(map.nodes).toEqual([]);
    expect(()=>f.change({action:'import'})).toThrow(/version/);
});
it('retains recent work, notes and meetings with years of activity and can follow an old assignment',async()=>{
    const f=fixture(),team=f.team(),k=f.store.state.knowledge!;
    team.inquiries.push({id:'one',question:'A sample question',at:f.now(),updated:f.now(),exploration:true,owner:'lead',
        participants:['lead','qa'],state:'open',phase:'discuss',posts:[],changes:[],meetingAt:f.now()});
    save(f.store.db,team);
    k.lessons=Array.from({length:50},(_,i)=>learningLesson('L'+i));
    k.exposures=Array.from({length:2000},(_,i)=>({id:'e'+i,stage:'review',dispatchedAt:f.now(),selected:[],eligible:[],omitted:[]} as never));
    const context={stores:new Map([['brain',f.store]]),brain:{snapshot:async()=>'x',graph:async()=>({snapshot:'x',edges:[],nodes:
        Array.from({length:600},(_,i)=>({id:'note'+i,title:'Note '+i,kind:'curated-note'}))})}} as never;
    const map=await committedKnowledgeMap(context,'brain');
    expect(map.truncated).toBe(true);
    expect(map.nodes.map(n=>n.id)).toEqual(expect.arrayContaining(['assignment:e1999','meeting:one','employee:qa','technical:note0']));
    expect(map.nodes.filter(n=>n.kind==='assignment').length).toBeLessThanOrEqual(100);
    const old=await committedKnowledgeMap(context,'brain',false,'assignment:e1');
    expect(old.nodes.some(n=>n.id==='assignment:e1')).toBe(true);
    const note=await committedKnowledgeMap(context,'brain',false,'technical:note599');
    expect(note.nodes.some(n=>n.id==='technical:note599')).toBe(true);
});
