import type { WriterRoute } from '../../../../server/workers/writer-route-config';
import type { CommandOptions } from '../../../../server/workers/spawn-command';
export const access: WriterRoute = {project:'accessibility-standards',repository:'JFusco/accessibility-standards',ticket:'GH-34',job:'ebc1c36c-bfb0-42b5-8a47-b80b0eb3dd68',stage:'implement',provider:'codex',model:'gpt-6-astra',effort:'high'};
export const cms: WriterRoute = {project:'cms-field-vocabulary',repository:'JFusco/cms-field-vocabulary',ticket:'GH-189',job:'dd9158e1-9cb4-4e34-8e45-17fe3568e4be',stage:'update-base',provider:'codex',model:'gpt-6-astra',effort:'high'};
export function nativeResult(result: unknown, options?: CommandOptions) {
    const events = [{type:'thread.started',thread_id:crypto.randomUUID()},{type:'turn.started'},
        {type:'item.completed',item:{type:'agent_message',text:JSON.stringify(result)}},
        {type:'turn.completed',usage:{input_tokens:12,output_tokens:5}}];
    options?.onSpawn?.(2147483646);
    const lines = events.map(e => JSON.stringify(e));
    for (const line of lines) options?.onLine?.(line);
    return lines.join('\n');
}

export const access33: WriterRoute = {...access,stage:'update-base',job:'3719b589-1330-4fe6-b8fd-3e760da9c067',ticket:'GH-33',
    pr:62,acceptedHead:'b4d4172d3ac521198c526c3dcc9ec928ef1d6cc0'};
export const access23: WriterRoute = {...access,stage:'update-base',job:'65adb429-9566-45ea-823d-0ed564b5927d',ticket:'GH-23',
    pr:61,acceptedHead:'c9c146b68db0d88dd202a96b5c7f74753fac3437'};
