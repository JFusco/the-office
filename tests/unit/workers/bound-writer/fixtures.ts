import type { CommandOptions } from '../../../../server/workers/spawn-command';
export function nativeResult(result: unknown, options?: CommandOptions) {
    const events = [{type:'thread.started',thread_id:crypto.randomUUID()},{type:'turn.started'},
        {type:'item.completed',item:{type:'agent_message',text:JSON.stringify(result)}},
        {type:'turn.completed',usage:{input_tokens:12,output_tokens:5}}];
    options?.onSpawn?.(2147483646);
    const lines = events.map(e => JSON.stringify(e));
    for (const line of lines) options?.onLine?.(line);
    return lines.join('\n');
}
