import { afterEach,expect,test } from 'vitest';
import { mkdtempSync,realpathSync,rmSync,copyFileSync,symlinkSync,readFileSync,statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import type { WorkTime } from '../../../../src/shared';
import { digest } from '../../../../server/store/readback-evidence';
import { WriterAttribution } from '../../../../server/telemetry/writer-attribution';
import { attributedThread } from '../../../../server/telemetry/attributed-thread';
import { strictCodexFamily } from '../../../../server/telemetry/strict-codex-family';
import { codexAccounting } from '../../../../server/telemetry/run-accounting';
import { records, writeThread } from './records';
const cleanup:string[]=[];
afterEach(()=>{for(const dir of cleanup.splice(0))rmSync(dir,{recursive:true,force:true});});
const at='2026-11-30T18:00:00Z';
async function fixture() {
    const home=realpathSync(mkdtempSync(resolve(tmpdir(),'office-930-native-')));cleanup.push(home);
    const session=crypto.randomUUID(),guardian=crypto.randomUUID(),root=writeThread(home,at,session,null),child=writeThread(home,at,guardian,session);
    const accounting=await codexAccounting(home,session,at,at);
    const worker={id:'worker',claimId:'claim',provider:'codex',status:'completed',startedAt:at,sessionId:session,
        requestedModel:'gpt-6-astra',requestedEffort:'high',accounting} as WorkTime;
    const seal={worker:worker.id,claim:worker.claimId!,session,guardian,rootSha256:accounting.sourceSha256!,
        guardianSha256:createHash('sha256').update(readFileSync(child)).digest('hex'),usage:digest(accounting.usage),cost:digest(accounting.cost)};
    return {home,root,child,session,guardian,worker,seal};
}
test('identifies only the writer, preserving all usage and partial guardian valuation',async()=>{
    const f=await fixture(),before=structuredClone(f.worker.accounting);
    const proof=await WriterAttribution.read(f.worker,f.seal,f.home);
    expect(proof.matches(f.worker,'gpt-6-astra','high')).toBe(true);
    expect(f.worker.accounting).toEqual(before);
    expect(before?.usage.requests).toBe(2); expect(before?.cost.reasons).toContain('no-price-row:codex-auto-review');
    f.worker.observedEffort='low';
    expect(proof.matches(f.worker,'gpt-6-astra','high')).toBe(false);
});
test.each(['unknown role','root drift','unknown turn','double header','conflicting response','unfinished turn'])('refuses %s',fault=>{
    const id=crypto.randomUUID(),rows:any[]=records(id,null);
    if(fault==='unknown role')rows[0].payload.source={subagent:{other:'guardian'}};
    if(fault==='root drift')rows[2].payload.effort='low';
    if(fault==='unknown turn')rows[3].payload.turn_id='foreign';
    if(fault==='double header')rows.push(rows[0]);
    if(fault==='conflicting response')rows.splice(4,0,{...rows[3],payload:{...rows[3].payload,usage:{...rows[3].payload.usage,input_tokens:99}}});
    if(fault==='unfinished turn')rows.pop();
    expect(()=>attributedThread(rows.map(r=>JSON.stringify(r)).join('\n'),{id,parent:null},'writer','gpt-6-astra','high')).toThrow();
});
test.each(['unknown child','nested child','aliased file','changed native bytes','changed billed costs'])('refuses %s before issuing proof',async fault=>{
    const f=await fixture();
    if(fault==='unknown child')writeThread(f.home,at,crypto.randomUUID(),f.session);
    if(fault==='nested child')writeThread(f.home,at,crypto.randomUUID(),f.guardian);
    if(fault==='aliased file'){rmSync(f.child);symlinkSync(f.root,f.child);}
    if(fault==='changed native bytes')writeThread(f.home,at,f.guardian,f.session,[...records(f.guardian,f.session),{type:'ignored'}]);
    if(fault==='changed billed costs')f.worker.accounting!.cost.reasons=[];
    await expect(WriterAttribution.read(f.worker,f.seal,f.home)).rejects.toThrow();
});
test('does not invent a missing original or trust an unparseable related header',async()=>{
    const f=await fixture();
    await expect(strictCodexFamily(f.home,crypto.randomUUID(),at)).rejects.toThrow();
    writeThread(f.home,at,crypto.randomUUID(),f.session,[{type:'unreadable'}]);
    await expect(strictCodexFamily(f.home,f.session,at)).rejects.toThrow();
});

test.each([60_000,-4*3_600_000,-24*3_600_000])('refuses a distinct guardian copy with timestamp offset %i',async offset=>{
    const f=await fixture(), date=new Date(Date.parse(at)+offset).toISOString();
    const copy=writeThread(f.home,date,f.guardian,f.session);
    expect(copy).not.toBe(f.child);
    copyFileSync(f.child,copy);
    expect(statSync(copy).ino).not.toBe(statSync(f.child).ino);
    expect(readFileSync(copy)).toEqual(readFileSync(f.child));
    await expect(WriterAttribution.read(f.worker,f.seal,f.home)).rejects.toThrow('Ambiguous');
});
test('leaves unrelated older session headers outside attribution',async()=>{
    const f=await fixture();
    writeThread(f.home,new Date(Date.parse(at)-4*3_600_000).toISOString(),crypto.randomUUID(),null,[{type:'unrelated'}]);
    const proof=await WriterAttribution.read(f.worker,f.seal,f.home);
    expect(proof.matches(f.worker,'gpt-6-astra','high')).toBe(true);
});
