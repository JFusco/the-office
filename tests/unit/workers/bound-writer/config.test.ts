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

test('the 0.171.0 startup notice precedes the native turn; provider failures still reject',()=>{
    const session = crypto.randomUUID();
    const thread = {type:'thread.started',thread_id:session};
    const notice = {type:'item.completed',item:{type:'error',message:'Under-development features enabled: chronicle.'}};
    const turn = {type:'turn.started'};
    const answer = {type:'item.completed',item:{type:'agent_message',text:'{"ok":true}'}};
    const done = {type:'turn.completed'};
    const parse = (events: unknown[]) => boundCodexResult(events.map(event => JSON.stringify(event)).join('\n'),session);

    expect(() => parse([thread,notice,turn,answer,done])).toThrow('no single completed native turn');
    expect(parse([thread,turn,answer,done])).toBe(answer.item.text);
    expect(() => parse([thread,turn,{type:'error',message:'provider refusal'},answer,done])).toThrow();
    expect(() => parse([thread,turn,answer,{type:'turn.failed'}])).toThrow();
    expect(() => parse([thread,turn,answer])).toThrow();
    const running = {type:'item.started',item:{type:'command_execution',id:'unfinished'}};
    expect(() => parse([thread,turn,running,answer,done])).toThrow();
});
