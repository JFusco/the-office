import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
export function records(id:string, parent: string|null) {
    const turn_id='turn-'+id;
    const usage = {input_tokens:40,cached_input_tokens:10,output_tokens:4,reasoning_output_tokens:1};
    return [
        {type:'session_meta',payload:{id,cli_version:'0.171.0',source:parent?{subagent:{other:'guardian'}}:'exec',
            thread_source:parent?'guardian_review':'user',...(parent?{parent_thread_id:parent}:{})}},
        {type:'event_msg',payload:{type:'task_started',turn_id}},
        {type:'turn_context',payload:{turn_id,model:parent?'codex-auto-review':'gpt-6-astra',effort:parent?'low':'high'}},
        {type:'token_usage_record',payload:{response_id:'response-'+id,thread_id:id,turn_id,usage,thread_token_usage:usage}},
        {type:'event_msg',payload:{type:'task_complete',turn_id}},
    ];
}
export function writeThread(home:string,startedAt:string,id:string,parent:string|null,rows:unknown[] = records(id,parent)) {
    const d=new Date(startedAt),two=(n:number)=>String(n).padStart(2,'0');
    const date=[d.getFullYear(),two(d.getMonth()+1),two(d.getDate())].join('-');
    const time=[two(d.getHours()),two(d.getMinutes()),two(d.getSeconds())].join('-');
    const dir=resolve(home,'sessions',...date.split('-')); mkdirSync(dir,{recursive:true});
    const path=resolve(dir,'rollout-'+date+'T'+time+'-'+id+'.jsonl');
    writeFileSync(path,rows.map(row=>JSON.stringify(row)).join('\n')+'\n');
    return path;
}

/** Historical accounting shape: 21 responses in one writer turn and seven one-response guardian turns. */
export function historicalRequests(id:string,parent:string|null) {
    const examples = records(id,parent), [header,start,context,response,complete] = examples;
    const rows: unknown[] = [header], requestCount = parent ? 7 : 21, tokens = response.payload.usage!;
    for (let index = 1; index <= requestCount; index++) {
        const turn_id = 'turn-' + id + '-' + (parent ? index : 1);
        if (parent || index === 1) rows.push({...start,payload:{...start.payload,turn_id}}, {...context,payload:{...context.payload,turn_id}});
        const thread_token_usage = Object.fromEntries(Object.entries(tokens).map(([key,value])=>[key,value*index]));
        rows.push({...response,payload:{...response.payload,turn_id,response_id:id+'-'+index,thread_token_usage}});
        if (parent || index === requestCount) rows.push({...complete,payload:{...complete.payload,turn_id}});
    }
    return rows;
}
