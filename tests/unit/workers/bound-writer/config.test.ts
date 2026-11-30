import { expect,test } from 'vitest';
import { assertWriterRoutes } from '../../../../server/workers/writer-route-config';
import { boundCodexResult } from '../../../../server/workers/bound-codex';
import { cms,access,access23,access33 } from './fixtures';
test('the startup list accepts only the four approved unique routes',()=>{
    expect(() => assertWriterRoutes(undefined)).not.toThrow();
    expect(() => assertWriterRoutes([cms,access,access23,access33])).not.toThrow();
    for (const config of [null,{},[cms,cms],[{...access23,pr:62}],[{...access33,acceptedHead:access23.acceptedHead}],[{...access23,job:access33.job}],[{...cms,ticket:access.ticket}],[{...cms,job:access.job}],
        [{...cms,repository:access.repository}],[{...cms,provider:'claude'}],[{...cms,model:'default'}],
        [{...cms,effort:'low'}],[{...cms,sandbox:'override'}]]) expect(() => assertWriterRoutes(config)).toThrow();
});
test('partial, refused, different or duplicate native turns cannot complete a bound writer',()=>{
    const session=crypto.randomUUID();
    const start = {type:'thread.started',thread_id:session},turn = {type:'turn.started'};
    const message = {type:'item.completed',item:{type:'agent_message',text:'{}'}},end={type:'turn.completed'};
    expect(boundCodexResult([start,turn,message,end].map(v=>JSON.stringify(v)).join('\n'),session)).toBe('{}');
    for (const log of [[start,turn,message],[start,turn,message,{type:'turn.failed'},end],[start,start,turn,message,end],
        [start,turn,turn,message,end],[{...start,thread_id:'other'},turn,message,end]])
        expect(() => boundCodexResult(log.map(v=>JSON.stringify(v)).join('\n'),session)).toThrow();
});
