import { afterEach,expect,test } from 'vitest';
import { mkdtempSync,realpathSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { attributedThread } from '../../../../server/telemetry/attributed-thread';
import { strictCodexFamily } from '../../../../server/telemetry/strict-codex-family';
import { records, writeThread } from './records';
const cleanup:string[]=[];
afterEach(()=>{for(const dir of cleanup.splice(0))rmSync(dir,{recursive:true,force:true});});
const at='2026-11-30T18:00:00Z';
function fixture() {
    const home=realpathSync(mkdtempSync(resolve(tmpdir(),'office-930-native-')));cleanup.push(home);
    const session=crypto.randomUUID(),guardian=crypto.randomUUID();
    writeThread(home,at,session,null);writeThread(home,at,guardian,session);
    return {home,session};
}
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
test('does not invent a missing original or trust an unparseable related header',async()=>{
    const f=fixture();
    await expect(strictCodexFamily(f.home,crypto.randomUUID(),at)).rejects.toThrow();
    writeThread(f.home,at,crypto.randomUUID(),f.session,[{type:'unreadable'}]);
    await expect(strictCodexFamily(f.home,f.session,at)).rejects.toThrow();
});
