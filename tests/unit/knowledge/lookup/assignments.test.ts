import { test,expect,vi } from 'vitest';
import { mkdirSync,readFileSync,appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { AssignmentLookups } from '../../../../server/knowledge/lookup/assignments';
import { decodeLookupJournal } from '../../../../server/knowledge/lookup/receipts';
import { checkedProjectKey } from '../../../../server/knowledge/lesson-for-project';
import { officeSearch } from '../../../../server/knowledge/retrieval';
const readLookupJournal=(dir:string,summary:Parameters<typeof decodeLookupJournal>[1])=>decodeLookupJournal(readFileSync(resolve(dir,'lookups.jsonl'),'utf8'),summary);
import { digest } from '../../../../server/knowledge/digest';
import type { WorkTime } from '../../../../src/shared';
import { knowledgeStore,learningLesson } from '../knowledge-fixture';
function fixture(service=new AssignmentLookups()) {
    const f=knowledgeStore('brain','2026-11-06T23:00:00Z'),id=randomUUID(),dir=resolve(f.store.dataRoot,'sessions',id);mkdirSync(dir,{recursive:true});
    const text='schema receipts must retain their version';f.store.state.knowledge!.enabled=true;f.store.state.knowledge!.lessons.push(learningLesson('schema',{statement:text}));
    f.store.state.workLog!.push({id,status:'running'} as WorkTime);
    let live=true,snapshots=0;const pins:string[]=[];
    const context={stores:new Map([['brain',f.store]]),brain:{snapshot:async()=>{snapshots++;return 'b'.repeat(40);},search:async(pin:string)=>{pins.push(pin);return [];},read:async()=>({text:'',contentSha256:''})}};
    const input={id,context,store:f.store,dir,stage:'implement',snapshot:'a'.repeat(40),active:()=>live};
    const issue=(snapshot:string|null=input.snapshot,stage=input.stage)=>service.issue({...input,snapshot,stage});
    const request=(instructions:string,q='schema',extra='')=>{const token=/X-Office-Knowledge: ([\w-]+)/.exec(instructions)![1],url=new URL(`http://localhost/api/knowledge/lookup?assignment=${id}&q=${encodeURIComponent(q)}${extra}`);return {url,req:new Request(url,{headers:{'X-Office-Knowledge':token}})};};
    const call=(instructions:string,q='schema',extra='')=>{const {req,url}=request(instructions,q,extra);return service.route(req,url);};
    return {...f,id,dir,text,context,input,issue,service,call,request,pins,snapshots:()=>snapshots,expire:()=>{live=false;}};
}
test('pins technical reads, ignores caller project and records exact bounded bytes before serving',async()=>{const f=fixture();try{const cap=f.issue(),r=await f.call(cap.instructions,'schema','&project=cec'),body=await r.json();expect(r.status).toBe(200);expect(body.text).toContain(f.text);expect(body.text.length).toBeLessThanOrEqual(3000);expect(body.selected.length).toBeLessThanOrEqual(8);expect(Buffer.byteLength(JSON.stringify(body))).toBeLessThanOrEqual(16384);expect(body.textSha256).toBe(digest(body.text));expect(f.pins).toEqual(['a'.repeat(40)]);expect(f.snapshots()).toBe(0);expect(r.headers.get('cache-control')).toContain('no-store');const summary=f.store.state.knowledge!.lookups![0];expect(readLookupJournal(f.dir,summary)[0]).toEqual({query:'schema',response:body});expect(JSON.stringify(summary)).not.toContain(f.text);cap.close();expect(summary.endedAt).toBeUndefined();expect(f.store.state.knowledge!.lookups![0].endedAt).toBeTruthy();expect((await f.call(cap.instructions)).status).toBe(404);}finally{f.close();}});
test('rejects wrong capabilities, attempt changes and restart; caps concurrent queries at twenty',async()=>{const f=fixture();try{const cap=f.issue(),{req,url}=f.request(cap.instructions);expect((await new AssignmentLookups().route(req,url)).status).toBe(404);expect((await f.service.route(new Request(url,{headers:{'X-Office-Knowledge':'wrong'}}),url)).status).toBe(404);url.searchParams.set('assignment',randomUUID());expect((await f.service.route(req,url)).status).toBe(404);expect((await f.call(cap.instructions,'x'.repeat(1001))).status).toBe(400);const results=await Promise.all(Array.from({length:21},()=>f.call(cap.instructions)));expect(results.filter(r=>r.status===200)).toHaveLength(20);expect(results.filter(r=>r.status===429)).toHaveLength(1);expect(f.store.state.knowledge!.lookups![0].count).toBe(20);cap.close();}finally{f.close();}});
test('an unavailable initial snapshot never repins during lookup; current project evidence still works',async()=>{const f=fixture();try{const cap=f.issue(null),r=await (await f.call(cap.instructions)).json();expect(r.text).toContain(f.text);expect(r.snapshot).toBeNull();expect(r.technicalStatus).toBe('unavailable');expect(f.snapshots()).toBe(0);expect(f.pins).toEqual([]);cap.close();}finally{f.close();}});
test('expired attempts and lost claims return no excerpts, including an in-flight response',async()=>{const f=fixture();try{const cap=f.issue();f.context.brain.search=async()=>{f.expire();return [];};expect((await f.call(cap.instructions)).status).toBe(404);expect(readFileSync(resolve(f.dir,'lookups.jsonl'),'utf8')).toBe('');cap.close();}finally{f.close();}});
test('failed receipt persistence returns no unrecorded evidence and invalidates the capability',async()=>{const f=fixture(new AssignmentLookups(()=>({append(){throw Error('disk unavailable');},finish(){}})));try{const cap=f.issue(),r=await f.call(cap.instructions);expect(r.status).toBe(503);expect(await r.text()).not.toContain(f.text);expect((await f.call(cap.instructions)).status).toBe(404);cap.close();}finally{f.close();}});
test('historical receipt hashes detect tampering without rewriting the original exposure',async()=>{const f=fixture();try{const cap=f.issue();await f.call(cap.instructions);cap.close();const summary=f.store.state.knowledge!.lookups![0];expect(readLookupJournal(f.dir,summary)).toHaveLength(1);appendFileSync(resolve(f.dir,'lookups.jsonl'),'{}\n');expect(()=>readLookupJournal(f.dir,summary)).toThrow('unavailable');}finally{f.close();}});

test('a store persistence failure cannot count the unserved response as retrieved',async()=>{const f=fixture();const save=vi.spyOn(f.store,'save');try{const cap=f.issue();save.mockImplementationOnce(()=>{throw Error('Synthetic metadata persistence failure');});const response=await f.call(cap.instructions);expect(response.status).toBe(503);expect(await response.text()).not.toContain(f.text);expect(f.store.state.knowledge!.lookups||[]).toEqual([]);save.mockRestore();cap.close();const summary=f.store.state.knowledge!.lookups![0];expect(summary).toMatchObject({count:0,records:[],recordingUnavailable:true});expect(readFileSync(resolve(f.dir,'lookups.jsonl'),'utf8')).toContain(f.text);expect((await f.call(cap.instructions)).status).toBe(404);}finally{save.mockRestore();f.close();}});

test.each([
    ['github-publish', 'equivalent', false],
    ['github-implement', 'equivalent', true],
    ['github-implement', 'replacement', false],
] as const)('checked lookup at %s in a %s repository', async (stage, repository, eligible) => {
    const f = fixture();
    try {
        const checked = learningLesson('checked', { statement: 'Use checked schema guidance', checkedStage: 'github-implement',
            checkedProject: checkedProjectKey(f.store.project) });
        f.store.state.knowledge!.lessons.push(checked);
        f.store.project = { ...f.store.project, repository: repository === 'replacement'
            ? 'sample/replacement' : `  ${f.store.project.repository.toUpperCase()}.git  ` };
        expect(officeSearch(f.context, f.store.project.id, 'schema', 1)).toHaveLength(1);
        const cap = f.issue(null, stage);
        const response = await f.call(cap.instructions, 'schema', '&stage=github-implement');
        expect(response.status).toBe(200);
        const body = await response.json();
        expect(body.text).toContain(f.text);
        expect(body.selected.some((row: { reference: { lesson?: { id: string } } }) => row.reference.lesson?.id === checked.id))
            .toBe(eligible);
        cap.close();
    } finally { f.close(); }
});
